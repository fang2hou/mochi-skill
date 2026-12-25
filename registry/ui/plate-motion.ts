"use client";

import { type KeyframeGenerator, spring } from "motion/react";
import type { Course } from "./ground-arrival";

export interface Span {
  readonly top: number;
  readonly bottom: number;
}

// Rows closer than this belong together, and the gap between them to the nearer one.
const closeGap = 8;

// The row at a height, or none on a heading and outside the list. The rows are in order.
export function rowAt(rows: readonly Span[], y: number): number | undefined {
  const after = rows.findIndex(({ bottom }) => y < bottom);
  const next = rows[after];
  if (next === undefined) return undefined;
  if (y >= next.top) return after;
  const previous = rows[after - 1];
  if (previous === undefined || next.top - previous.bottom > closeGap)
    return undefined;
  return y - previous.bottom < next.top - y ? after - 1 : after;
}

export interface Feel {
  // How long a move seems to take, in seconds, whatever its length.
  readonly duration: number;
  // 0 arrives without passing the target.
  readonly bounce: number;
  // How long the edge behind takes to follow the one in front, in seconds.
  readonly trail: number;
}

export const selectionFeel: Feel = {
  duration: 0.38,
  bounce: 0.28,
  trail: 0.064,
};

// In a row of tabs or segments.
export const thumbFeel: Feel = { duration: 0.32, bounce: 0.12, trail: 0.045 };

export const hoverFeel: Feel = { duration: 0.2, bounce: 0.3, trail: 0.03 };

// A bounce is a share of the way, so a long way would throw the plate over its neighbours.
const mostOvershoot = 4;
const mostStretch = 48;
const turn = 4;

// Between two places of a plate, so that it takes the same way when it is worked out again up to a moment.
const stepMs = 1000 / 120;
const mostSteps = 600;

function dampingRatio(bounce: number, distance: number): number {
  const ratio = 1 - bounce;
  if (distance <= mostOvershoot) return ratio;
  const decay = Math.log(distance / mostOvershoot);
  return Math.max(ratio, decay / Math.hypot(Math.PI, decay));
}

class Edge {
  position = 0;
  velocity = 0;
  target = 0;
  #path: KeyframeGenerator<number> | undefined;
  #start = 0;
  #now = 0;

  copy(): Edge {
    const copy = new Edge();
    copy.position = this.position;
    copy.velocity = this.velocity;
    copy.target = this.target;
    copy.#path = this.#path;
    copy.#start = this.#start;
    copy.#now = this.#now;
    return copy;
  }

  jump(target: number) {
    this.position = target;
    this.target = target;
    this.velocity = 0;
    this.#path = undefined;
  }

  // The new way begins at the position and the velocity of the last frame, and its time runs on from that frame.
  aim(target: number, now: number, { duration, bounce }: Feel) {
    if (target === this.target) return;
    const frequency = (2 * Math.PI) / duration;
    const ratio = dampingRatio(bounce, Math.abs(target - this.position));
    this.#start = this.#path === undefined ? now : this.#now;
    this.#now = this.#start;
    this.target = target;
    this.#path = spring({
      keyframes: [this.position, target],
      velocity: this.velocity,
      stiffness: frequency ** 2,
      damping: 2 * ratio * frequency,
      restDelta: 0.05,
      restSpeed: 2,
    });
  }

  advance(now: number): boolean {
    if (this.#path === undefined) return false;
    this.#now = Math.max(now, this.#now);
    const elapsed = this.#now - this.#start;
    const { value, done } = this.#path.next(elapsed);
    if (done) {
      this.jump(this.target);
      return false;
    }
    this.position = value;
    this.velocity = this.#path.velocity?.(elapsed) ?? 0;
    return true;
  }
}

// A plate that moves from row to row and can be sent elsewhere at any moment: it goes on from where it is, as fast as
// it is. The edge in front is on the spring and the one behind chases it, so the plate is longer the faster it moves.
export class PlateMotion {
  #top = new Edge();
  #bottom = new Edge();
  readonly #feel: Feel;
  #chaser = 0;
  #now = 0;
  moving = false;

  constructor(feel: Feel) {
    this.#feel = feel;
  }

  get #middle(): number {
    return (this.#top.position + this.#bottom.position) / 2;
  }

  get span(): Span {
    const gap = this.#middle - this.#chaser;
    const behind = mostStretch * Math.tanh(gap / mostStretch);
    // `Math.abs` with a rounded corner: the edges change their parts without a jerk when the plate turns round.
    const length = Math.hypot(behind, turn) - turn;
    return {
      top: this.#top.position - (length + behind) / 2,
      bottom: this.#bottom.position + (length - behind) / 2,
    };
  }

  jump({ top, bottom }: Span) {
    this.#top.jump(top);
    this.#bottom.jump(bottom);
    this.#chaser = this.#middle;
    this.moving = false;
  }

  aim({ top, bottom }: Span, now = this.#now) {
    if (!this.moving) this.#now = now;
    this.#top.aim(top, now, this.#feel);
    this.#bottom.aim(bottom, now, this.#feel);
    this.moving = true;
  }

  advance(now: number) {
    if (!this.moving) return;
    const passed = Math.max(now - this.#now, 0) / 1000;
    this.#now = Math.max(now, this.#now);
    const top = this.#top.advance(now);
    const bottom = this.#bottom.advance(now);
    const share = Math.exp(-passed / this.#feel.trail);
    this.#chaser = this.#middle + (this.#chaser - this.#middle) * share;
    this.moving = top || bottom || Math.abs(this.#middle - this.#chaser) > 0.05;
    if (!this.moving) this.#chaser = this.#middle;
  }

  #copy(): PlateMotion {
    const copy = new PlateMotion(this.#feel);
    copy.#top = this.#top.copy();
    copy.#bottom = this.#bottom.copy();
    copy.#chaser = this.#chaser;
    copy.#now = this.#now;
    copy.moving = this.moving;
    return copy;
  }

  // The rest of the way, without going it.
  course(): Course {
    const ahead = this.#copy();
    const from = this.#now;
    const places = [ahead.span];
    while (ahead.moving && places.length < mostSteps) {
      ahead.advance(from + places.length * stepMs);
      places.push(ahead.span);
    }
    const last = places.length - 1;
    return {
      ms: last * stepMs,
      at: (ms) => {
        const step = Math.min(Math.floor(ms / stepMs), last);
        const before = places[step] ?? ahead.span;
        const after = places[step + 1] ?? before;
        const share = ms / stepMs - step;
        const between = (side: keyof Span) =>
          before[side] + (after[side] - before[side]) * share;
        return { start: between("top"), end: between("bottom") };
      },
    };
  }

  // Goes on along its course for so long.
  follow(ms: number) {
    const from = this.#now;
    for (let gone = stepMs; gone < ms; gone += stepMs)
      this.advance(from + gone);
    this.advance(from + ms);
  }
}
