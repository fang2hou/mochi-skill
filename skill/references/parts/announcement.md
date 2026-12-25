# announcement

One sentence said politely by a screen reader when something changes that has no text of its own on the page.

Not for: an error (`error-bar`), news (`toast`); both are announced already.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/announcement
```

Files: `announcement.tsx`.

Also exports: `useAnnouncement(): { readonly region: ReactNode; readonly announce: (text: string) => void; }`.
