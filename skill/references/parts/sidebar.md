# sidebar

The pages of an app or a site beside the content, in groups, with search; `SidebarProvider` around the page, `SidebarTrigger` in its header. With `collapsible` the button and Cmd or Ctrl with B hide it, and while it is hidden it comes in over the page when the pointer goes to its edge. With `resizable` its width is drawn at the edge. `storageKey` remembers both, and in a narrow window it is a drawer by itself. `SidebarPage` is the page beside it: a long one is laid out once while the sidebar goes or comes, and not in every frame.

Not for: views of one page (`tabs`), records that open (`list`), commands (`menu`).

```sh
npx shadcn@latest add fang2hou/mochi/sidebar
```

Files: `sidebar.tsx`, `sidebar.css`. Comes with: `button`, `drawer`, `following-plate`, `glide`, `icon`, `kbd`, `line-hand`, `option-list`, `panel-line`, `panel-sizes`, `part`, `portal-host`, `press`, `remembered`, `scroll-area`, `search-field`, `sidebar-page`, `sidebar-peek`, `tooltip`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SidebarProvider`: `breakpoint?: number`, `collapsible?: boolean`, `resizable?: boolean`, `defaultWidth?: number`, `minWidth?: number`, `maxWidth?: number`, `defaultHidden?: boolean`, `hidden?: boolean`, `onHiddenChange?: (hidden: boolean) => void`, `storageKey?: string`, `shortcut?: string | false`, `children: ReactNode`
  - `breakpoint`: In windows narrower than this, in pixels, the sidebar is a drawer; 0 keeps it beside the page at every width.
  - `collapsible`: Its button and a key hide it, and it comes in at the edge. Without this the button is there in narrow windows alone.
  - `resizable`: Its width is drawn at the edge.
  - `defaultWidth`: A sidebar that is neither hidden nor drawn takes its width from `--sidebar-width` in the sheet.
  - `storageKey`: Remembers in this browser, under this name, how wide it is and whether it is hidden.
  - `shortcut`: Hides and shows it together with Cmd or Ctrl. One sidebar inside the page of another leaves the key to that one.
- `SidebarTrigger`: `size?: ButtonSize`, `tone?: IconButtonTone`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI `Button`
- `Sidebar`: `label?: string`; plus the props of `<nav>`
  - `label`: Its name, which is also the title of the drawer.
- `SidebarPage`: plus the props of `<main>`
- `SidebarHeader`: plus the props of `<div>`
- `SidebarSearch`: `ref?: Ref<HTMLDivElement>`, `children?: ReactNode`, `focusKey?: string`, `label?: string`, `clearLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `size?: FieldSize`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI `Input`
  - `children`: Another control in the place of the search field.
  - `focusKey`: A key such as "/" that leads into the field from anywhere on the page, and brings a hidden sidebar in for it.
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.
- `SidebarFooter`: plus the props of `<div>`
- `SidebarContent`: plus the props of `<div>`
- `SidebarGroup`: `heading?: ReactNode`; plus the props of `<section>`
- `SidebarNone`: plus the props of `<p>`
- `SidebarItem`: `current?: boolean`, `icon?: LucideIcon`, `trailing?: ReactNode`; plus the props of `<a>` and `render`
  - `trailing`: A short text or a count at the end of the row, there whole or not at all: the name comes first. A badge or a spinner says a state and stays; there the name gives way.

Also exports: `useSidebar(): SidebarState`.

## Sample

```tsx
<SidebarProvider collapsible resizable storageKey="app-sidebar">
  <header>
    <SidebarTrigger />
  </header>
  <Sidebar label="ノートの場所">
    <SidebarSearch focusKey="/" value={word} onValueChange={setWord} />
    <SidebarContent>
      <SidebarGroup heading="自分用">
        <SidebarItem href="/inbox" icon={Inbox} trailing={12} current>
          受信箱
        </SidebarItem>
        <SidebarItem href="/drafts" icon={NotebookPen}>
          下書き
        </SidebarItem>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>
```
