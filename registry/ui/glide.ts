import type { Transition } from "motion/react";

// The edge in front arrives a little before the one behind, so what moves stretches on its way and settles.
export const leading: Transition = {
  type: "spring",
  duration: 0.34,
  bounce: 0.12,
};
export const trailing: Transition = {
  type: "spring",
  duration: 0.46,
  bounce: 0.12,
};

export const still = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
