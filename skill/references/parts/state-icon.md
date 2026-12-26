# state-icon

The outline of an icon that fades to its filled form in one place, right inside a button of your own with `aria-pressed`: `<StateIcon off={…} on={…} />`.

Not for: a `toggle`, which has it as `pressedIcon`; icons with two meanings, such as play and pause.

```sh
npx shadcn@latest add fang2hou/mochi/state-icon
```

Files: `state-icon.tsx`, `state-icon.css`.

## Components

- `StateIcon`: `off: ReactNode`, `on: ReactNode`
