import { between } from "./crossing";
import { still } from "./glide";
import { tokenMs } from "./presence";

const glideId = "ui-exchange-glide";
const fadeId = "ui-exchange-fade";

interface Fade {
  readonly from: number;
  readonly to: number;
  readonly animation?: Animation;
}

function shownNow({ from, to, animation }: Fade): number {
  if (animation === undefined || animation.playState === "finished") return to;
  return between(from, to, animation.effect?.getComputedTiming().progress ?? 1);
}

function stopGlide(layer: HTMLElement): void {
  for (const animation of layer.getAnimations())
    if (animation.id === glideId) animation.cancel();
}

function scrolledAround(layer: HTMLElement): readonly [HTMLElement, number][] {
  const found: [HTMLElement, number][] = [];
  for (let each = layer.parentElement; each; each = each.parentElement)
    if (each.scrollTop !== 0) found.push([each, each.scrollTop]);
  return found;
}

interface ShowOptions {
  readonly glides?: boolean;
  // It has its place already but is not to be seen yet.
  readonly unseen?: boolean;
}

export interface LayerStage {
  // Puts a layer to the front, once it is in the flow and the one before is not.
  readonly show: (next: HTMLElement, options?: ShowOptions) => void;
  readonly stop: () => void;
}

// Lays the layer that goes over the place of the one that comes, and lets the room glide from the height that is seen.
export function layerStage(): LayerStage {
  let front: HTMLElement | undefined;
  // As last painted: once React has changed the page, the old height can no longer be measured.
  let seen: { readonly width: number; readonly height: number } | undefined;
  const observer = new ResizeObserver((entries) => {
    const box = entries.at(-1)?.borderBoxSize[0];
    if (box) seen = { width: box.inlineSize, height: box.blockSize };
  });

  const fades = new Map<HTMLElement, Fade>();
  const fade = (next: HTMLElement, unseen: boolean) => {
    const page = next.ownerDocument;
    const isFirst = fades.size === 0;
    const easing =
      getComputedStyle(next).getPropertyValue("--ease-in-out").trim() ||
      "ease-in-out";
    const duration = tokenMs(
      still() ? "--duration-fade-out" : "--duration-screen",
      page,
    );
    const now = page.timeline.currentTime;
    if (!fades.has(next)) fades.set(next, { from: 0, to: 0 });
    for (const [layer, last] of fades) {
      if (!layer.isConnected) {
        fades.delete(layer);
        continue;
      }
      const to = layer === next && !unseen ? 1 : 0;
      const from = isFirst ? to : shownNow(last);
      if (from === to && last.to === to) continue;
      if (from === to) {
        fades.set(layer, { from, to });
        continue;
      }
      // The same animation goes on, for whoever waits for its end to take the layer away.
      const running = last.animation?.playState === "running";
      const frames = [{ opacity: from }, { opacity: to }];
      const animation =
        running && last.animation
          ? last.animation
          : layer.animate(frames, { id: fadeId, duration, easing });
      if (running && animation.effect instanceof KeyframeEffect)
        animation.effect.setKeyframes(frames);
      animation.startTime = now;
      fades.set(layer, { from, to, animation });
    }
  };

  const show = (
    next: HTMLElement,
    { glides = true, unseen = false }: ShowOptions = {},
  ) => {
    fade(next, unseen);
    const old = front;
    if (old === next) return;
    front = next;
    observer.disconnect();
    observer.observe(next);
    const from = seen;
    seen = undefined;
    if (old === undefined || from === undefined || !old.isConnected) return;

    // The page keeps its height while it is measured; a shorter one would scroll it at once.
    stopGlide(next);
    stopGlide(old);
    next.style.flex = "none";
    next.style.height = `${from.height}px`;
    const scrolled = scrolledAround(next);
    const pin = (name: string, value: number) =>
      old.style.setProperty(`--layer-${name}`, `${value}px`);
    pin("top", 0);
    pin("left", 0);
    pin("width", from.width);
    pin("height", from.height);
    const start = old.getBoundingClientRect();
    const place = next.getBoundingClientRect();
    pin("top", place.top - start.top);
    pin("left", place.left - start.left);
    next.style.flex = "";
    next.style.height = "";
    const height = next.getBoundingClientRect().height;
    if (glides && !still() && Math.abs(height - from.height) >= 1) {
      const frame = { flex: "none", overflowY: "clip" };
      const timing = {
        id: glideId,
        duration: tokenMs("--duration-screen", next.ownerDocument),
        easing:
          getComputedStyle(next).getPropertyValue("--ease-in-out").trim() ||
          "ease-in-out",
      };
      for (const layer of [old, next])
        layer.animate(
          [
            { ...frame, height: `${from.height}px` },
            { ...frame, height: `${height}px` },
          ],
          timing,
        );
    }
    for (const [element, top] of scrolled)
      if (element.scrollTop !== top) element.scrollTop = top;
  };
  return { show, stop: () => observer.disconnect() };
}
