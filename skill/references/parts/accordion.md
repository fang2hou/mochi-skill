# accordion

Several parts of a kind, each under its heading.

Not for: content most people need; show it.

```sh
bunx shadcn@latest add fang2hou/mochi/accordion
```

Files: `accordion.tsx`, `accordion.css`. Comes with: `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Accordion`: `variant?: "surfaces" | "lines"`, `className?: string`; plus the props of Base UI `Accordion.Root`
  - `variant`: Each item on a surface of its own, or rows with lines between them inside a card.
- `AccordionItem`: `className?: string`; plus the props of Base UI `Accordion.Item`
- `AccordionTrigger`: `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Accordion.Trigger`
- `AccordionPanel`: `className?: string`; plus the props of Base UI `Accordion.Panel`

## Sample

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./accordion";

<Accordion defaultValue={["invite"]} style={{ width: 560 }}>
  <AccordionItem value="invite">
    <AccordionTrigger>What can invited members do</AccordionTrigger>
    <AccordionPanel>
      They can read shared documents and comment on them. To let them edit,
      change their role in the list of members.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="payment">
    <AccordionTrigger>Can I change how I pay</AccordionTrigger>
    <AccordionPanel>
      At any time. The new method applies from the next bill.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="leave">
    <AccordionTrigger>What happens to my data if I leave</AccordionTrigger>
    <AccordionPanel>
      You can restore it for 30 days. After that, everything is deleted.
    </AccordionPanel>
  </AccordionItem>
</Accordion>;
```
