# use-stream-level

How loud a `MediaStream` is, as the `level` of `dictation`, `voice-level` and `voice-conversation`. It asks for no microphone; the app passes the stream.

```sh
bunx shadcn@latest add fang2hou/mochi/use-stream-level
```

Files: `use-stream-level.ts`. Comes with: `voice-motion`.

Also exports: `useStreamLevel(stream: MediaStream | undefined): () => number`.

## Sample

```tsx
const level = useStreamLevel(stream);

<VoiceLevel level={level} />;
```
