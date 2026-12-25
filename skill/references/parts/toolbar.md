# toolbar

Tools for one thing in a row, walked with the arrow keys.

Not for: the actions of a page (`page-header`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/toolbar
```

Files: `toolbar.tsx`, `toolbar.css`. Comes with: `button`, `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Toolbar`: `className?: string`; plus the props of Base UI `Toolbar.Root`
- `ToolbarGroup`: `className?: string`; plus the props of Base UI `Toolbar.Group`
- `ToolbarSeparator`: `className?: string`; plus the props of Base UI `Toolbar.Separator`
- `ToolbarIconButton`: `icon: LucideIcon`, `label: string`, `pressed?: boolean`; plus the props of Base UI `Toolbar.Button`
  - `pressed`: For a tool that is on or off; leave it out for one that only acts.
- `ToolbarButton`: `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Toolbar.Button`
- `ToolbarLink`: `className?: string`; plus the props of Base UI `Toolbar.Link`
- `ToolbarInput`: `className?: string`; plus the props of Base UI `Toolbar.Input`

## Sample

```tsx
import { Search } from "lucide-react";
import { Icon } from "./icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./toolbar";

<Toolbar aria-label="Documents">
  <Icon icon={Search} />
  <ToolbarInput aria-label="Search documents" placeholder="Search documents" />
  <ToolbarSeparator />
  <ToolbarLink href="#toolbar">Guide</ToolbarLink>
</Toolbar>;
```
