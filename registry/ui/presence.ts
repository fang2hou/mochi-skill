"use client";

import { useEffect, useState } from "react";
import "./presence.css";

// The class that lets a panel fade and move in from its trigger side, for Base UI popups and our own panels alike.
export const popMotion = "ui-pop";

// A duration of the tokens in milliseconds, for motion in script.
export function tokenMs(duration: string, scope: Document): number {
  const token = getComputedStyle(scope.documentElement)
    .getPropertyValue(duration)
    .trim();
  const value = Number.parseFloat(token);
  if (Number.isNaN(value)) return 100;
  return token.endsWith("ms") ? value : value * 1000;
}

const exitMs = (duration: string, scope: Document) =>
  tokenMs(duration, scope) + 20;

export interface Presence {
  readonly mounted: boolean;
  readonly closing: boolean;
}

// Keeps a closed panel mounted until its exit transition has played.
export function usePresence(
  open: boolean,
  duration = "--duration-pop-out",
): Presence {
  const [shown, setShown] = useState(open);
  if (open && !shown) setShown(true);
  useEffect(() => {
    if (open || !shown) return undefined;
    const timer = window.setTimeout(
      () => setShown(false),
      exitMs(duration, document),
    );
    return () => window.clearTimeout(timer);
  }, [open, shown, duration]);
  return { mounted: open || shown, closing: !open && shown };
}

export function presenceProps(closing: boolean) {
  return {
    "data-closing": closing || undefined,
    "aria-hidden": closing || undefined,
    inert: closing,
  };
}

// For panels a library removes at once: a detached copy plays the exit in its place.
export function playExit(panel: HTMLElement, container: HTMLElement): void {
  const ghost = panel.cloneNode(true);
  if (!(ghost instanceof HTMLElement)) return;
  const sources = panel.querySelectorAll<
    HTMLTextAreaElement | HTMLInputElement
  >("textarea, input");
  const copies = ghost.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>(
    "textarea, input",
  );
  for (const [index, field] of [...copies].entries())
    field.value = sources[index]?.value ?? "";
  const motion = ghost.matches(`.${popMotion}`)
    ? ghost
    : (ghost.querySelector<HTMLElement>(`.${popMotion}`) ?? ghost);
  Object.assign(motion.style, {
    visibility: "visible",
    opacity: "",
    transition: "none",
  });
  ghost.inert = true;
  ghost.setAttribute("aria-hidden", "true");
  motion.dataset["placed"] = "true";
  container.append(ghost);
  ghost.getBoundingClientRect();
  motion.style.transition = "";
  motion.dataset["closing"] = "true";
  window.setTimeout(
    () => ghost.remove(),
    exitMs("--duration-pop-out", container.ownerDocument),
  );
}
