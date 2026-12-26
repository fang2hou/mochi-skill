import {
  type ComponentProps,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { still } from "../../../registry/ui/glide";
import { classes } from "../../../registry/ui/part";
import {
  mochi,
  mochiHeight,
  mochiWidth,
  pathOf,
} from "../../../registry/ui/soft-shape";
import {
  eyePath,
  followed,
  livelyEyes,
  type Look,
  lookOf,
  mouthPath,
  type VoiceState,
} from "../../../registry/ui/voice-look";
import {
  easedLevel,
  everyFrame,
  levelNow,
  type Loudness,
  sprung,
} from "../../../registry/ui/voice-motion";
import "./gold-now.css";

// How tall the dough stands at rest. What it gains in height it loses in width.
const stands: Readonly<Record<VoiceState, number>> = {
  connecting: 0.92,
  listening: 1.03,
  thinking: 0.96,
  speaking: 1,
};
const mutedStands = 0.92;
const stillVoice = 0.4;
// The halo is still seen for a moment when it no longer listens.
const haloFadesMs = 400;

const box = `0 0 ${mochiWidth} ${mochiHeight}`;
const bodyPieces = 40;
const bodyPath = pathOf(mochi(), bodyPieces);
const pathInside = (distance: number) =>
  pathOf(mochi({ wide: 1, tall: 1, out: -distance }), bodyPieces);
const glossPath = pathInside(5.8);
const reflectionPath = pathInside(2.9);
// Everything but a smaller mochi that sits a little to the left and above the foot, so the shade stays close to the edge
// and is widest at the foot.
const shadeAtFoot = 6;
const shadeAtTop = 2.2;
const litForm = mochi({
  wide: 0.945,
  tall: 1 - (shadeAtFoot + shadeAtTop) / mochiHeight,
  out: 0,
});
const litPath = pathOf((turn) => {
  const { x, y } = litForm(turn);
  return { x: x - 0.3, y: y - shadeAtFoot };
}, bodyPieces);
const shadePath = `M-20 -20H120V88H-20Z${litPath}`;

const standsNow = (state: VoiceState, deaf: boolean) =>
  deaf ? mutedStands : stands[state];

interface Pose {
  readonly tall: number;
  readonly wide: number;
  readonly voice: number;
  readonly look: Look;
  readonly lids: readonly [number, number];
}

const across = ({ tall, wide }: Pose) => wide / Math.sqrt(tall);
const upwards = ({ tall, wide }: Pose) => tall * wide;

const drawn = {
  body: (pose: Pose) =>
    `scale(${across(pose).toFixed(4)}, ${upwards(pose).toFixed(4)})`,
  shadow: (pose: Pose) => `scale(${across(pose).toFixed(4)}, 1)`,
  halo: (pose: Pose) =>
    pathOf(
      mochi({
        wide: across(pose),
        tall: upwards(pose),
        out: 8 + pose.voice * 9,
      }),
      bodyPieces,
    ),
  gaze: ({ look: { gaze } }: Pose) =>
    `translate(${gaze.x.toFixed(2)}%, ${((gaze.y * mochiWidth) / mochiHeight).toFixed(2)}%)`,
  left: ({ look, lids }: Pose) => eyePath("left", look.left, lids[0]),
  right: ({ look, lids }: Pose) => eyePath("right", look.right, lids[1]),
  mouth: ({ look }: Pose) => mouthPath(look.mouth),
};

const poseOf = (state: VoiceState, deaf: boolean, voice: number): Pose => ({
  tall: standsNow(state, deaf),
  wide: 1,
  voice,
  look: lookOf({ state, deaf, voice, joy: 0, since: 0 }),
  lids: [0, 0],
});

function move(part: HTMLElement | SVGElement | null, transform: string) {
  if (part !== null) part.style.transform = transform;
}

function shape(path: SVGPathElement | null, d: string) {
  if (path !== null && path.getAttribute("d") !== d) path.setAttribute("d", d);
}

export interface GoldNowProps extends Omit<ComponentProps<"div">, "children"> {
  readonly state: VoiceState;
  // The user's voice while it listens, its own while it speaks.
  readonly level?: Loudness;
  // It hears nothing: the eyes are closed until it has something to say.
  readonly muted?: boolean;
  // How wide it is, in pixels; without it as wide as `--face-size`.
  readonly size?: number;
}

// The part as it was: the white is the chosen one, the gold still runs from deep to light.
export function GoldNow({
  state,
  level = 0,
  muted = false,
  size,
  className,
  style,
  ...rest
}: GoldNowProps) {
  const id = useId();
  const body = useRef<HTMLSpanElement>(null);
  const shadow = useRef<SVGSVGElement>(null);
  const halo = useRef<SVGPathElement>(null);
  const face = useRef<SVGSVGElement>(null);
  const left = useRef<SVGPathElement>(null);
  const right = useRef<SVGPathElement>(null);
  const mouth = useRef<SVGPathElement>(null);
  const isDeaf = muted && state === "listening";
  // For the first paint alone. The frames draw from then on, and React never sees another value.
  const [first] = useState(() => poseOf(state, isDeaf, 0));
  const asked = useRef({ state, level, isDeaf });
  useLayoutEffect(() => {
    asked.current = { state, level, isDeaf };
  });
  const draw = useCallback((pose: Pose, withHalo: boolean) => {
    move(body.current, drawn.body(pose));
    move(shadow.current, drawn.shadow(pose));
    move(face.current, drawn.gaze(pose));
    if (withHalo) shape(halo.current, drawn.halo(pose));
    shape(left.current, drawn.left(pose));
    shape(right.current, drawn.right(pose));
    shape(mouth.current, drawn.mouth(pose));
  }, []);
  useEffect(() => {
    if (still()) draw(poseOf(state, isDeaf, stillVoice), true);
  }, [draw, state, isDeaf]);
  useEffect(() => {
    if (still()) return undefined;
    const live = livelyEyes(Math.random);
    let was = asked.current.state;
    let since = 0;
    let tall = { at: standsNow(was, asked.current.isDeaf), speed: 0 };
    let wide = { at: 1, speed: 0 };
    let voice = 0;
    let look = first.look;
    let before = "";
    return everyFrame((passed) => {
      const { state: now, isDeaf: deaf } = asked.current;
      since = now === was ? since + passed : 0;
      was = now;
      const speaks = now === "speaking";
      const listens = now === "listening" && !deaf;
      const heard = speaks || listens ? levelNow(asked.current.level) : 0;
      voice = easedLevel(voice, heard, passed);
      if (voice < 0.002) voice = 0;
      const stand = standsNow(now, deaf) + voice * (speaks ? -0.07 : 0.05);
      tall = sprung(tall, stand, passed);
      wide = sprung(wide, 1 + voice * (speaks ? 0.02 : 0.07), passed);
      const awake = now !== "connecting" && !deaf;
      const { lids, joy } = live(performance.now(), now, awake);
      look = followed(
        look,
        lookOf({ state: now, deaf, voice, joy, since }),
        passed,
      );
      const pose = { tall: tall.at, wide: wide.at, voice, look, lids };
      const next = JSON.stringify(pose);
      if (next === before) return;
      before = next;
      draw(pose, listens || since < haloFadesMs);
    });
  }, [draw, first]);
  return (
    <div
      aria-hidden
      {...rest}
      className={classes("pv-gold-now", className)}
      style={{
        ...(size !== undefined && { "--face-size": `${size}px` }),
        ...style,
      }}
      data-state={state}
      data-deaf={isDeaf || undefined}
    >
      <span className="pv-gold-now__thought">
        <span />
        <span />
        <span />
      </span>
      <span className="pv-gold-now__breath">
        <svg className="pv-gold-now__halo" viewBox={box}>
          <path ref={halo} d={drawn.halo(first)} />
        </svg>
        <svg
          ref={shadow}
          className="pv-gold-now__shadow"
          viewBox={box}
          style={{ transform: drawn.shadow(first) }}
        >
          <ellipse
            className="pv-gold-now__cast"
            cx="52"
            cy="66"
            rx="43"
            ry="4.8"
          />
          <ellipse
            className="pv-gold-now__glow"
            cx="56"
            cy="67.2"
            rx="25"
            ry="2.7"
          />
        </svg>
        <span
          ref={body}
          className="pv-gold-now__body"
          style={{ transform: drawn.body(first) }}
        >
          <svg viewBox={box}>
            <clipPath id={`${id}body`}>
              <path d={bodyPath} />
            </clipPath>
            <radialGradient
              id={`${id}dough`}
              className="pv-gold-now__run"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(53 76) scale(1 0.9)"
              cx="0"
              cy="0"
              r="84"
            >
              <stop offset="0.1" />
              <stop offset="0.52" />
              <stop offset="1" />
            </radialGradient>
            <linearGradient
              id={`${id}shade`}
              className="pv-gold-now__shades"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="0"
              y2={mochiHeight}
            >
              <stop offset="0.1" />
              <stop offset="0.85" />
            </linearGradient>
            <filter
              id={`${id}soft`}
              filterUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width={mochiWidth + 40}
              height={mochiHeight + 40}
            >
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <g clipPath={`url(#${id}body)`}>
              <rect
                width={mochiWidth}
                height={mochiHeight}
                fill={`url(#${id}dough)`}
              />
              <path
                className="pv-gold-now__shade"
                d={shadePath}
                fill={`url(#${id}shade)`}
                fillRule="evenodd"
                stroke={`url(#${id}shade)`}
                filter={`url(#${id}soft)`}
              />
              <g className="pv-gold-now__gold">
                <path
                  className="pv-gold-now__reflection"
                  d={reflectionPath}
                  pathLength={100}
                />
                <path
                  className="pv-gold-now__gloss"
                  d={glossPath}
                  pathLength={100}
                />
                <path
                  className="pv-gold-now__gloss-dot"
                  d={glossPath}
                  pathLength={100}
                />
              </g>
            </g>
          </svg>
          <svg
            ref={face}
            className="pv-gold-now__features"
            viewBox={box}
            style={{ transform: drawn.gaze(first) }}
          >
            <path ref={left} d={drawn.left(first)} />
            <path ref={right} d={drawn.right(first)} />
            <path
              ref={mouth}
              className="pv-gold-now__mouth"
              d={drawn.mouth(first)}
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
