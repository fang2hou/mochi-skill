import { useCallback, useSyncExternalStore } from "react";
import { themes } from "virtual:preview-index";

const storageKey = "ui-kit-preview-theme";
const styleId = "pv-theme";
const listeners = new Set<() => void>();

export const defaultTheme = "";

export interface ThemeChoice {
  readonly name: string;
  readonly swatches: readonly string[];
}

const swatchTokens = ["--color-desk", "--color-accent", "--color-text"];

const swatchesOf = (css: string) =>
  swatchTokens.flatMap((token) => {
    const value = new RegExp(`${token}\\s*:\\s*([^;]+);`).exec(css)?.[1];
    return value === undefined ? [] : [value.trim()];
  });

export const themeChoices: readonly ThemeChoice[] = themes.map((theme) => ({
  name: theme.name,
  swatches: swatchesOf(theme.css),
}));

function stored(): string {
  try {
    const name = localStorage.getItem(storageKey) ?? defaultTheme;
    return themes.some((theme) => theme.name === name) ? name : defaultTheme;
  } catch {
    return defaultTheme;
  }
}

let current = stored();

function apply() {
  const css = themes.find((theme) => theme.name === current)?.css ?? "";
  let style = document.getElementById(styleId);
  if (style === null) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.append(style);
  }
  style.textContent = css;
  document.documentElement.dataset["theme"] = current;
}

export function startTheme() {
  apply();
}

function choose(name: string) {
  current = name;
  try {
    localStorage.setItem(storageKey, name);
  } catch {
    // A private window may refuse storage; the choice then lasts for this visit.
  }
  apply();
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function useTheme() {
  const name = useSyncExternalStore(subscribe, () => current);
  const next = useCallback(() => {
    const names = [defaultTheme, ...themes.map((theme) => theme.name)];
    choose(names[(names.indexOf(current) + 1) % names.length] ?? defaultTheme);
  }, []);
  return { name, choose, next };
}
