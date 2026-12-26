import { createLucideIcon, type LucideIcon } from "lucide-react";
import type { PackageManager } from "../../tooling/package-managers";
import { filled } from "./agent-marks";

// Drawn here after the shapes one knows them by, on whole pixels at 16 px and as heavy as the marks of the agents.
const NpmMark = createLucideIcon("npm-mark", [
  [
    "path",
    {
      ...filled,
      key: "mark",
      d: "M4.5 2.25h15a2.25 2.25 0 0 1 2.25 2.25v15a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-15a2.25 2.25 0 0 1 2.25-2.25zM6 6v12h6V9h3v9h3V6z",
    },
  ],
]);

const block = (x: number, y: number) =>
  `M${x + 0.75} ${y}h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 .75-.75z`;

const PnpmMark = createLucideIcon("pnpm-mark", [
  [
    "path",
    {
      ...filled,
      key: "mark",
      d: [
        block(1.5, 1.5),
        block(9, 1.5),
        block(16.5, 1.5),
        block(9, 9),
        block(16.5, 9),
        block(1.5, 16.5),
        block(9, 16.5),
        block(16.5, 16.5),
      ].join(""),
    },
  ],
]);

const BunMark = createLucideIcon("bun-mark", [
  [
    "path",
    {
      ...filled,
      key: "mark",
      d: "M12 2.7C18.3 2.7 23.2 7.6 23.2 13.4c0 5.2-4.6 7.9-11.2 7.9S.8 18.6.8 13.4C.8 7.6 5.7 2.7 12 2.7zM7 11.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM17 11.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM10.1 14.8h3.8c.5 0 .8.4.7.9-.3 1.4-1.3 2.3-2.6 2.3s-2.3-.9-2.6-2.3c-.1-.5.2-.9.7-.9zM11.3 5.2c0 1.9-.7 3.2-2 4.2-.5.4 0 1.2.6.9 1.9-.9 2.9-2.6 2.9-5 0-1-1.5-1.1-1.5-.1zM14.4 5.4c.9 1.1 1.3 2.3 1.2 3.7 0 .7 1 .8 1.2.1.4-1.8-.1-3.4-1.4-4.6-.6-.5-1.5.2-1 .8z",
    },
  ],
]);

export const managerMarks: Readonly<Record<PackageManager, LucideIcon>> = {
  npm: NpmMark,
  pnpm: PnpmMark,
  bun: BunMark,
};
