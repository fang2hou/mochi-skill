# voice-conversation

Talking with an agent instead of writing, in the place of the thread: a mochi that listens, thinks and speaks, subtitles, mute, interrupt and end. What was said belongs in the thread as ordinary messages.

Not for: one message by voice (`dictation`), a call between people.

```sh
bunx shadcn@latest add fang2hou/mochi/voice-conversation
```

Files: `voice-conversation.tsx`, `voice-conversation.css`. Comes with: `announcement`, `button`, `exchange`, `glide`, `icon`, `part`, `presence`, `spoken-text`, `toggle`, `ui-text`, `use-takeover`, `voice-face`, `voice-level`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `VoiceConversation`: `state: VoiceState`, `level?: Loudness`, `caption?: VoiceCaption`, `muted: boolean`, `onMutedChange: (muted: boolean) => void`, `onInterrupt: () => void`, `onEnd: () => void`, `face?: ReactNode`, `label?: string`, `muteLabel?: string`, `interruptLabel?: string`, `endLabel?: string`, `connectingText?: string`, `listeningText?: string`, `thinkingText?: string`, `speakingText?: string`, `mutedText?: string`; plus the props of `<section>`
  - `level`: The user's voice while it listens, the agent's while it speaks.
  - `caption`: One sentence or two at a time, for it is read while it is spoken.
  - `onInterrupt`: The user breaks in while it speaks. An app that hears them do so says it with `state` alone.
  - `onEnd`: Escape does the same.
  - `face`: Stands in the place of the mochi.

## Types

- `VoiceState`: `"connecting" | "listening" | "thinking" | "speaking"`
- `Loudness`: `number | (() => number)`
- `VoiceCaption`: `{ id: string; from: "user" | "agent"; text: string; rest?: string }`

## Sample

```tsx
import { VoiceConversation } from "./voice-conversation";

<VoiceConversation
  state={state}
  level={() => (isHeard ? murmur(performance.now()) : 0)}
  caption={caption}
  muted={muted}
  onMutedChange={setMuted}
  onInterrupt={() => {
    setState("listening");
    setStep(0);
  }}
  onEnd={() => {
    setState("connecting");
    setStep(0);
  }}
/>;
```
