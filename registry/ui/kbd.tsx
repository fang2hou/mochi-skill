"use client";

import { useSyncExternalStore } from "react";
import { classes, type PartProps, usePart } from "./part";
import "./kbd.css";

interface KeyFace {
  readonly apple: string;
  readonly other: string;
  readonly appleSpoken?: string;
}

const faces: Readonly<Record<string, KeyFace>> = {
  mod: { apple: "⌘", other: "Ctrl", appleSpoken: "Command" },
  shift: { apple: "⇧", other: "Shift", appleSpoken: "Shift" },
  alt: { apple: "⌥", other: "Alt", appleSpoken: "Option" },
  ctrl: { apple: "⌃", other: "Ctrl", appleSpoken: "Control" },
  enter: { apple: "⏎", other: "Enter", appleSpoken: "Enter" },
  backspace: { apple: "⌫", other: "Backspace", appleSpoken: "Delete" },
  escape: { apple: "esc", other: "Esc", appleSpoken: "Escape" },
  tab: { apple: "⇥", other: "Tab", appleSpoken: "Tab" },
  up: { apple: "↑", other: "↑" },
  down: { apple: "↓", other: "↓" },
  left: { apple: "←", other: "←" },
  right: { apple: "→", other: "→" },
};

const never = () => () => undefined;
const onApple = () => /mac|iphone|ipad/i.test(navigator.userAgent);

export type KbdProps = PartProps<"span">;

export function Kbd({ render = <kbd />, ...rest }: KbdProps) {
  return usePart("span", "ui-kbd ui-word", { ...rest, render });
}

export interface ShortcutProps extends Omit<PartProps<"span">, "children"> {
  // Names such as "mod", which is ⌘ on Apple devices and Ctrl elsewhere; any other key stands as written.
  readonly keys: readonly string[];
}

export function Shortcut({ keys, className, ...rest }: ShortcutProps) {
  const apple = useSyncExternalStore(never, onApple, () => false);
  const shown = keys.map((key) => {
    const face = faces[key.toLowerCase()];
    if (face === undefined) {
      const label = key.length === 1 ? key.toUpperCase() : key;
      return { key, label, spoken: label };
    }
    const label = apple ? face.apple : face.other;
    return { key, label, spoken: (apple && face.appleSpoken) || label };
  });
  const props = {
    ...rest,
    children: (
      <>
        <span className="ui-shortcut__spoken ui-chrome">
          {shown.map(({ spoken }) => spoken).join(" ")}
        </span>
        {shown.map(({ key, label }) => (
          <Kbd key={key} aria-hidden>
            {label}
          </Kbd>
        ))}
      </>
    ),
  };
  return usePart("span", classes("ui-shortcut", className), props);
}
