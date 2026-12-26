import {
  animate,
  type AnimationPlaybackControls,
  motionValue,
  type ValueAnimationTransition,
} from "motion/react";
import { still } from "../../registry/ui/glide";
import { pageMoves, type PageMoves } from "../../registry/ui/sidebar-page";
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
// Nobody sees the grain of what grows and goes for a quarter of a second, and Safari has to keep up with it.
const growingShare = 0.5;
const settleMs = 140;

const giving = { type: "spring", duration: 0.25, bounce: 0 } as const;
const springingBack = { type: "spring", stiffness: 260, damping: 9 } as const;

// By itself it bounces twice, once in the life of the page: a small one and a smaller one.
const breathMs = 400;
const calmFrameMs = 34;
const calmFrames = 6;
const hello = {
  amounts: [0, 0.62, -0.2, 0.3, -0.09, 0],
  how: {
    duration: 1.25,
    times: [0, 0.18, 0.4, 0.6, 0.8, 1],
    ease: "easeInOut",
  } satisfies ValueAnimationTransition<number>,
};
let greeted = false;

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

// Where the mochi stands in the painting.
interface Place {
  readonly left: number;
  readonly bottom: number;
  readonly width: number;
  readonly height: number;
}

interface Boxes {
  readonly frame: { readonly width: number; readonly height: number };
  readonly place: Place;
}

interface Glide {
  readonly from: Place;
  readonly to: Place;
  readonly move: Animation;
  // The painting itself goes along where the mochi keeps its size. Where it does not, it is painted anew in each frame.
  readonly aside: Animation | undefined;
}

const between = (from: number, to: number, share: number) =>
  from + (to - from) * share;

const placeBetween = (from: Place, to: Place, share: number): Place => ({
  left: between(from.left, to.left, share),
  bottom: between(from.bottom, to.bottom, share),
  width: between(from.width, to.width, share),
  height: between(from.height, to.height, share),
});

interface DrawOptions {
  readonly boxes: Boxes;
  readonly press: Press;
  // While it moves, only the body and its shadow are drawn, without smoothed edges.
  readonly moving: boolean;
  // How much of the pixels it gets, along each side.
  readonly share: number;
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

  let drawn: Place | undefined;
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
    draw({ boxes: { frame, place }, press, moving, share }) {
      if (frame.width === 0 || frame.height === 0) return;
      const ratio =
        share *
        Math.min(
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
      const { left, bottom } = place;
      const scale = place.width / designWidth;
      gl.uniform2f(at.size, width / ratio, height / ratio);
      gl.uniform1f(at.ratio, ratio);
      gl.uniform2f(
        at.origin,
        left + place.width / 2,
        bottom - footHeight * scale,
      );
      gl.uniform1f(at.scale, scale);
      gl.uniform3f(at.press, press.x, press.z, press.amount);
      gl.uniform1i(at.smoothEdges, moving ? 0 : 1);
      if (moving && !resized) {
        // Where it stood before is painted over as well.
        const both = [place, drawn ?? place];
        const reach = shadowReach * scale;
        const start = Math.min(...both.map((each) => each.left)) - reach;
        const end =
          Math.max(...both.map((each) => each.left + each.width)) + reach;
        const top =
          Math.min(...both.map((each) => each.bottom - each.height)) - reach;
        const foot = Math.max(...both.map((each) => each.bottom)) + reach;
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(
          Math.floor(start * ratio),
          Math.floor(height - foot * ratio),
          Math.ceil((end - start) * ratio),
          Math.ceil((foot - top) * ratio),
        );
      }
      drawn = place;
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
  const amount = motionValue(0);
  let held = false;
  let place: Place | undefined;
  let glide: Glide | undefined;
  let motion: AnimationPlaybackControls | undefined;
  let settling = 0;
  let greeting = 0;
  let onScreen = false;
  let outdated = true;

  const measure = (): Boxes => {
    const frame = host.getBoundingClientRect();
    const box = body.getBoundingClientRect();
    return {
      frame: { width: frame.width, height: frame.height },
      place: {
        left: box.left - frame.left,
        bottom: box.bottom - frame.top,
        width: box.width,
        height: box.height,
      },
    };
  };
  // Where it is on its way.
  const underWay = ({ from, to, move }: Glide) =>
    placeBetween(from, to, move.effect?.getComputedTiming().progress ?? 1);
  const draw = (moving: boolean, boxes = measure()) => {
    if (painter === undefined || night === undefined) return;
    outdated = !onScreen || document.hidden;
    const growing = glide?.aside === undefined ? glide : undefined;
    const now = growing === undefined ? boxes.place : underWay(growing);
    if (glide === undefined) place = now;
    if (outdated) return;
    painter.draw({
      boxes: { ...boxes, place: now },
      press,
      moving,
      share: growing ? growingShare : 1,
    });
    host.dataset["drawn"] = "";
  };
  const catchUp = () => {
    if (outdated) draw(false);
  };
  const settle = () => {
    clearTimeout(settling);
    settling = window.setTimeout(() => draw(glide !== undefined), settleMs);
  };

  // The page is laid out for its new width at the start of a move or at its end, and the mochi would leap there. It is
  // painted on its way instead, in the time of the page itself.
  const page = host.closest<HTMLElement>(".ui-sidebar-page");
  const follow = (now: Glide) => {
    if (glide !== now) return;
    if (now.move.playState === "running" || now.move.playState === "paused") {
      if (now.aside === undefined) draw(true);
      requestAnimationFrame(() => follow(now));
      return;
    }
    glide = undefined;
    now.aside?.cancel();
    draw(true);
    settle();
  };
  const goAlong = ({ laid, to: room, shift, move }: PageMoves) => {
    const banner = host.parentElement;
    if (place === undefined || banner === null || !onScreen) return;
    const isWidening = room > laid - 1;
    const now = measure();
    // Laid out anew just now, the page stands aside by as much, so that it seems to be where it was.
    const from =
      glide === undefined
        ? { ...place, left: place.left - (isWidening ? shift.from : 0) }
        : underWay(glide);
    let to = now.place;
    if (!isWidening) {
      banner.style.width = `${now.frame.width - (laid - room)}px`;
      to = measure().place;
      banner.style.width = "";
      to = { ...to, left: to.left - shift.to };
    }
    const keepsSize = [from, to].every(
      ({ width }) => Math.abs(width - now.place.width) < 1,
    );
    glide?.aside?.cancel();
    const timing = move.effect?.getTiming();
    const next: Glide = {
      from,
      to,
      move,
      aside: keepsSize
        ? canvas.animate(
            [from, to].map(({ left }) => ({
              "--painting-aside": `${left - now.place.left}px`,
            })),
            {
              duration: Number(timing?.duration),
              easing: timing?.easing ?? "linear",
              fill: "both",
            },
          )
        : undefined,
    };
    glide = next;
    requestAnimationFrame(() => follow(next));
  };
  page?.addEventListener(
    pageMoves,
    (event) => {
      if (event instanceof CustomEvent) goAlong(event.detail as PageMoves);
    },
    { signal },
  );

  const goTo = (
    to: number | number[],
    how: ValueAnimationTransition<number>,
    onUpdate?: (value: number) => void,
  ) => {
    motion?.stop();
    motion = animate(amount, to, {
      ...how,
      onUpdate: (value) => {
        press.amount = value;
        onUpdate?.(value);
        draw(true);
      },
      onComplete: () => draw(false),
    });
  };
  const letGo = () => {
    if (!held) return;
    held = false;
    goTo(0, springingBack);
  };

  // Only when nothing keeps the page busy any more, so it costs no frame of the loading.
  const greet = () => {
    let calm = 0;
    let before = performance.now();
    const wait = (now: number) => {
      if (signal.aborted || greeted || held) return;
      calm = now - before < calmFrameMs ? calm + 1 : 0;
      before = now;
      if (calm < calmFrames) {
        requestAnimationFrame(wait);
        return;
      }
      if (!onScreen || painter === undefined || glide !== undefined) return;
      greeted = true;
      goTo(hello.amounts, hello.how);
    };
    requestAnimationFrame(wait);
  };
  const greetSoon = () => {
    if (greeted || still() || document.readyState !== "complete") return;
    clearTimeout(greeting);
    greeting = window.setTimeout(greet, breathMs);
  };

  const seen = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)?.isIntersecting ?? false;
    catchUp();
    if (onScreen) greetSoon();
  });
  const resized = watchSize(() => {
    const boxes = measure();
    return () => {
      draw(true, boxes);
      settle();
      return undefined;
    };
  });

  document.addEventListener("visibilitychange", catchUp, { signal });
  addEventListener("load", greetSoon, { signal });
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
      amount.jump(0);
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
      const x = ((event.clientX - box.left) / box.width - 0.5) * 5.9;
      const z = ((event.clientY - box.top) / box.height - 0.4) * 3;
      // Pressed on its way, it gives way from where it is, and the dent goes over to the finger.
      const from = { ...press };
      held = true;
      greeted = true;
      goTo(1, giving, (value) => {
        const share = Math.min(
          Math.max((value - from.amount) / (1 - from.amount || 1), 0),
          1,
        );
        press.x = from.amount === 0 ? x : between(from.x, x, share);
        press.z = from.amount === 0 ? z : between(from.z, z, share);
      });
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
      glide = undefined;
      motion?.stop();
      clearTimeout(settling);
      clearTimeout(greeting);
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
