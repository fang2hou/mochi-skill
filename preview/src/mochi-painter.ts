import { animate, type AnimationPlaybackControls } from "motion/react";
import { still } from "../../registry/ui/glide";
import { watchSize } from "../../registry/ui/together";
import { colourOf } from "./colour";
import { fragmentShader, vertexShader } from "./mochi-shader";

// The shape is designed at this width, and its foot stands this far above the lower edge of its box.
const designWidth = 590;
const footHeight = 30;

const highestRatio = 2;
const mostPixels = 2_200_000;
// How far around the body its shadow moves with it, at the designed width.
const shadowReach = 64;
const settleMs = 140;

const giving = { type: "spring", duration: 0.25, bounce: 0 } as const;
const springingBack = { type: "spring", stiffness: 260, damping: 9 } as const;

function programOf(gl: WebGL2RenderingContext): WebGLProgram | undefined {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type);
    if (shader === null) return undefined;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : undefined;
}

interface Painter {
  readonly dye: (atNight: boolean) => void;
  readonly draw: (options: DrawOptions) => void;
}

interface Press {
  x: number;
  z: number;
  amount: number;
}

interface Boxes {
  readonly frame: DOMRect;
  readonly box: DOMRect;
}

interface DrawOptions {
  readonly boxes: Boxes;
  readonly press: Press;
  // While it moves, only the body and its shadow are drawn, without smoothed edges.
  readonly moving: boolean;
}

function painterOf(canvas: HTMLCanvasElement): Painter | undefined {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  const program = gl === null ? undefined : programOf(gl);
  if (gl === null || program === undefined) return undefined;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    size: uniform("size"),
    ratio: uniform("ratio"),
    origin: uniform("origin"),
    scale: uniform("scale"),
    press: uniform("press"),
    smoothEdges: uniform("smoothEdges"),
  };

  return {
    dye(atNight) {
      for (const [name, token] of [
        ["powder", "--pv-kinako"],
        ["dough", "--pv-mochi"],
        ["page", "--color-surface"],
        ["night", "--pv-night"],
        ["glimmer", "--pv-glimmer"],
      ] as const) {
        const [red, green, blue] = colourOf(token, canvas);
        gl.uniform3f(uniform(name), red / 255, green / 255, blue / 255);
      }
      gl.uniform1i(uniform("atNight"), atNight ? 1 : 0);
    },
    draw({ boxes: { frame, box }, press, moving }) {
      if (frame.width === 0 || frame.height === 0) return;
      const ratio = Math.min(
        devicePixelRatio,
        highestRatio,
        Math.sqrt(mostPixels / (frame.width * frame.height)),
      );
      const width = Math.round(frame.width * ratio);
      const height = Math.round(frame.height * ratio);
      const resized = canvas.width !== width || canvas.height !== height;
      if (resized) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      const scale = box.width / designWidth;
      const left = box.left - frame.left;
      const bottom = box.bottom - frame.top;
      gl.uniform2f(at.size, width / ratio, height / ratio);
      gl.uniform1f(at.ratio, ratio);
      gl.uniform2f(
        at.origin,
        left + box.width / 2,
        bottom - footHeight * scale,
      );
      gl.uniform1f(at.scale, scale);
      gl.uniform3f(at.press, press.x, press.z, press.amount);
      gl.uniform1i(at.smoothEdges, moving ? 0 : 1);
      if (moving && !resized) {
        const reach = shadowReach * scale;
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(
          Math.floor((left - reach) * ratio),
          Math.floor(height - (bottom + reach) * ratio),
          Math.ceil((box.width + reach * 2) * ratio),
          Math.ceil((box.height + reach * 2) * ratio),
        );
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.SCISSOR_TEST);
    },
  };
}

export interface Painting {
  // Takes the colours the page has now; a bounce goes on.
  readonly dye: (atNight: boolean) => void;
  readonly end: () => void;
}

// Paints the mochi over `host` where `body` stands, and lets it answer a press. It draws when something has changed and
// can be seen, never on its own. `host` has `data-drawn` as long as the painting is there. Nothing is painted before the
// first `dye`.
export function paintMochi(host: HTMLElement, body: HTMLElement): Painting {
  const canvas = document.createElement("canvas");
  host.append(canvas);
  const ending = new AbortController();
  const { signal } = ending;
  const press: Press = { x: 0, z: 0, amount: 0 };
  let painter = painterOf(canvas);
  let night: boolean | undefined;
  let motion: AnimationPlaybackControls | undefined;
  let settling = 0;
  let onScreen = false;
  let outdated = true;

  const measure = (): Boxes => ({
    frame: canvas.getBoundingClientRect(),
    box: body.getBoundingClientRect(),
  });
  const draw = (moving: boolean, boxes = measure()) => {
    if (painter === undefined || night === undefined) return;
    outdated = !onScreen || document.hidden;
    if (outdated) return;
    painter.draw({ boxes, press, moving });
    host.dataset["drawn"] = "";
  };
  const catchUp = () => {
    if (outdated) draw(false);
  };

  const springTo = (amount: number, spring: object) => {
    motion?.stop();
    motion = animate(press.amount, amount, {
      ...spring,
      onUpdate: (value) => {
        press.amount = value;
        draw(true);
      },
      onComplete: () => draw(false),
    });
  };
  const letGo = () => {
    if (motion !== undefined) springTo(0, springingBack);
  };

  const seen = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false;
    catchUp();
  });
  const resized = watchSize(() => {
    const boxes = measure();
    return () => {
      draw(true, boxes);
      clearTimeout(settling);
      settling = window.setTimeout(() => draw(false), settleMs);
      return undefined;
    };
  });

  document.addEventListener("visibilitychange", catchUp, { signal });
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      motion?.stop();
      painter = undefined;
      delete host.dataset["drawn"];
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      painter = painterOf(canvas);
      if (night !== undefined) painter?.dye(night);
      press.amount = 0;
      draw(false);
    },
    { signal },
  );
  body.addEventListener(
    "pointerdown",
    (event) => {
      if (painter === undefined || event.button !== 0 || still()) return;
      const box = body.getBoundingClientRect();
      press.x = ((event.clientX - box.left) / box.width - 0.5) * 5.9;
      press.z = ((event.clientY - box.top) / box.height - 0.4) * 3;
      springTo(1, giving);
    },
    { signal },
  );
  // A finger that starts to scroll ends in `pointercancel`.
  addEventListener("pointerup", letGo, { signal });
  addEventListener("pointercancel", letGo, { signal });
  seen.observe(host);
  resized.observe(host);

  return {
    dye(atNight) {
      night = atNight;
      painter?.dye(atNight);
      draw(false);
    },
    end() {
      ending.abort();
      motion?.stop();
      clearTimeout(settling);
      seen.disconnect();
      resized.disconnect();
      canvas
        .getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
      canvas.remove();
      delete host.dataset["drawn"];
    },
  };
}
