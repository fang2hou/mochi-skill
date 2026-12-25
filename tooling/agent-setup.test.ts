import { expect, test } from "bun:test";
import { join } from "node:path";
import { agentPrompt } from "../preview/src/agent-prompt";
import { agents, componentsJson, themeImports } from "./agent-setup";

const readme = await Bun.file(join(import.meta.dir, "../README.md")).text();
const commands = Object.values(agents).flatMap(({ skill, mcp }) => [
  skill,
  mcp,
]);

test("the README says the same as the home page", () => {
  expect(readme).toContain(agentPrompt.en);
  const byHand = readme.replace(agentPrompt.en, "");
  for (const text of [componentsJson, themeImports, ...commands])
    expect(byHand).toContain(text);
});

test("the prompt has every command in every language", () => {
  const blocks = (prompt: string) => prompt.match(/^```[\s\S]*?^```$/gm);
  for (const prompt of Object.values(agentPrompt)) {
    expect(blocks(prompt)).toEqual(blocks(agentPrompt.en));
    for (const command of commands) expect(prompt).toContain(command);
  }
});
