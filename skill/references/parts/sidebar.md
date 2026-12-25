# sidebar

The pages of an app or a site beside the content, in groups, with search; a drawer by itself in a narrow window (`SidebarProvider` around the page, `SidebarTrigger` in its header).

Not for: views of one page (`tabs`), records that open (`list`), commands (`menu`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/sidebar
```

Files: `sidebar.tsx`, `sidebar.css`. Comes with: `button`, `drawer`, `following-plate`, `glide`, `icon`, `option-list`, `part`, `press`, `scroll-area`, `search-field`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SidebarProvider`: `breakpoint?: number`, `children: ReactNode`
  - `breakpoint`: In windows narrower than this, in pixels, the sidebar is a drawer; 0 keeps it beside the page at every width.
- `SidebarTrigger`: `size?: ButtonSize`, `tone?: IconButtonTone`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `label?: string`, `children?: ReactNode`; plus the props of Base UI `Button`
- `Sidebar`: `label?: string`; plus the props of `<nav>`
  - `label`: Its name, which is also the title of the drawer.
- `SidebarHeader`: plus the props of `<div>`
- `SidebarSearch`: `ref?: Ref<HTMLDivElement>`, `children?: ReactNode`, `label?: string`, `clearLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `size?: FieldSize`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI `Input`
  - `children`: Another control in the place of the search field.
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.
- `SidebarFooter`: plus the props of `<div>`
- `SidebarContent`: plus the props of `<div>`
- `SidebarGroup`: `heading?: ReactNode`; plus the props of `<section>`
- `SidebarNone`: plus the props of `<p>`
- `SidebarItem`: `current?: boolean`, `icon?: LucideIcon`, `trailing?: ReactNode`; plus the props of `<a>` and `render`
  - `trailing`: A short text or a count at the end of the row.

Also exports: `useSidebar(): SidebarState`.

## Sample

```tsx
<SidebarProvider>
  <header>
    <SidebarTrigger />
  </header>
  <Sidebar label="ノートの場所">
    <SidebarSearch value={word} onValueChange={setWord} />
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
