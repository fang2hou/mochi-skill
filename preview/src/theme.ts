import { useSyncExternalStore } from "react";
import template from "../../registry/ui/tokens.css?raw";
import {
  type Decisions,
  sheetOf,
  themeClass,
  themeOf,
  tokensOf,
} from "../../skill/scripts/theme-colours";
import {
  type PresetName,
  presetNames,
  presets,
} from "../../tooling/theme-presets";
import { colourOf, hexOf } from "./colour";
import { pairings } from "./theme-pairings";
import { addLook, passOverAfterPress, showLooks } from "./look-passage";

export const ownName = "own";
export type ThemeName = PresetName | typeof ownName;
export const themeNames: readonly ThemeName[] = [...presetNames, ownName];

// index.html reads the same keys before the first paint, and takes the sheet of one's own theme from there.
const nameKey = "preview-theme";
const ownKey = "preview-own-theme";
const sheetKey = "preview-own-sheet";

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Without storage the choice lasts as long as the page.
  }
};

const tokens = tokensOf(template);

export const ownTheme = (decisions: Decisions) => themeOf(tokens, decisions);
export const ownSheet = (decisions: Decisions) =>
  sheetOf(ownName, ownTheme(decisions), "A theme of one's own.");

const isHex = (value: unknown): value is string =>
  typeof value === "string" && /^#[\da-f]{6}$/i.test(value);

function rememberedOwn(): Decisions {
  try {
    const stored = JSON.parse(read(ownKey) ?? "null") as Partial<Decisions>;
    return isHex(stored.main) &&
      isHex(stored.highlight) &&
      typeof stored.warmth === "number"
      ? {
          main: stored.main,
          highlight: stored.highlight,
          warmth: stored.warmth,
        }
      : pairings.yuzu;
  } catch {
    return pairings.yuzu;
  }
}

let own = rememberedOwn();

const isTheme = (value: string | null): value is ThemeName =>
  themeNames.some((name) => name === value);

function remembered(): ThemeName {
  const stored = read(nameKey);
  return isTheme(stored) ? stored : "ink";
}

let current = remembered();

const root = document.documentElement;
const listeners = new Set<() => void>();
const tell = () => {
  for (const listener of listeners) listener();
};

const ownStyle = () => {
  const id = "own-theme";
  const there = document.getElementById(id);
  if (there !== null) return there;
  const made = document.createElement("style");
  made.id = id;
  document.head.append(made);
  return made;
};

ownStyle().textContent = ownSheet(own);

const isShown = () => root.classList.contains(themeClass(current));

function paintBars() {
  for (const side of ["light", "dark"] as const) {
    const probe = document.createElement("i");
    probe.className = side;
    document.body.append(probe);
    const place = document.createElement("i");
    probe.append(place);
    const desk = hexOf(colourOf("--color-desk", place));
    probe.remove();
    for (const meta of document.querySelectorAll<HTMLMetaElement>(
      "meta[name=theme-color]",
    ))
      if (meta.dataset["side"] === side) meta.content = desk;
  }
}

addLook({
  isShown,
  show: () => {
    for (const name of themeNames)
      root.classList.toggle(themeClass(name), name === current);
    paintBars();
  },
});

export function setTheme(name: ThemeName) {
  if (name === current) return;
  current = name;
  write(nameKey, name);
  if (name === ownName) write(sheetKey, ownSheet(own));
  tell();
  passOverAfterPress();
}

let frame = 0;
let saving = 0;

// Follows the hand: the page takes each new colour in the next frame, without a passage.
export function setOwn(decisions: Decisions) {
  own = decisions;
  current = ownName;
  tell();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    ownStyle().textContent = ownSheet(decisions);
    showLooks();
  });
  clearTimeout(saving);
  saving = window.setTimeout(() => {
    write(nameKey, ownName);
    write(ownKey, JSON.stringify(decisions));
    write(sheetKey, ownSheet(decisions));
  }, 200);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useTheme = (): ThemeName =>
  useSyncExternalStore(subscribe, () => current);

// What one's own theme goes on from: the last one, or the preset one looks at.
export const useDecisions = (): Decisions =>
  useSyncExternalStore(subscribe, () =>
    current === ownName ? own : presets[current].decisions,
  );
