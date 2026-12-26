# voice-motion

How a voice moves things: the level as a number or a function asked once per frame, its rise and fall, and the spring of the dough.

```sh
bunx shadcn@latest add fang2hou/mochi/voice-motion
```

Files: `voice-motion.ts`.

Also exports: `easedLevel`, `levelNow`, `loudnessOf(samples: Float32Array): number`, `sprung(from: Springy, to: number, passed: number): Springy`, `everyFrame(draw: (passed: number) => void): () => void`.
