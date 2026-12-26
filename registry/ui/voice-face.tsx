"use client";

import { type ComponentProps, useEffect, useLayoutEffect, useRef } from "react";
import { still } from "./glide";
import { classes } from "./part";
import {
  easedLevel,
  everyFrame,
  levelNow,
  type Loudness,
  sprung,
} from "./voice-motion";
import "./voice-face.css";

export type VoiceState = "connecting" | "listening" | "thinking" | "speaking";

// How tall the dough stands at rest. What it gains in height it loses in width.
const stands: Readonly<Record<VoiceState, number>> = {
  connecting: 0.92,
  listening: 1.03,
  thinking: 0.96,
  speaking: 1,
};
const mutedStands = 0.92;
const mouthShut = 0.16;

export interface VoiceFaceProps extends Omit<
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

// The mochi as the face of an agent one talks with. White and upright it listens, and swells with the voice it hears;
// looking up, with a thought over its shoulder, it thinks; golden and with a mouth it speaks.
export function VoiceFace({
  state,
  level = 0,
  muted = false,
  size,
  className,
  style,
  ...rest
}: VoiceFaceProps) {
  const body = useRef<HTMLSpanElement>(null);
  const halo = useRef<HTMLSpanElement>(null);
  const shadow = useRef<HTMLSpanElement>(null);
  const mouth = useRef<HTMLSpanElement>(null);
  const isDeaf = muted && state === "listening";
  const asked = useRef({ state, level, isDeaf });
  useLayoutEffect(() => {
    asked.current = { state, level, isDeaf };
  });
  useEffect(() => {
    const pose = (tall: number, wide: number, voice: number) => {
      const across = wide / Math.sqrt(tall);
      if (body.current)
        body.current.style.transform = `scale(${across.toFixed(4)}, ${(tall * wide).toFixed(4)})`;
      if (shadow.current)
        shadow.current.style.transform = `scale(${across.toFixed(4)}, 1)`;
      if (halo.current)
        halo.current.style.transform = `scale(${(1 + voice * 0.24).toFixed(4)})`;
      if (mouth.current)
        mouth.current.style.transform = `scale(${(0.8 + voice * 0.2).toFixed(4)}, ${(mouthShut + voice * (1 - mouthShut)).toFixed(4)})`;
    };
    const stand = () => {
      const { state: now, isDeaf: deaf } = asked.current;
      return deaf ? mutedStands : stands[now];
    };
    if (still()) {
      pose(1, 1, 0.4);
      return undefined;
    }
    let tall = { at: stand(), speed: 0 };
    let wide = { at: 1, speed: 0 };
    let voice = 0;
    let drawn = "";
    return everyFrame((passed) => {
      const { state: now, isDeaf: deaf } = asked.current;
      const speaks = now === "speaking";
      const heard =
        speaks || (now === "listening" && !deaf)
          ? levelNow(asked.current.level)
          : 0;
      voice = easedLevel(voice, heard, passed);
      if (voice < 0.002) voice = 0;
      tall = sprung(tall, stand() + voice * (speaks ? -0.07 : 0.05), passed);
      wide = sprung(wide, 1 + voice * (speaks ? 0.02 : 0.07), passed);
      const next = `${tall.at} ${wide.at} ${voice}`;
      if (next === drawn) return;
      drawn = next;
      pose(tall.at, wide.at, voice);
    });
  }, []);
  return (
    <div
      aria-hidden
      {...rest}
      className={classes("ui-voice-face", className)}
      style={{
        ...(size !== undefined && { "--face-size": `${size}px` }),
        ...style,
      }}
      data-state={state}
      data-deaf={isDeaf || undefined}
    >
      <span ref={halo} className="ui-voice-face__halo" />
      <span className="ui-voice-face__thought">
        <span />
        <span />
        <span />
      </span>
      <span ref={shadow} className="ui-voice-face__shadow" />
      <span className="ui-voice-face__breath">
        <span ref={body} className="ui-voice-face__body">
          <span className="ui-voice-face__dough" />
          <span className="ui-voice-face__gold" />
          <span className="ui-voice-face__eyes">
            <span />
            <span />
          </span>
          <span className="ui-voice-face__mouth">
            <span ref={mouth} />
          </span>
        </span>
      </span>
    </div>
  );
}
