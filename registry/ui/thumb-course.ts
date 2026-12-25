"use client";

import { spring } from "motion/react";
import { leading, trailing } from "./glide";
import type { Course, Stretch } from "./ground-arrival";

// From any place to another one, the edge in front on the quicker spring.
export function thumbCourse(from: Stretch, to: Stretch): Course {
  const forward = to.start > from.start;
  const edge = (side: keyof Stretch, feel: typeof leading | typeof trailing) =>
    spring({
      keyframes: [from[side], to[side]],
      duration: feel.duration * 1000,
      bounce: feel.bounce,
    });
  const start = edge("start", forward ? trailing : leading);
  const end = edge("end", forward ? leading : trailing);
  return {
    ms: trailing.duration * 1000,
    at: (ms) => ({ start: start.next(ms).value, end: end.next(ms).value }),
  };
}
