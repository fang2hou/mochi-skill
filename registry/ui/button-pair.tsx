"use client";

import type { LucideIcon } from "lucide-react";
import {
  animate,
  type AnimationPlaybackControls,
  type MotionStyle,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "./button";
import {
  firstWidth,
  opened,
  type PairForm,
  pairForm,
  type PairSide,
  type PairSizes,
} from "./button-pair-layout";
import { leading, still } from "./glide";
import { Icon } from "./icon";
import "./button-pair.css";

export interface PairButton extends Omit<
  ButtonProps,
  "size" | "leading" | "trailing" | "children"
> {
  readonly label: string;
  readonly icon: LucideIcon;
}

// Each text with its distance from the arrow, in whole pixels and one more, so rounding never cuts the last character.
interface Measured extends PairSizes, Record<PairSide, number> {}

const px = (value: string) => Number.parseFloat(value) || 0;

function measure(row: HTMLElement): Measured | undefined {
  const button = row.querySelector<HTMLElement>(":scope > .ui-button");
  const icon = button?.querySelector(".ui-icon");
  // Nothing to measure while the screen lies under another page.
  if (!button || !icon || row.offsetWidth === 0) return undefined;
  const style = getComputedStyle(button);
  const [first = 0, second = 0] = Array.from(
    row.querySelectorAll<HTMLElement>(".ui-button-pair__text"),
    (text) => text.offsetWidth + 1,
  );
  return {
    row: row.offsetWidth,
    gap: px(getComputedStyle(row).columnGap),
    bare:
      px(style.paddingLeft) +
      px(style.paddingRight) +
      px(style.borderLeftWidth) +
      px(style.borderRightWidth) +
      px(getComputedStyle(icon).width),
    text: Math.max(first, second),
    first,
    second,
  };
}

function sideAt(target: EventTarget): PairSide | undefined {
  const button =
    target instanceof Element ? target.closest("[data-pair]") : null;
  const side = button?.getAttribute("data-pair");
  return side === "first" || side === "second" ? side : undefined;
}

// Two buttons that share a row evenly, the first with its arrow at the left, the second at the right. Where the texts do
// not fit, the second shows its text and the first only its arrow, until the first is pointed at or focused.
export function ButtonPair({
  first,
  second,
}: {
  readonly first: PairButton;
  readonly second: PairButton;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<PairForm>("wide");
  const [pointed, setPointed] = useState<PairSide>();
  const [focused, setFocused] = useState<PairSide>();
  const grown = pointed ?? focused ?? "second";

  const sizes = useMotionValue<Measured | undefined>(undefined);
  // One value places the line between the two, so handing the width over is one movement.
  const width = useMotionValue(0);
  const target = useRef<number>(undefined);
  const move = useRef<AnimationPlaybackControls>(undefined);

  useLayoutEffect(() => {
    const element = row.current;
    if (element === null) return undefined;
    const hover = window.matchMedia("(hover: hover)");
    const place = (glides: boolean) => {
      const now = measure(element);
      if (now === undefined) return;
      const before = sizes.get();
      sizes.set(now);
      setForm(pairForm(now, hover.matches));
      const next = firstWidth(now, grown);
      if (next === target.current) return;
      target.current = next;
      move.current?.stop();
      if (glides && before !== undefined && !still())
        move.current = animate(width, next, leading);
      else width.jump(next);
    };
    place(true);
    const measureAgain = () => place(false);
    const resize = new ResizeObserver(measureAgain);
    resize.observe(element);
    for (const text of element.querySelectorAll(".ui-button-pair__text"))
      resize.observe(text);
    hover.addEventListener("change", measureAgain);
    return () => {
      resize.disconnect();
      hover.removeEventListener("change", measureAgain);
    };
  }, [grown, sizes, width]);

  const textWidth = (side: PairSide) => () => {
    const now = sizes.get();
    const at = width.get();
    return now === undefined ? "0px" : `${opened(now, at, side) * now[side]}px`;
  };
  const firstText = useTransform(textWidth("first"));
  const secondText = useTransform(textWidth("second"));
  const firstShare = useTransform(() => `${width.get()}px`);

  const button = (side: PairSide, { label, icon, ...rest }: PairButton) => (
    <Button
      {...rest}
      data-pair={side}
      data-grown={grown === side || undefined}
      leading={side === "first" && <Icon icon={icon} />}
      trailing={side === "second" && <Icon icon={icon} />}
    >
      <span className="ui-button-pair__label">
        <span className="ui-button-pair__text">{label}</span>
      </span>
    </Button>
  );

  return (
    <motion.div
      ref={row}
      className="ui-button-pair"
      data-form={form}
      style={
        {
          "--pair-first": firstShare,
          "--pair-first-text": firstText,
          "--pair-second-text": secondText,
        } as MotionStyle
      }
      // Between the two buttons the last one keeps its width, so crossing over never goes back to equal.
      onPointerOver={(event) =>
        setPointed((last) => sideAt(event.target) ?? last)
      }
      onPointerLeave={() => setPointed(undefined)}
      onFocus={(event) => {
        if (event.target.matches(":focus-visible"))
          setFocused(sideAt(event.target));
      }}
      onBlur={() => setFocused(undefined)}
    >
      {button("first", first)}
      {button("second", second)}
    </motion.div>
  );
}
