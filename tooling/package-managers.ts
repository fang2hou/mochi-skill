// npm comes with Node, so it is first and the default.
export const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;

export type PackageManager = (typeof packageManagers)[number];

export const runners: Readonly<Record<PackageManager, string>> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx",
};

// A server speaks through its output, where Yarn would write what it installs.
export const serverRunners: typeof runners = {
  ...runners,
  yarn: "yarn dlx -q",
};
