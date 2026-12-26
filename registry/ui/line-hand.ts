"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import { leading, still } from "./glide";
import {
  give,
  type Folded,
  type LineLimits,
  type LinePlace,
  placeOf,
  restOf,
} from "./panel-sizes";

// What lies on both sides of a line, said of the size before it.
export interface LineOwner {
  // Where the line rests, or goes to rest.
  readonly place: () => LinePlace;
  readonly limits: () => LineLimits;
  // Where a double click brings it.
  readonly normal: () => number;
  // Where it comes back to when the folded one opens again.
  readonly opened: () => number;
  // Called for every step of the way, in the frame in which it is seen.
  readonly show: (size: number, place: LinePlace) => void;
  // The hand has let go, or a key has decided.
  readonly settle: (place: LinePlace) => void;
}

export interface Hold {
  // How far the hand is from where it took the line.
  readonly draw: (by: number) => void;
  readonly drop: () => void;
}

export interface LineHand {
  readonly take: () => Hold;
  readonly step: (by: number) => void;
  readonly toEnd: (end: "least" | "most") => void;
  readonly toNormal: () => void;
  readonly toggle: () => void;
  readonly go: (place: LinePlace) => void;
  readonly isMoving: () => boolean;
  readonly stop: () => void;
}

const near = 0.3;

// Moves a line by hand and by key. It follows the hand one to one; whatever it has to make up for, because it was past
// a limit or because a panel folds or opens, is a rest that springs to nothing meanwhile.
export function lineHand(owner: LineOwner): LineHand {
  let shown: number | undefined;
  let rest = 0;
  let springing: AnimationPlaybackControls | undefined;

  const stop = () => {
    springing?.stop();
    springing = undefined;
    rest = 0;
  };
  const now = () => shown ?? owner.place().size;

  const paint = (size: number, place: LinePlace) => {
    shown = size;
    owner.show(size, place);
  };

  // From where the line is seen to where `target` says, which may go on meanwhile.
  const makeUp = (
    target: () => number,
    place: () => LinePlace,
    done?: () => void,
  ) => {
    const from = now() - target();
    stop();
    const end = () => {
      stop();
      paint(target(), place());
      done?.();
    };
    if (Math.abs(from) < near || still()) {
      end();
      return;
    }
    rest = from;
    paint(target() + rest, place());
    springing = animate(from, 0, {
      ...leading,
      onUpdate: (left) => {
        rest = left;
        paint(target() + rest, place());
      },
      onComplete: end,
    });
  };

  const go = (place: LinePlace) => {
    makeUp(
      () => place.size,
      () => place,
      () => {
        shown = undefined;
      },
    );
    owner.settle(place);
  };

  const goTo = (wanted: number, asked?: Folded) => {
    const limits = owner.limits();
    const folded = limits.stays ?? asked;
    go({ folded, size: restOf(wanted, limits, folded) });
  };

  const take = (): Hold => {
    const limits = owner.limits();
    const start = now();
    let isDrawn = springing !== undefined;
    let place = placeOf(start, limits, owner.place().folded);
    let target = place.size;
    const aim = (wanted: number) => {
      place = placeOf(wanted, limits, place.folded);
      target =
        place.size +
        (place.folded === undefined ? give(wanted - place.size) : 0);
    };
    makeUp(
      () => target,
      () => place,
    );
    return {
      draw: (by) => {
        const before = place.folded;
        isDrawn = true;
        aim(start + by);
        if (place.folded === before) paint(target + rest, place);
        else
          makeUp(
            () => target,
            () => place,
          );
      },
      // One that was only pressed is where it was.
      drop: () => {
        if (isDrawn) go(place);
        else shown = undefined;
      },
    };
  };

  return {
    take,
    go,
    isMoving: () => shown !== undefined,
    stop: () => {
      stop();
      shown = undefined;
    },
    step: (by) => {
      const { size, folded } = owner.place();
      if (folded === undefined) goTo(size + by);
      else if (by > 0 === (folded === "before")) goTo(owner.opened());
    },
    toEnd: (end) => goTo(owner.limits()[end]),
    toNormal: () => goTo(owner.normal()),
    toggle: () => {
      const { before, after } = owner.limits().foldsAt ?? {};
      if (owner.place().folded !== undefined) goTo(owner.opened());
      else if (before !== undefined) goTo(before, "before");
      else if (after !== undefined) goTo(after, "after");
    },
  };
}
