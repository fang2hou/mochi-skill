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

const frames: Keyframe[] = [
  { boxShadow: "0 0 0 0 var(--glow-color)", opacity: 0 },
  {
    boxShadow:
      "0 0 calc(var(--glow-spread) * 0.5) calc(var(--glow-spread) * 0.2) var(--glow-color)",
    opacity: 1,
    offset: 0.18,
  },
  {
    boxShadow:
      "0 0 calc(var(--glow-spread) * 1.4) var(--glow-spread) var(--glow-color)",
    opacity: 0,
  },
];

const stillFrames: Keyframe[] = [0, 1, 0].map((opacity) => ({
  boxShadow: "0 0 0 calc(var(--glow-spread) * 0.2) var(--glow-color)",
  opacity,
}));

const lights = new WeakMap<HTMLElement, HTMLElement>();

// One soft light from the edge of a control the user has just confirmed something with. Call it from the handler of
// that action, never from a value that changed by itself.
export function confirmGlow(
  control: HTMLElement,
  { after = 0, holds = "*" }: ConfirmGlowOptions = {},
): void {
  const page = control.ownerDocument;
  const view = page.defaultView;
  if (view === null) return;
  const style = view.getComputedStyle(control);
  const light = page.createElement("div");
  light.className = "ui-confirm-glow";
  light.popover = "manual";
  light.ariaHidden = "true";
  for (const token of tokens)
    light.style.setProperty(token, style.getPropertyValue(token));
  light.style.colorScheme = style.colorScheme;
  light.style.borderRadius = style.borderRadius;
  light.style.setProperty(
    "corner-shape",
    style.getPropertyValue("corner-shape"),
  );
  lights.get(control)?.remove();
  lights.set(control, light);
  page.body.append(light);
  light.showPopover();
  const still = view.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animation = light.animate(still ? stillFrames : frames, {
    delay: after,
    duration: milliseconds(style.getPropertyValue("--glow-duration")) || 700,
    easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
    fill: "both",
  });
  const follow = () => {
    if (
      !light.isConnected ||
      animation.playState === "finished" ||
      !control.isConnected ||
      !control.matches(holds)
    ) {
      light.remove();
      return;
    }
    const { left, top, width, height } = control.getBoundingClientRect();
    light.style.width = `${width}px`;
    light.style.height = `${height}px`;
    light.style.translate = `${left}px ${top}px`;
    view.requestAnimationFrame(follow);
  };
  // The state the light waits for is drawn by the next frame.
  view.requestAnimationFrame(follow);
}
