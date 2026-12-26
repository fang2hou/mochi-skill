# resizable

Panels side by side or above each other whose line is drawn by hand and by key, such as a list and its letter: `ResizablePanelGroup`, `ResizablePanel` with its sizes in pixels or as a share, `ResizableHandle` between them. `collapsible` lets a panel go to nothing, and with `collapsedSize` it becomes a rail instead: a `List` in it shows only its marks, a `count` as a dot, a `ListLabel` as a line. The rail is as wide as the mark with its room on both sides (56 for icons of 16 px in rows with 8 px beside them), and each row takes a `Tooltip` with its name while `onCollapsedChange` says so. A rail is right for a few places people know well, each with a clear icon of its own; a list whose rows look alike without their names, such as letters or files, goes to nothing. `ResizablePanelHead` holds the name of the panel and the button that folds it, `storageKey` remembers the sizes.

Not for: the pages of an app beside the content (`sidebar`, which has it); columns that fit the window by themselves (`page`).

```sh
npx shadcn@latest add fang2hou/mochi/resizable
```

Files: `resizable.tsx`, `resizable.css`. Comes with: `panel-group`, `panel-line`, `panel-sizes`, `part`, `ui-text`.

## Components

- `ResizablePanelGroup`: `orientation?: PanelsOrientation`, `storageKey?: string`; plus the props of `<div>`
  - `orientation`: Side by side, or one above the other.
  - `storageKey`: Remembers the sizes in this browser under this name.
- `ResizablePanel`: `defaultSize?: PanelSize`, `minSize?: PanelSize`, `maxSize?: PanelSize`, `collapsible?: boolean`, `collapsedSize?: number`, `collapsed?: boolean`, `onCollapsedChange?: (collapsed: boolean) => void`, `size?: PanelSize`, `onSizeChange?: (size: number) => void`, `onSizeCommitted?: (size: number) => void`; plus the props of `<div>`
  - `defaultSize`: In pixels, or as a share of the group such as "30%". Without one the panel takes what the others leave.
  - `collapsible`: Drawn well below its least size it folds: to nothing, or to its `collapsedSize`.
  - `collapsedSize`: In pixels, what is left of it once folded, such as a rail of icons. A `List` in it takes that form by itself; for your own CSS the box says `data-collapsed`, and `--panel-short` is how much less there is seen than laid out.
  - `collapsed`: Folded or not, from outside. Opened again it has the size it had.
  - `onCollapsedChange`: Once when it folds and once when it opens, also while the line is still held.
  - `size`: The size from outside; one that is not above `collapsedSize` is a folded panel.
  - `onSizeChange`: In pixels, with every step while the line is drawn; `collapsedSize` when the panel is folded.
  - `onSizeCommitted`: The same once, when the hand has let go or a key was pressed.
- `ResizablePanelHead`: `action?: ReactNode`; plus the props of `<div>`
  - `action`: What stands at the end, such as the button that folds the panel.
- `ResizableHandle`: `label?: string`, `ruled?: boolean`, `disabled?: boolean`, `onHeldChange?: (held: boolean) => void`; plus the props of `<div>`
  - `label`: Its name for a screen reader.
  - `ruled`: Off where the grounds of the panels part them already.

## Types

- `PanelsOrientation`: `"horizontal" | "vertical"`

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

// A rail of icons. The padding stands around the list, never as a margin on it.
<ResizablePanel
  collapsible
  collapsedSize={56}
  minSize={176}
  collapsed={folded}
  onCollapsedChange={setFolded}
>
  <nav style={{ padding: "var(--space-4)" }}>
    <List size="compact" following>
      <ListItem>
        <Tooltip label="受信箱" side="inline-end" disabled={!folded}>
          <ListRow selected>
            <Icon icon={Inbox} />
            <ListText title="受信箱" count={12} />
          </ListRow>
        </Tooltip>
      </ListItem>
    </List>
  </nav>
</ResizablePanel>
```
