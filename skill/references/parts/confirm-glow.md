# confirm-glow

One soft light from the edge of a control of your own, once its check is drawn: call `confirmGlow(control, { after })` in the handler of the press. `--glow-color`, `--glow-spread` and `--glow-duration` set it.

Not for: `feedback`, `check-box` and `toast`, which do it already; a value that changed by itself, a first render, an error, decoration.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/confirm-glow
```

Files: `confirm-glow.ts`, `confirm-glow.css`. Comes with: `light-room`.

Also exports: `confirmGlow( control: HTMLElement, { after = 0, holds = "*" }: ConfirmGlowOptions = {}, ): void`.
