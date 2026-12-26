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

export const agentIds = ["claude", "codex", "other"] as const;

export type AgentId = (typeof agentIds)[number];

interface AgentCommands {
  readonly skill: string;
  // A command, or the configuration to write where there is none.
  readonly mcp: string;
}

const serverCommand = "npx shadcn@latest mcp";

export const mcpJson = `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}`;

const skillFor = (agent: string) => `${skillCommand} --agent ${agent} --yes`;

// Only agents whose own documentation says the same as the command does.
export const agents: Readonly<Record<AgentId, AgentCommands>> = {
  claude: {
    skill: skillFor("claude-code"),
    mcp: `claude mcp add --scope project shadcn -- ${serverCommand}`,
  },
  codex: {
    skill: skillFor("codex"),
    mcp: `codex mcp add shadcn -- ${serverCommand}`,
  },
  other: { skill: skillCommand, mcp: mcpJson },
};

export const createCommand =
  "bunx create-vite@latest . --template react-ts --no-interactive";

export const listCommand = `bunx shadcn@latest list ${brand.repository}`;
