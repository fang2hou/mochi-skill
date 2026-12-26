// npm comes with Node, so it is first and the default.
export const packageManagers = ["npm", "pnpm", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const runners: Readonly<Record<PackageManager, string>> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  bun: "bunx",
};
