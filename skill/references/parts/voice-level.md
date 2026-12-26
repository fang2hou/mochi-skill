# voice-level

A voice as a row of lines, still while nobody speaks; a plain bar under reduced motion.

Not for: a share of something (`meter`), the picture of a recording.

```sh
bunx shadcn@latest add fang2hou/mochi/voice-level
```

Files: `voice-level.tsx`, `voice-level.css`. Comes with: `glide`, `part`, `voice-motion`.

## Components

- `VoiceLevel`: `level: Loudness`; plus the props of `<span>`

## Types

- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { VoiceLevel } from "./voice-level";

<VoiceLevel level={() => (speaks ? murmur(performance.now()) : 0)} />;
```
