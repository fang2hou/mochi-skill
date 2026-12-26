import { createContext, type ReactNode, use, useEffect, useState } from "react";
import { useSpeed } from "./speed";
import "./scene.css";

// How often the tile has asked its scene to play.
export const ScenePlays = createContext(0);

// The moment of a scene, as beats of so many milliseconds. It is at 0, at rest, until the tile asks for it, goes through
// the beats once and is back at 0; what asks for it on the way changes nothing.
export function useBeats(...lengths: readonly number[]): number {
  const plays = use(ScenePlays);
  const rate = Number(useSpeed());
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (plays > 0) setBeat((now) => Math.max(now, 1));
  }, [plays]);
  const next = beat < lengths.length ? beat + 1 : 0;
  const length = lengths[beat - 1];
  useEffect(() => {
    if (length === undefined) return undefined;
    const timer = window.setTimeout(() => setBeat(next), length / rate);
    return () => window.clearTimeout(timer);
  }, [length, next, rate]);
  return beat;
}

interface SceneProps {
  readonly name: string;
  readonly beat?: number;
  readonly ground?: "surface" | "desk" | "sunken" | "gold";
  readonly children: ReactNode;
}

export function Scene({
  name,
  beat = 0,
  ground = "surface",
  children,
}: SceneProps) {
  return (
    <div
      className={`pv-scene pv-scene--${name}${ground === "gold" ? " ui-gold-ground" : ""}`}
      data-ground={ground}
      data-beat={beat}
    >
      {children}
    </div>
  );
}
