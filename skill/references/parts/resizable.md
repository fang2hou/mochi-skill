# resizable

Panels side by side or above each other whose line is drawn by hand and by key, such as a list and its letter: `ResizablePanelGroup`, `ResizablePanel` with its sizes in pixels or as a share, `ResizableHandle` between them. `collapsible` lets a panel go to nothing, `storageKey` remembers the sizes.

Not for: the pages of an app beside the content (`sidebar`, which has it); columns that fit the window by themselves (`page`).

```sh
npx shadcn@latest add fang2hou/mochi/resizable
```

Files: `resizable.tsx`, `resizable.css`. Comes with: `panel-group`, `panel-line`, `panel-sizes`, `part`, `ui-text`.

## Components

- `ResizablePanelGroup`: `orientation?: PanelsOrientation`, `storageKey?: string`; plus the props of `<div>`
  - `orientation`: Side by side, or one above the other.
  - `storageKey`: Remembers the sizes in this browser under this name.
- `ResizablePanel`: `defaultSize?: PanelSize`, `minSize?: PanelSize`, `maxSize?: PanelSize`, `collapsible?: boolean`, `size?: PanelSize`, `onSizeChange?: (size: number) => void`, `onSizeCommitted?: (size: number) => void`; plus the props of `<div>`
  - `defaultSize`: In pixels, or as a share of the group such as "30%". Without one the panel takes what the others leave.
  - `collapsible`: Drawn well below its least size it goes to nothing.
  - `size`: The size from outside; 0 is a panel that has gone.
  - `onSizeChange`: In pixels, with every step while the line is drawn; 0 when the panel has gone.
  - `onSizeCommitted`: The same once, when the hand has let go or a key was pressed.
- `ResizableHandle`: `label?: string`, `ruled?: boolean`, `disabled?: boolean`, `onHeldChange?: (held: boolean) => void`; plus the props of `<div>`
  - `label`: Its name for a screen reader.
  - `ruled`: Off where the grounds of the panels part them already.

## Types

- `PanelsOrientation`: `"horizontal" | "vertical"`
- `PanelSize`: `number | `${number}%``

## Sample

```tsx
<ResizablePanelGroup storageKey="letters" style={{ height: 440 }}>
  <ResizablePanel defaultSize={280} minSize={200} maxSize={420} collapsible>
    <LetterList />
  </ResizablePanel>
  <ResizableHandle />
  <ResizablePanel minSize={320}>
    <Letter />
  </ResizablePanel>
</ResizablePanelGroup>
```
