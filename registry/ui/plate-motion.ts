"use client";

import { type KeyframeGenerator, spring } from "motion/react";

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

export const hoverFeel: Feel = { duration: 0.2, bounce: 0.3, trail: 0.03 };

// A bounce is a share of the way, so a long way would throw the plate over its neighbours.
const mostOvershoot = 4;
const mostStretch = 48;
const turn = 4;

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
  readonly #top = new Edge();
  readonly #bottom = new Edge();
  readonly #feel: Feel;
  #chaser = 0;
  #now = 0;
  moving = false;
  // Of the faster edge, in pixels per second.
  speed = 0;

  constructor(feel: Feel) {
    this.#feel = feel;
  }

  get #middle(): number {
    return (this.#top.position + this.#bottom.position) / 2;
  }

  get height(): number {
    return this.#bottom.target - this.#top.target;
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
    this.speed = 0;
  }

  aim({ top, bottom }: Span, now: number) {
    if (!this.moving) this.#now = now;
    this.#top.aim(top, now, this.#feel);
    this.#bottom.aim(bottom, now, this.#feel);
    this.moving = true;
  }

  advance(now: number) {
    if (!this.moving) return;
    const passed = Math.max(now - this.#now, 0) / 1000;
    this.#now = Math.max(now, this.#now);
    const before = this.span;
    const top = this.#top.advance(now);
    const bottom = this.#bottom.advance(now);
    const share = Math.exp(-passed / this.#feel.trail);
    this.#chaser = this.#middle + (this.#chaser - this.#middle) * share;
    this.moving = top || bottom || Math.abs(this.#middle - this.#chaser) > 0.05;
    if (!this.moving) this.#chaser = this.#middle;
    const after = this.span;
    const way = Math.max(
      Math.abs(after.top - before.top),
      Math.abs(after.bottom - before.bottom),
    );
    if (passed > 0) this.speed = way / passed;
  }
}
