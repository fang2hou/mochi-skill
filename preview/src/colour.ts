export type Rgba = readonly [number, number, number, number];

let context: CanvasRenderingContext2D | null | undefined;

// The browser parses the value, so hex, rgb() and oklch() of a colour proposal all work. A canvas loses the hue of what is
// nearly transparent, so rgb() is read as it stands.
export function parseColour(value: string): Rgba {
  if (/^rgba?\(/.test(value)) {
    const [red = 0, green = 0, blue = 0, alpha = 1] = (
      value.match(/[\d.]+/g) ?? []
    ).map(Number);
    return [red, green, blue, alpha];
  }
  context ??= document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  if (context === null) return [0, 0, 0, 1];
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = "#000";
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0, alpha = 255] = context.getImageData(
    0,
    0,
    1,
    1,
  ).data;
  return [red, green, blue, alpha / 255];
}

// What a token is worth where `element` stands: `light-dark()` has decided by then.
export function colourOf(token: string, element: Element): Rgba {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  element.parentElement?.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return parseColour(value);
}

export function hexOf([red, green, blue, alpha]: Rgba): string {
  const channels =
    alpha < 1 ? [red, green, blue, alpha * 255] : [red, green, blue];
  return `#${channels.map((each) => Math.round(each).toString(16).padStart(2, "0")).join("")}`;
}

export function over(top: Rgba, ground: Rgba): Rgba {
  const alpha = top[3];
  const mix = (index: 0 | 1 | 2) =>
    top[index] * alpha + ground[index] * (1 - alpha);
  return [mix(0), mix(1), mix(2), 1];
}

const linear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

export const luminance = ([red, green, blue]: Rgba) =>
  0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);

export function contrast(first: Rgba, second: Rgba): number {
  const [light, dark] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  ) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

export const grade = (ratio: number) =>
  ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : ratio >= 3 ? "large" : "low";
