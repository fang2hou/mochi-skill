// A theme from three decisions: the main colour, the highlight and the warmth of the paper. Everything else keeps the
// place it has in tokens.css, its lightness and its share of colour, and takes on the hues of the theme. Then every
// pair of letters and ground is measured, and what cannot be read moves in lightness until it can.

export type Rgba = readonly [number, number, number, number];

export const sides = ["light", "dark"] as const;
export type Side = (typeof sides)[number];
// A colour in hex, or `var(--color-…)` where a role is another one on that side.
export type Tokens = ReadonlyMap<string, Readonly<Record<Side, string>>>;

export interface Decisions {
  readonly main: string;
  // Hue and strength of what is selected and what to look at next; its lightness follows the use. Without it, that of
  // the main colour.
  readonly highlight?: string;
  // From -1, cool, over 0, grey, to 1, the warm paper of ink and gold.
  readonly warmth: number;
}

export interface Theme {
  readonly page: Tokens;
  // What differs on a wide ground of the highlight.
  readonly gold: Tokens;
  // Shadows and the light after a success.
  readonly effects: ReadonlyMap<string, string>;
}

const linear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};
const encoded = (value: number) =>
  255 *
  (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);

export function hexOf([red, green, blue, alpha]: Rgba): string {
  const channels =
    alpha < 1 ? [red, green, blue, alpha * 255] : [red, green, blue];
  return `#${channels.map((each) => Math.round(each).toString(16).padStart(2, "0")).join("")}`;
}

export function rgbaOf(hex: string): Rgba {
  const short = /^#[\da-f]{3}$/i.test(hex);
  const pairs = short
    ? [...hex.slice(1)].map((each) => each + each)
    : (/^#(?:[\da-f]{6}|[\da-f]{8})$/i.test(hex) &&
        hex.slice(1).match(/../g)) ||
      [];
  if (pairs.length === 0) throw new Error(`${hex} is no colour in hex`);
  const [red = 0, green = 0, blue = 0, alpha = 255] = pairs.map((pair) =>
    Number.parseInt(pair, 16),
  );
  return [red, green, blue, alpha / 255];
}

export function over(top: Rgba, ground: Rgba): Rgba {
  const alpha = top[3];
  const mix = (index: 0 | 1 | 2) =>
    top[index] * alpha + ground[index] * (1 - alpha);
  return [mix(0), mix(1), mix(2), 1];
}

export const luminance = ([red, green, blue]: Rgba) =>
  0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);

export function contrast(first: Rgba, second: Rgba): number {
  const [one, other] = [luminance(first), luminance(second)];
  return (Math.max(one, other) + 0.05) / (Math.min(one, other) + 0.05);
}

export interface Oklch {
  readonly lightness: number;
  readonly chroma: number;
  readonly hue: number;
}

export function oklabOf(colour: Rgba): readonly [number, number, number] {
  const [red, green, blue] = [
    linear(colour[0]),
    linear(colour[1]),
    linear(colour[2]),
  ];
  const long = Math.cbrt(
    0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue,
  );
  const middle = Math.cbrt(
    0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue,
  );
  const short = Math.cbrt(
    0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue,
  );
  return [
    0.2104542553 * long + 0.793617785 * middle - 0.0040720468 * short,
    1.9779984951 * long - 2.428592205 * middle + 0.4505937099 * short,
    0.0259040371 * long + 0.7827717662 * middle - 0.808675766 * short,
  ];
}

const round = (hue: number) => ((hue % 360) + 360) % 360;
// The short way from one hue to another.
const turn = (from: number, to: number) => round(to - from + 180) - 180;
export const apart = (one: number, other: number) => Math.abs(turn(one, other));
const between = (from: number, to: number, share: number) =>
  from + turn(from, to) * share;
const clamp = (value: number, least: number, most: number) =>
  Math.min(Math.max(value, least), most);

export function oklchOf(colour: Rgba): Oklch {
  const [lightness, a, b] = oklabOf(colour);
  return {
    lightness,
    chroma: Math.hypot(a, b),
    hue: round((Math.atan2(b, a) * 180) / Math.PI),
  };
}

function channelsOf({ lightness, chroma, hue }: Oklch) {
  const angle = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(angle);
  const b = chroma * Math.sin(angle);
  const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const middle = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * middle + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * middle - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * middle + 1.707614701 * short,
  ] as const;
}

const onScreen = (colour: Oklch) =>
  channelsOf(colour).every((each) => each >= -0.0005 && each <= 1.0005);

// As much of the wished chroma as a screen has at this lightness and hue.
function strongest(colour: Oklch): Oklch {
  if (onScreen(colour)) return colour;
  let [least, most] = [0, colour.chroma];
  for (let step = 0; step < 16; step++) {
    const chroma = (least + most) / 2;
    if (onScreen({ ...colour, chroma })) least = chroma;
    else most = chroma;
  }
  return { ...colour, chroma: least };
}

export function hexOfOklch(colour: Oklch, alpha = 1): string {
  const [red, green, blue] = channelsOf(
    strongest({ ...colour, lightness: clamp(colour.lightness, 0, 1) }),
  ).map((each) => encoded(clamp(each, 0, 1)));
  return hexOf([red ?? 0, green ?? 0, blue ?? 0, alpha]);
}

const readTokens = (css: string): Tokens =>
  new Map(
    [
      ...css.matchAll(
        /--color-([\w-]+):\s*light-dark\(\s*([^,]+),\s*([^;]+?)\s*\);/g,
      ),
    ].map(([, name = "", light = "", dark = ""]) => [name, { light, dark }]),
  );

// The tokens of a sheet such as tokens.css. The part for the wide ground of the highlight stands behind its selector.
export function tokensOf(sheet: string): Theme {
  const start = sheet.search(/\.ui-gold-ground[,\s]/);
  const page = start < 0 ? sheet : sheet.slice(0, start);
  return {
    page: readTokens(page),
    gold: readTokens(start < 0 ? "" : sheet.slice(start)),
    effects: new Map(
      [...page.matchAll(/(--shadow-[\w-]+|--glow-color):\s*([^;]+);/g)].map(
        ([, name = "", value = ""]) => [name, value.replace(/\s+/g, " ")],
      ),
    ),
  };
}

const aliasOf = (value: string) => /^var\(--color-([\w-]+)\)$/.exec(value)?.[1];

export function colour(tokens: Tokens, name: string, side: Side): Rgba {
  const value = tokens.get(name)?.[side];
  if (value === undefined) throw new Error(`There is no token ${name}`);
  const other = aliasOf(value);
  return other === undefined ? rgbaOf(value) : colour(tokens, other, side);
}

// Letters, what they stand on, and what lies under that when it lets the ground through.
export type Pair = readonly [letters: string, on: string, under?: string];

const across = (
  letters: readonly string[],
  on: readonly string[],
  under: readonly string[] = ["surface"],
): readonly Pair[] =>
  letters.flatMap((each) =>
    on.flatMap((ground) =>
      under.map((below) => [each, ground, below] as const),
    ),
  );

const roles = ["danger", "warning", "success", "ai"] as const;
type Role = (typeof roles)[number];
const grounds = ["surface", "desk", "subtle", "popover"] as const;
const words = ["text-strong", "text", "text-2", "text-3"] as const;

export const leastForLetters = 4.5;
export const leastForEdges = 3;

export const letters: readonly Pair[] = [
  ...across([...words, "accent", ...roles], grounds),
  ...across(words, ["field"]),
  ...across(["text-muted"], ["surface", "desk"]),
  ...across(
    ["text-strong", "text", "text-2"],
    ["fill", "track", "tag", "row-hover", "fill-quiet"],
    grounds,
  ),
  ...across(["text"], ["tag-hover", "control-hover", "control"], grounds),
  ...across(["text", "text-2"], ["choice-hover", "choice-pressed"], grounds),
  ...across(["text", "text-2"], ["accent-tint", "sunken"]),
  ...across(["on-solid"], ["accent", "accent-pressed", ...roles]),
  ["on-danger-solid", "danger-solid"],
  ["on-thumb", "thumb"],
  ["on-accent-tint", "accent-tint"],
  ["on-accent-fill", "accent-fill"],
  ["on-accent-fill", "accent-chip"],
  ["on-info-fill", "info-fill"],
  ["on-hit", "hit"],
  ["on-hit", "hit-current"],
  ["on-ink", "ink"],
  ["on-tooltip", "tooltip"],
  ["on-selection", "selection"],
  ...roles.flatMap((role): readonly Pair[] => [
    [role, `${role}-tint`],
    [role, role === "ai" ? "ai-selected" : `${role}-fill`],
    ["text", `${role}-tint`],
    ["text-2", `${role}-tint`],
  ]),
  ["danger", "danger-wash"],
  ...across(["day-off"], ["surface", "popover"]),
  ...across(["info", "text", "text-2"], ["info-tint"]),
  ...across(
    [
      "code-comment",
      "code-keyword",
      "code-string",
      "code-constant",
      "code-name",
    ],
    ["surface", "subtle"],
  ),
];

// The edge of a control, a thumb and the ring of the focus.
export const edges: readonly Pair[] = [
  ...across(["accent", "check-border", "danger"], [...grounds, "field"]),
  ...across(["switch"], grounds),
  ...across(["accent", "text-muted", "switch"], ["choice-hover"], grounds),
  ...across(
    ["accent-pressed", "text-3", "switch"],
    ["choice-pressed"],
    grounds,
  ),
  ["knob", "switch"],
  ["accent", "accent-tint"],
];

export const goldLetters: readonly Pair[] = [
  ...across([...words, "accent"], ["surface", "accent-tint"]),
  ...across(["text-strong", "text", "text-2"], ["fill", "track", "tag"]),
  ...across(
    ["text", "text-2"],
    ["choice-hover", "choice-pressed"],
    ["surface", "accent-tint"],
  ),
  ...across(["text", "text-3"], ["field"]),
  ["on-thumb", "thumb"],
  ["on-accent-fill", "accent-chip"],
];

export const goldEdges = across(["accent", "check-border"], ["surface"]);

export function ratioOf(
  tokens: Tokens,
  [ink, on, under = "surface"]: Pair,
  side: Side,
): number {
  const ground = over(colour(tokens, on, side), colour(tokens, under, side));
  return contrast(over(colour(tokens, ink, side), ground), ground);
}

export const tooLow = (
  tokens: Tokens,
  pairs: readonly Pair[],
  side: Side,
  least: number,
): readonly string[] =>
  pairs.flatMap((pair) => {
    const ratio = ratioOf(tokens, pair, side);
    const [ink, on, under = "surface"] = pair;
    return ratio >= least
      ? []
      : [`${ink} on ${on} over ${under}: ${ratio.toFixed(2)}`];
  });

type Family = "paper" | "main" | "highlight" | "code" | Role;

const highlightAtNight =
  /^(?:switch(?:-hover)?|selection|thumb|knob|on-(?:thumb|accent-tint|accent-fill|hit|selection))$/;

function familyOf(name: string, side: Side): Family {
  const role = roles.find(
    (each) => name === each || name.startsWith(`${each}-`),
  );
  if (role !== undefined) return role;
  if (/^accent(?:-pressed)?$/.test(name)) return "main";
  if (/^(?:accent-|hit|info)/.test(name)) return "highlight";
  if (name.startsWith("code-") && name !== "code-comment") return "code";
  if (side === "dark" && name === "ink") return "main";
  if (side === "dark" && highlightAtNight.test(name)) return "highlight";
  return "paper";
}

// Where the families of tokens.css stand, by which their hues are told.
const paperHue = 80;
const coolHue = 255;
export const inkAndGold = {
  main: "#3e2c18",
  highlight: "#f3d07d",
  warmth: 1,
} as const satisfies Decisions;
const inkOfToday = oklchOf(rgbaOf(inkAndGold.main));
const goldOfToday = oklchOf(rgbaOf(inkAndGold.highlight));
// Yellow turns to amber as it gets darker; other hues stay as they are.
const bendWithin = 40;

interface Seat {
  // Where it stands as long as nothing is in its way, and how far it may go to either side.
  readonly home: number;
  readonly back: number;
  readonly ahead: number;
  // How far it keeps from its neighbours and from the main colour, in degrees.
  readonly room: number;
  readonly fromMain: number;
}

// Danger keeps to red, warning to orange and yellow, success to green, and AI to the blues, where nothing warns.
const homeOf = (hex: string) => oklchOf(rgbaOf(hex)).hue;
const seats: Readonly<Record<Role, Seat>> = {
  danger: {
    home: homeOf("#9d1137"),
    back: 6,
    ahead: 12,
    room: 30,
    fromMain: 30,
  },
  warning: {
    home: homeOf("#9c4d00"),
    back: 12,
    ahead: 38,
    room: 32,
    fromMain: 50,
  },
  success: {
    home: homeOf("#006758"),
    back: 36,
    ahead: 22,
    room: 50,
    fromMain: 44,
  },
  ai: {
    home: homeOf("#28567e"),
    back: 48,
    ahead: 42,
    room: 46,
    fromMain: 46,
  },
};

// AI has the fewest places to go, so success, which has room among the greens, comes after it.
const inTurn = ["danger", "warning", "ai", "success"] as const;

interface Neighbour {
  readonly isMain?: boolean;
  readonly hue: number;
  readonly weight: number;
}

function seatOf(
  { home, back, ahead, room, fromMain }: Seat,
  neighbours: readonly Neighbour[],
): number {
  let best = { hue: home, cost: Number.POSITIVE_INFINITY };
  for (let step = -back; step <= ahead; step++) {
    const hue = home + step;
    let cost = Math.abs(step);
    for (const each of neighbours)
      cost +=
        each.weight *
        Math.max((each.isMain ? fromMain : room) - apart(hue, each.hue), 0) *
        6;
    if (cost < best.cost) best = { hue, cost };
  }
  return best.hue;
}

// How much of a hue one sees in a colour: nothing in ink, all of it in a clear red.
const hueSeen = (chroma: number) => clamp((chroma - 0.045) / 0.055, 0, 1);

interface Plan {
  readonly main: Oklch;
  readonly highlight: Oklch;
  readonly paper: { readonly hue: number; readonly share: number };
  readonly roles: Readonly<
    Record<Role, { readonly hue: number; readonly deeper: number }>
  >;
}

function planOf({ main: mainHex, highlight, warmth }: Decisions): Plan {
  const picked = oklchOf(rgbaOf(mainHex));
  // Below this, pressed could not get darker any more.
  const main = { ...picked, lightness: Math.max(picked.lightness, 0.22) };
  const wished = highlight === undefined ? main : oklchOf(rgbaOf(highlight));
  const seen = hueSeen(main.chroma);
  const near: Neighbour[] = [
    { isMain: true, hue: main.hue, weight: seen },
    { hue: wished.hue, weight: hueSeen(wished.chroma) * 0.4 },
  ];
  const hues = {} as Record<Role, { hue: number; deeper: number }>;
  for (const role of inTurn) {
    const hue = seatOf(seats[role], near);
    hues[role] = {
      hue: round(hue),
      // Hue alone is not enough beside a main colour of its own kind: it goes deeper too.
      deeper: seen * clamp(1 - apart(seats[role].home, main.hue) / 40, 0, 1),
    };
    near.push({ hue, weight: 1 });
  }
  const side = warmth < 0 ? coolHue : paperHue;
  return {
    main,
    highlight: wished,
    paper: {
      // The paper leans a little towards the main colour.
      hue: round(side + clamp(turn(side, main.hue) * 0.4, -24, 24) * seen),
      share: Math.abs(clamp(warmth, -1, 1)),
    },
    roles: hues,
  };
}

const coral = 24;

const codeRoles: Readonly<Record<string, Role | "main">> = {
  "code-keyword": "main",
  "code-string": "success",
  "code-constant": "ai",
};

const bent = (hue: number, from: number, was: number) =>
  hue + turn(from, was) * clamp(1 - apart(hue, from) / bendWithin, 0, 1);

function dyed(
  was: Oklch,
  name: string,
  side: Side,
  family: Family,
  plan: Plan,
): Oklch {
  switch (family) {
    case "paper":
      return {
        ...was,
        chroma: was.chroma * plan.paper.share,
        hue: bent(plan.paper.hue, paperHue, was.hue),
      };
    case "highlight": {
      const share = plan.highlight.chroma / goldOfToday.chroma;
      return {
        ...was,
        chroma: was.chroma * Math.min(share, 1.3),
        hue: bent(plan.highlight.hue, goldOfToday.hue, was.hue),
      };
    }
    case "main": {
      const { main } = plan;
      const hue = bent(main.hue, inkOfToday.hue, was.hue);
      const share = main.chroma / inkOfToday.chroma;
      if (side === "light")
        return {
          lightness: main.lightness + was.lightness - inkOfToday.lightness,
          chroma: was.chroma * share,
          hue,
        };
      if (name === "ink")
        return { ...was, chroma: Math.min(was.chroma * share, 0.075), hue };
      // Ink becomes cream at night, and a colour its own light form.
      const own = clamp((main.chroma - inkOfToday.chroma) / 0.09, 0, 1);
      return {
        lightness: was.lightness - 0.115 * own,
        chroma:
          (Math.min(main.chroma, inkOfToday.chroma) +
            Math.max(main.chroma - inkOfToday.chroma, 0) * 0.55) *
          (was.chroma / inkOfToday.chroma),
        hue,
      };
    }
    case "code": {
      const role = codeRoles[name];
      const seen = hueSeen(plan.main.chroma);
      if (role === undefined || seen === 0) return was;
      const hue = role === "main" ? plan.main.hue : plan.roles[role].hue;
      return { ...was, hue: was.hue + turn(was.hue, hue) * seen };
    }
    default: {
      const { hue, deeper } = plan.roles[family];
      // The grounds of danger get the stronger, the redder the main colour is, for they lie beside its blush.
      if (family === "danger" && /-(?:tint|fill|line|wash)$/.test(name))
        return {
          lightness: was.lightness + (side === "light" ? -0.04 : 0.06) * deeper,
          chroma: was.chroma * (1 + 0.8 * deeper),
          hue: between(was.hue, coral, deeper),
        };
      const depth =
        side === "light"
          ? -0.075 * deeper * (was.lightness < 0.6 ? 1 : 0.5)
          : 0.03 * deeper * (was.lightness > 0.6 ? 1 : 0);
      return {
        lightness: was.lightness + depth,
        chroma: was.chroma * (1 - 0.25 * deeper),
        hue: hue + turn(seats[family].home, was.hue),
      };
    }
  }
}

// What is left of a colour for eyes without the red or the green cones, after Machado, Oliveira and Fernandes.
const eyes = [
  [1, 0, 0, 0, 1, 0, 0, 0, 1],
  [
    0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182,
    0.04294, 0.968881,
  ],
  [
    0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882,
    -0.048116, 1.051998,
  ],
] as const;

function seenBy(eye: (typeof eyes)[number], colour: Rgba): Rgba {
  const light = [linear(colour[0]), linear(colour[1]), linear(colour[2])];
  const row = (start: 0 | 3 | 6) =>
    encoded(
      clamp(
        light.reduce(
          (sum, each, index) => sum + each * (eye[start + index] ?? 0),
          0,
        ),
        0,
        1,
      ),
    );
  return [row(0), row(3), row(6), 1];
}

// How different two colours look to the eye that tells them apart worst.
export const difference = (one: Rgba, other: Rgba): number =>
  Math.min(
    ...eyes.map((eye) => {
      const [first, second] = [
        oklabOf(seenBy(eye, one)),
        oklabOf(seenBy(eye, other)),
      ];
      return Math.hypot(
        first[0] - second[0],
        first[1] - second[1],
        first[2] - second[2],
      );
    }),
  );

export const leastDifference = 0.1;

const dangerDepths = {
  light: [
    [0.36, 0.12],
    [0.54, 0.19],
  ],
  dark: [
    [0.37, 0.115],
    [0.66, 0.17],
  ],
} as const;

// The button that deletes is never to be taken for the main one, neither beside a red main colour nor, by eyes that do
// not tell red from green, beside a green one. Where the two look alike it leaves the ladder: deeper, or else brighter.
function keepDangerApart(
  page: Map<string, Readonly<Record<Side, string>>>,
  side: Side,
  plan: Plan,
  hand: Hand,
): void {
  const solid = page.get("danger-solid");
  const ink = page.get("on-danger-solid");
  if (solid === undefined || ink === undefined) return;
  if (hand.page?.["danger-solid"]?.[side] !== undefined) return;
  // Beside an ink the hue is enough, and ink and gold stays as it is.
  if (hueSeen(plan.main.chroma) === 0) return;
  const main = colour(page, "accent", side);
  if (difference(main, colour(page, "danger-solid", side)) >= leastDifference)
    return;
  const { hue } = plan.roles.danger;
  const [best] = dangerDepths[side]
    .map(([lightness, chroma]) => hexOfOklch({ lightness, chroma, hue }))
    .toSorted(
      (one, other) =>
        difference(main, rgbaOf(other)) - difference(main, rgbaOf(one)),
    );
  if (best === undefined) return;
  const isDeep = oklchOf(rgbaOf(best)).lightness < 0.6;
  page.set("danger-solid", { ...solid, [side]: best });
  page.set("on-danger-solid", {
    ...ink,
    [side]: hexOfOklch(
      isDeep
        ? {
            lightness: side === "light" ? 1 : 0.93,
            chroma: side === "light" ? 0 : 0.035,
            hue,
          }
        : { lightness: 0.2, chroma: 0.03, hue },
    ),
  });
  readable(page, "on-danger-solid", side, [[letters, leastForLetters]]);
}

// A red main colour, or a red highlight, takes the look of danger away from it. So information, which is blush in such a
// theme, goes back to the paper, and the days off, which are red everywhere else, are told by a quieter ink.
function quietBesideRed(
  page: Map<string, Readonly<Record<Side, string>>>,
  plan: Plan,
  hand: Hand,
): void {
  const isRed = ({ hue, chroma }: Oklch, least: number) =>
    chroma > least && apart(hue, seats.danger.home) < 26;
  const set = (name: string, light: string, dark: string) =>
    page.set(name, { light, dark, ...hand.page?.[name] });
  if (isRed(plan.main, 0.09))
    set("day-off", "var(--color-text-3)", "var(--color-text-3)");
  if (!isRed(plan.main, 0.09) && !isRed(plan.highlight, 0.04)) return;
  const hue = plan.paper.hue;
  set(
    "info-tint",
    hexOfOklch({ lightness: 0.952, chroma: 0.008, hue }),
    hexOfOklch({ lightness: 0.285, chroma: 0.01, hue }),
  );
  set(
    "info-fill",
    hexOfOklch({ lightness: 0.93, chroma: 0.012, hue }),
    "var(--color-accent-chip)",
  );
  set("on-info-fill", "var(--color-accent)", "var(--color-on-accent-fill)");
  set("info", "var(--color-text-2)", "var(--color-text-2)");
  set("info-line", "var(--color-border-strong)", "var(--color-border-strong)");
}

const besideMain = 0.06;
const furthest = 0.06;

// Where hue tells nothing, for eyes that do not tell red from green, warning and success step aside in lightness, as far
// as they can still be read and no further than the look bears.
function stepAside(
  page: Map<string, Readonly<Record<Side, string>>>,
  role: "warning" | "success",
  side: Side,
  plan: Plan,
  hand: Hand,
): void {
  const own = page.get(role);
  if (own === undefined || hand.page?.[role]?.[side] !== undefined) return;
  if (hueSeen(plan.main.chroma) === 0) return;
  const main = colour(page, "accent", side);
  const was = oklchOf(colour(page, role, side));
  const pairs = letters.filter(([ink, on]) => ink === role || on === role);
  let best = {
    value: own[side],
    apart: difference(main, colour(page, role, side)),
  };
  for (let step = 1; step * 0.005 <= furthest; step++)
    for (const way of [-1, 1]) {
      if (best.apart >= besideMain) break;
      const value = hexOfOklch({
        ...was,
        lightness: was.lightness + way * step * 0.005,
      });
      const far = difference(main, rgbaOf(value));
      page.set(role, { ...own, [side]: value });
      if (
        far > best.apart &&
        pairs.every((pair) => ratioOf(page, pair, side) >= leastForLetters)
      )
        best = { value, apart: far };
    }
  page.set(role, { ...own, [side]: best.value });
}

const finer = 0.0025;

// The lightness next to the wished one with which every pair of the token can be read.
function readable(
  tokens: Map<string, Readonly<Record<Side, string>>>,
  name: string,
  side: Side,
  demands: readonly (readonly [pairs: readonly Pair[], least: number])[],
): void {
  const own = tokens.get(name);
  if (own === undefined) return;
  const concerned = demands.map(
    ([pairs, least]) =>
      [
        pairs.filter(([ink, on]) => ink === name || on === name),
        least,
      ] as const,
  );
  const holds = () =>
    concerned.every(([pairs, least]) =>
      pairs.every((pair) => ratioOf(tokens, pair, side) >= least),
    );
  if (holds()) return;
  const start = colour(tokens, name, side);
  const wished = oklchOf(start);
  for (let step = 1; step * finer <= 1; step++)
    for (const way of side === "light" ? [-1, 1] : [1, -1]) {
      const lightness = wished.lightness + way * step * finer;
      if (lightness < 0 || lightness > 1) continue;
      tokens.set(name, {
        ...own,
        [side]: hexOfOklch({ ...wished, lightness }, start[3]),
      });
      if (holds()) return;
    }
  tokens.set(name, own);
}

// First the inks that others are named after, then the letters that stand on a ground of their own.
const inOrder = [
  "text-strong",
  "text",
  "text-2",
  "text-3",
  "text-muted",
  "check-border",
  "accent",
  "accent-pressed",
  "knob",
  "switch",
  ...roles,
  "day-off",
  "info",
  "on-solid",
  "on-danger-solid",
  "on-thumb",
  "on-accent-tint",
  "on-accent-fill",
  "on-info-fill",
  "on-hit",
  "on-ink",
  "on-tooltip",
  "on-selection",
  "code-comment",
  "code-keyword",
  "code-string",
  "code-constant",
  "code-name",
] as const;

// What a theme may have to correct on the ground of its highlight. All of them write it, or the sheet of one theme would
// speak for another beside it.
const alsoInGold = ["accent", "check-border", "on-accent-fill"];

export type Corrections = Readonly<
  Record<string, Partial<Readonly<Record<Side, string>>>>
>;

export interface Hand {
  readonly page?: Corrections;
  readonly gold?: Corrections;
}

// `template` is tokens.css: with the decisions of ink and gold it comes out again as it is.
export function themeOf(
  template: Theme,
  decisions: Decisions,
  hand: Hand = {},
): Theme {
  const plan = planOf(decisions);
  const dye = (name: string, value: string, side: Side, family: Family) => {
    if (!value.startsWith("#")) return value;
    const was = rgbaOf(value);
    return hexOfOklch(dyed(oklchOf(was), name, side, family, plan), was[3]);
  };
  const page = new Map(
    [...template.page].map(([name, { light, dark }]) => [
      name,
      {
        light:
          hand.page?.[name]?.light ??
          dye(name, light, "light", familyOf(name, "light")),
        dark:
          hand.page?.[name]?.dark ??
          dye(name, dark, "dark", familyOf(name, "dark")),
      },
    ]),
  );
  quietBesideRed(page, plan, hand);
  for (const side of sides)
    for (const name of inOrder)
      readable(page, name, side, [
        [letters, leastForLetters],
        [edges, leastForEdges],
      ]);

  for (const side of sides) {
    stepAside(page, "warning", side, plan, hand);
    stepAside(page, "success", side, plan, hand);
    keepDangerApart(page, side, plan, hand);
  }

  const inGold = new Map(page);
  for (const [name, { dark }] of template.gold)
    inGold.set(name, {
      light: page.get(name)?.light ?? "",
      dark: hand.gold?.[name]?.dark ?? dye(name, dark, "dark", "highlight"),
    });
  for (const name of inOrder)
    readable(inGold, name, "dark", [
      [goldLetters, leastForLetters],
      [goldEdges, leastForEdges],
    ]);

  return {
    page,
    gold: new Map(
      [...inGold].filter(
        ([name]) => template.gold.has(name) || alsoInGold.includes(name),
      ),
    ),
    effects: new Map(
      [...template.effects].map(([name, value]) => [
        name,
        value.replace(/#[\da-f]+/gi, (hex) => dye(name, hex, "light", "paper")),
      ]),
    ),
  };
}

const block = (selectors: readonly string[], lines: readonly string[]) =>
  [
    `  ${selectors.join(",\n  ")} {`,
    ...lines.map((line) => `    ${line}`),
    "  }",
  ].join("\n");

const written = (tokens: Tokens) =>
  [...tokens].map(
    ([name, { light, dark }]) =>
      `--color-${name}: light-dark(${light}, ${dark});`,
  );

export const themeClass = (name: string) => `ui-theme-${name}`;

// The sheet of a theme. It holds for the whole page by itself, and with its class for one element among other themes.
// Both sides are written anew wherever a side is chosen, as in tokens.css, but not in another theme further in. One that
// is not `forPages` holds with its class alone.
export function sheetOf(
  name: string,
  theme: Theme,
  about: string,
  forPages = true,
): string {
  const own = `.${themeClass(name)}`;
  const anyTheme = '[class*="ui-theme-"]';
  const mine = `:where(:not(${anyTheme}, ${own} ${anyTheme}:not(${own}) *))`;
  const gold = ':is(.ui-gold-ground, .ui-surface-area[data-tone="accent"])';
  return `@layer theme, base, components, utilities;

/* ${about} */
@layer theme {
${block(
  [
    ...(forPages ? [":root", ".dark", ".light"] : []),
    `${own}${own}`,
    `${own} :is(.dark, .light)${mine}`,
  ],
  [
    "color: var(--color-text);",
    ...written(theme.page),
    ...[...theme.effects].map(([key, value]) => `${key}: ${value};`),
  ],
)}

${block([...(forPages ? [gold] : []), `${own}${gold}`, `${own} ${gold}${mine}`], written(theme.gold))}
}
`;
}
