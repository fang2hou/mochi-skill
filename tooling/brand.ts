export const brand = {
  name: "mochi",
  repository: "fang2hou/mochi-skill",
} as const;

export interface MarkPiece {
  readonly token: string;
  readonly path: string;
}

// One soft piece at rest on another: fuller below its middle than above, as a thing that has weight.
function piece(
  centre: number,
  waist: number,
  half: number,
  above: number,
  below: number,
): string {
  const top = [half * 0.7, above * 0.62] as const;
  const bottom = [half * 0.86, below * 0.78] as const;
  const at = (x: number, y: number) =>
    `${Number((centre + x).toFixed(2))} ${Number((waist + y).toFixed(2))}`;
  return [
    `M${at(-half, 0)}`,
    `C${at(-half, -top[1])} ${at(-top[0], -above)} ${at(0, -above)}`,
    `S${at(half, -top[1])} ${at(half, 0)}`,
    `S${at(bottom[0], below)} ${at(0, below)}`,
    `S${at(-half, bottom[1])} ${at(-half, 0)}Z`,
  ].join("");
}

export const markSize = 32;

export const mark: readonly MarkPiece[] = [
  { token: "--color-accent-line", path: piece(16, 22.5, 14.5, 7.5, 6) },
  { token: "--color-accent", path: piece(16, 11.5, 10.5, 7, 5) },
];

export const installCommand = (item: string) =>
  `bunx shadcn@latest add ${brand.repository}/${item}`;
