import { type Box, lightRoom, type Rim } from "./light-room";
import "./confirm-glow.css";

export interface ConfirmGlowOptions {
  // How long the check takes to be drawn; the light starts after it.
  readonly after?: number;
  // A selector the control matches for as long as it is confirmed, such as `[data-checked]`. Without it the light goes.
  readonly holds?: string;
}

const tokens = ["--glow-color", "--glow-spread"] as const;

const milliseconds = (time: string) =>
  Number.parseFloat(time) * (time.trim().endsWith("ms") ? 1 : 1000);

const shadow = (blur: number, spread: number, strength: number) =>
  `0 0 calc(var(--glow-spread) * ${blur}) calc(var(--glow-spread) * ${spread}) color-mix(in srgb, var(--glow-color) ${strength}%, transparent)`;

const frames: Keyframe[] = [
  { boxShadow: shadow(0, 0, 0) },
  { boxShadow: shadow(0.5, 0.2, 100), offset: 0.18 },
  { boxShadow: shadow(1.4, 1, 0) },
];

const stillFrames: Keyframe[] = [0, 100, 0].map((strength) => ({
  boxShadow: shadow(0, 0.2, strength),
}));

// The furthest the light reaches, in spreads: the blur of the last frame lies half outside its edge.
const reachInSpreads = 1.7;

const rects = ({ left, top, right, bottom }: DOMRect): Box => ({
  left,
  top,
  right,
  bottom,
});

// What cuts off its content around the control, from the inside out.
function rimsOf(control: HTMLElement, view: Window): readonly Rim[] {
  const rims: Rim[] = [];
  for (
    let part = control.parentElement;
    part !== null && part !== part.ownerDocument.body;
    part = part.parentElement
  ) {
    const { overflowX, overflowY } = view.getComputedStyle(part);
    if (overflowX === "visible" && overflowY === "visible") continue;
    rims.push({
      box: rects(part.getBoundingClientRect()),
      cutsX: overflowX !== "visible",
      cutsY: overflowY !== "visible",
      scrollsX: part.scrollWidth > part.clientWidth,
      scrollsY: part.scrollHeight > part.clientHeight,
    });
  }
  return rims;
}

const lights = new WeakMap<HTMLElement, () => void>();

// One soft light from the edge of a control the user has just confirmed something with. Call it from the handler of
// that action, never from a value that changed by itself.
export function confirmGlow(
  control: HTMLElement,
  { after = 0, holds = "*" }: ConfirmGlowOptions = {},
): void {
  const view = control.ownerDocument.defaultView;
  if (view === null) return;
  lights.get(control)?.();
  const style = view.getComputedStyle(control);
  const spread = Number.parseFloat(style.getPropertyValue("--glow-spread"));
  const roomOf = () =>
    lightRoom(
      rects(control.getBoundingClientRect()),
      rimsOf(control, view),
      spread * reachInSpreads,
    );

  // The light is a shadow of the control itself, so whatever covers, clips or moves the control does the same to it.
  // Only where an edge lies right at the control does another element carry it.
  let stand: HTMLElement | undefined;
  if (roomOf().short) {
    stand = control.ownerDocument.createElement("div");
    stand.className = "ui-confirm-glow";
    stand.ariaHidden = "true";
    for (const token of tokens)
      stand.style.setProperty(token, style.getPropertyValue(token));
    stand.style.colorScheme = style.colorScheme;
    stand.style.borderRadius = style.borderRadius;
    stand.style.setProperty(
      "corner-shape",
      style.getPropertyValue("corner-shape"),
    );
    control.after(stand);
  }

  const still = view.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animation = (stand ?? control).animate(still ? stillFrames : frames, {
    delay: after,
    duration: milliseconds(style.getPropertyValue("--glow-duration")) || 700,
    easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    // Beside the shadows the control has already.
    composite: "add",
  });
  const end = () => {
    animation.cancel();
    stand?.remove();
    lights.delete(control);
  };
  lights.set(control, end);

  let x = 0;
  let y = 0;
  const place = (light: HTMLElement) => {
    const at = control.getBoundingClientRect();
    light.style.width = `${at.width}px`;
    light.style.height = `${at.height}px`;
    // Measured and not worked out, for a moved ancestor changes what a fixed place is counted from.
    const now = light.getBoundingClientRect();
    x += at.left - now.left;
    y += at.top - now.top;
    light.style.translate = `${x}px ${y}px`;
    const { top, right, bottom, left } = roomOf();
    light.style.clipPath = `inset(${[top, right, bottom, left].map((room) => `${-room}px`).join(" ")})`;
  };
  const follow = () => {
    if (lights.get(control) !== end) return;
    if (
      animation.playState === "finished" ||
      !control.isConnected ||
      !control.matches(holds)
    ) {
      end();
      return;
    }
    if (stand !== undefined) place(stand);
    view.requestAnimationFrame(follow);
  };
  // The state the light waits for is drawn by the next frame.
  view.requestAnimationFrame(follow);
}
