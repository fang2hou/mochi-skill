# voice-look

The eyes and the mouth of a `voice-face`: how they look in each state, when they blink and when they smile.

```sh
bunx shadcn@latest add fang2hou/mochi/voice-look
```

Files: `voice-look.ts`. Comes with: `soft-shape`.

Also exports: `blended`, `lookOf({ state, deaf, voice, joy, since }: Mood): Look`, `followed(from: Look, to: Look, passed: number): Look`, `eyePath`, `mouthPath`, `lidAt(passed: number): number`, `livelyEyes(chance: () => number)`.
