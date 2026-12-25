# accordion

Several parts of a kind, each under its heading.

Not for: content most people need; show it.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/accordion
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
import { CreditCard, Shield, Users } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./accordion";
import { Badge } from "./badge";
import { Icon } from "./icon";

<Accordion variant="lines" multiple>
  <AccordionItem value="members">
    <AccordionTrigger
      leading={<Icon icon={Users} />}
      trailing={<Badge>12 people</Badge>}
    >
      Members
    </AccordionTrigger>
    <AccordionPanel>Two admins, six editors and four viewers.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="payment">
    <AccordionTrigger leading={<Icon icon={CreditCard} />}>
      Payment
    </AccordionTrigger>
    <AccordionPanel>
      The next bill is on 1 January. The receipt arrives a day later.
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionTrigger
      leading={<Icon icon={Shield} />}
      trailing={<Badge tone="warning">To check</Badge>}
    >
      Security
    </AccordionTrigger>
    <AccordionPanel>
      Three members have not set up two-step sign-in.
    </AccordionPanel>
  </AccordionItem>
</Accordion>;
```
