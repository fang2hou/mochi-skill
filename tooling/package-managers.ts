// npm comes with Node, so it is first and the default.
export const packageManagers = ["npm", "pnpm", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const runners: Readonly<Record<PackageManager, string>> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
};

const adding: Readonly<Record<PackageManager, string>> = {
  npm: "npm install",
  pnpm: "pnpm add",
  bun: "bun add",
};

export const packageCommand = (
  manager: PackageManager,
  ...packages: readonly string[]
) => [adding[manager], ...packages].join(" ");
