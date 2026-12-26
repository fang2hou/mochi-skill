# choice

The label, the description and the card around a check box, radio or switch.

```sh
bunx shadcn@latest add fang2hou/mochi/choice
```

Files: `choice.tsx`, `choice.css`. Comes with: `part`, `press`.

## Components

- `Choice`: `control: ReactNode`, `children: ReactNode`, `description?: ReactNode`, `card?: boolean`, `controlAtEnd?: boolean`, `className?: string`, `style?: CSSProperties`
  - `control`: The check box, the radio or the switch.
  - `card`: A frame around it that shows what is chosen, for a few weighty options.
  - `controlAtEnd`: Puts the control behind the text, at the end of the line.
