import { expect, test } from "bun:test";
import { join } from "node:path";
import { agentPrompt } from "../preview/src/agent-prompt";
import {
  agentCommands,
  componentsJson,
  createCommand,
  listCommand,
  themeImports,
} from "./agent-setup";
import { installCommand } from "./brand";
import { packageManagers, runners } from "./package-managers";

const readme = await Bun.file(join(import.meta.dir, "../README.md")).text();
const languages = ["ja", "zh", "en"] as const;

test("every package manager has its form of a command", () => {
  expect(
    packageManagers.map((manager) => installCommand(manager, "button")),
  ).toEqual([
    "npx shadcn@latest add fang2hou/mochi/button",
    "pnpm dlx shadcn@latest add fang2hou/mochi/button",
    "yarn dlx shadcn@latest add fang2hou/mochi/button",
    "bunx shadcn@latest add fang2hou/mochi/button",
  ]);
});

test("the MCP server is started by the package manager, and quietly", () => {
  const servers = packageManagers.map((manager) => {
    const { claude, other } = agentCommands(manager);
    const configuration = JSON.parse(other.mcp) as {
      mcpServers: { shadcn: { command: string; args: string[] } };
    };
    const { command, args } = configuration.mcpServers.shadcn;
    expect(claude.mcp).toEndWith(` -- ${[command, ...args].join(" ")}`);
    return [command, args];
  });
  expect(servers).toEqual([
    ["npx", ["shadcn@latest", "mcp"]],
    ["pnpm", ["dlx", "shadcn@latest", "mcp"]],
    ["yarn", ["dlx", "-q", "shadcn@latest", "mcp"]],
    ["bunx", ["shadcn@latest", "mcp"]],
  ]);
});

test("the README says the same as the home page", () => {
  const prompt = agentPrompt("en", "npm");
  expect(readme).toContain(prompt);
  const byHand = readme.replace(prompt, "");
  const commands = Object.values(agentCommands("npm")).flatMap(
    ({ skill, mcp }) => [skill, mcp],
  );
  for (const text of [componentsJson, themeImports, ...commands])
    expect(byHand).toContain(text);
  for (const runner of Object.values(runners))
    expect(byHand).toContain(`\`${runner} shadcn@latest …\``);
});

test("the prompt has every command in every language, for the chosen manager", () => {
  const blocks = (prompt: string) => prompt.match(/^```[\s\S]*?^```$/gm);
  for (const manager of packageManagers) {
    const commands = [
      createCommand(manager),
      listCommand(manager),
      ...Object.values(agentCommands(manager)).flatMap(({ skill, mcp }) => [
        skill,
        mcp,
      ]),
    ];
    for (const language of languages) {
      const prompt = agentPrompt(language, manager);
      expect(blocks(prompt)).toEqual(blocks(agentPrompt("en", manager)));
      for (const command of commands) expect(prompt).toContain(command);
    }
  }
});
