# read-aloud

The last of the `MessageActions`: read an answer aloud, pause, go on and stop. The voice belongs to the app.

Not for: talking with the agent (`voice-conversation`), a player for sound.

```sh
bunx shadcn@latest add fang2hou/mochi/read-aloud
```

Files: `read-aloud.tsx`, `read-aloud.css`. Comes with: `announcement`, `button`, `icon`, `part`, `presence`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ReadAloud`: `state: Reading`, `onStateChange: (state: Reading) => void`, `disabled?: boolean`, `readLabel?: string`, `pauseLabel?: string`, `resumeLabel?: string`, `stopLabel?: string`; plus the props of `<span>`

## Types

- `Reading`: `"stopped" | "playing" | "paused"`

## Sample

```tsx
import { ReadAloud } from "./read-aloud";

<ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
```
