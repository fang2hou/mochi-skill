import { brand, skillCommand } from "./brand";

export const componentsJson = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "src/ui",
    "ui": "src/ui",
    "lib": "src/ui",
    "hooks": "src/ui",
    "utils": "src/ui/utils"
  }
}`;

export const themeImports = `import "./ui/tokens.css";
import "./ui/base.css";`;

export const agentIds = ["claude", "codex", "cursor"] as const;

export type AgentId = (typeof agentIds)[number];

interface AgentCommands {
  readonly name: string;
  readonly skill: string;
  readonly mcp: string;
}

const serverCommand = "npx shadcn@latest mcp";

const skillFor = (agent: string) => `${skillCommand} --agent ${agent} --yes`;

// Only agents whose own documentation says the same as the command does.
export const agents: Readonly<Record<AgentId, AgentCommands>> = {
  claude: {
    name: "Claude Code",
    skill: skillFor("claude-code"),
    mcp: `claude mcp add --scope project shadcn -- ${serverCommand}`,
  },
  codex: {
    name: "Codex",
    skill: skillFor("codex"),
    mcp: `codex mcp add shadcn -- ${serverCommand}`,
  },
  cursor: {
    name: "Cursor",
    skill: skillFor("cursor"),
    mcp: "bunx shadcn@latest mcp init --client cursor",
  },
};

export const createCommand =
  "bunx create-vite@latest . --template react-ts --no-interactive";

export const listCommand = `bunx shadcn@latest list ${brand.repository}`;
