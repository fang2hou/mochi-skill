# agent-icons

The signs of an agent and of what AI wrote (`AgentIcon`), another agent it hands work to (`SubAgentIcon`), thinking (`ThinkingIcon`) and a spoken conversation (`VoiceIcon`), for screens of your own; the parts have them already. `AgentFilledIcon` stands for an agent without a logo among logos. They go through `Icon`.

Not for: a tool call (`Wrench`) or dictation (`Mic`); stars, a brain or a robot beside them.

```sh
npx shadcn@latest add fang2hou/mochi/agent-icons
```

Files: `agent-icons.ts`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentIcon`
- `AgentFilledIcon`
- `SubAgentIcon`
- `ThinkingIcon`
- `VoiceIcon`

## Sample

```tsx
import { AgentIcon } from "./agent-icons";
import { Button } from "./button";
import { Icon } from "./icon";

<Button tone="ai" leading={<Icon icon={AgentIcon} />}>
  Polish
</Button>;
```
