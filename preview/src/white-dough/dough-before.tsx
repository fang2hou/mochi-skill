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
import "./dough-before.css";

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

export interface DoughBeforeProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  readonly state: VoiceState;
  // The user's voice while it listens, its own while it speaks.
  readonly level?: Loudness;
  // It hears nothing: the eyes are closed until it has something to say.
  readonly muted?: boolean;
  // How wide it is, in pixels; without it as wide as `--face-size`.
  readonly size?: number;
}

// The mochi as the face of an agent one talks with. White and upright it listens, and opens its eyes for the voice it
// hears; looking up, with a thought over its shoulder, it thinks; golden and with a mouth it speaks. Until it is
// connected, and while it is muted, it rests with its eyes closed.
export function DoughBefore({
  state,
  level = 0,
  muted = false,
  size,
  className,
  style,
  ...rest
}: DoughBeforeProps) {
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
      className={classes("pv-dough-before", className)}
      style={{
        ...(size !== undefined && { "--face-size": `${size}px` }),
        ...style,
      }}
      data-state={state}
      data-deaf={isDeaf || undefined}
    >
      <span className="pv-dough-before__thought">
        <span />
        <span />
        <span />
      </span>
      <span className="pv-dough-before__breath">
        <svg className="pv-dough-before__halo" viewBox={box}>
          <path ref={halo} d={drawn.halo(first)} />
        </svg>
        <svg
          ref={shadow}
          className="pv-dough-before__shadow"
          viewBox={box}
          style={{ transform: drawn.shadow(first) }}
        >
          <radialGradient id={`${id}shadow`}>
            <stop />
            <stop offset="0.4" stopOpacity="0.72" />
            <stop offset="0.72" stopOpacity="0.24" />
            <stop offset="1" stopOpacity="0" />
          </radialGradient>
          <ellipse
            cx={mochiWidth / 2}
            cy={mochiHeight - 1.8}
            rx="45"
            ry="5.8"
            fill={`url(#${id}shadow)`}
          />
          <g className="pv-dough-before__gold">
            <ellipse
              className="pv-dough-before__gold-shadow"
              cx="52"
              cy="66"
              rx="43"
              ry="4.8"
            />
            <ellipse
              className="pv-dough-before__gold-patch"
              cx="56"
              cy="67.2"
              rx="25"
              ry="2.7"
            />
          </g>
        </svg>
        <span
          ref={body}
          className="pv-dough-before__body"
          style={{ transform: drawn.body(first) }}
        >
          <svg className="pv-dough-before__dough" viewBox={box}>
            <clipPath id={`${id}body`}>
              <path d={bodyPath} />
            </clipPath>
            <radialGradient
              id={`${id}light`}
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(42 17) scale(1 0.76)"
              cx="0"
              cy="0"
              r="62"
            >
              <stop offset="0.12" />
              <stop offset="0.62" />
              <stop offset="1" />
            </radialGradient>
            <radialGradient
              id={`${id}honey`}
              className="pv-dough-before__honey"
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
            <filter
              id={`${id}soft`}
              filterUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width={mochiWidth + 40}
              height={mochiHeight + 40}
            >
              <feGaussianBlur stdDeviation="4.4" />
            </filter>
            <g clipPath={`url(#${id}body)`}>
              <rect
                width={mochiWidth}
                height={mochiHeight}
                fill={`url(#${id}light)`}
              />
              {/* Along the edge, and moved up a little, so it is deepest at the foot. */}
              <path
                className="pv-dough-before__shade"
                d={bodyPath}
                transform="translate(0 -3.2)"
                filter={`url(#${id}soft)`}
              />
              <g className="pv-dough-before__gold">
                <rect
                  width={mochiWidth}
                  height={mochiHeight}
                  fill={`url(#${id}honey)`}
                />
                <path
                  className="pv-dough-before__reflection"
                  d={reflectionPath}
                  pathLength={100}
                />
                <path
                  className="pv-dough-before__gloss"
                  d={glossPath}
                  pathLength={100}
                />
                <path
                  className="pv-dough-before__gloss-dot"
                  d={glossPath}
                  pathLength={100}
                />
              </g>
            </g>
          </svg>
          <svg
            ref={face}
            className="pv-dough-before__features"
            viewBox={box}
            style={{ transform: drawn.gaze(first) }}
          >
            <path ref={left} d={drawn.left(first)} />
            <path ref={right} d={drawn.right(first)} />
            <path
              ref={mouth}
              className="pv-dough-before__mouth"
              d={drawn.mouth(first)}
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
