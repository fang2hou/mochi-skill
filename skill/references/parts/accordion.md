# accordion

Several parts of a kind, each under its heading.

Not for: content most people need; show it.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/accordion
```

Files: `accordion.tsx`, `accordion.css`. Comes with: `icon`, `part`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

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

<Accordion
  defaultValue={[questions[0][0]]}
  style={{ width: "min(100%, 560px)" }}
>
  {questions.map(([question, answer]) => (
    <AccordionItem key={question} value={question}>
      <AccordionTrigger>{question}</AccordionTrigger>
      <AccordionPanel>{answer}</AccordionPanel>
    </AccordionItem>
  ))}
  <AccordionItem value="closed" disabled>
    <AccordionTrigger>請求書の再発行（準備中）</AccordionTrigger>
    <AccordionPanel>準備中です。</AccordionPanel>
  </AccordionItem>
</Accordion>;
```
