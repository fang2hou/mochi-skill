# toast

News of something that happened elsewhere or can be undone.

Not for: the success of the button just pressed (`feedback`), an error in a form (`field`), a lasting state (`notice`).

```sh
bunx shadcn@latest add fang2hou/mochi-skill/toast
```

Files: `toast.tsx`, `toast.css`. Comes with: `button`, `confirm-glow`, `icon`, `part`, `portal-host`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `ToastProvider`: `className?: string`, `closeLabel?: string`, `container?: PortalContainer | null`; plus the props of Base UI `Toast.Provider`
- `ToastStack`: `children: ReactNode`, `container?: PortalContainer | null`
- `Toast`: `children: ReactNode`, `title?: ReactNode`, `tone?: ToastTone`, `urgent?: boolean`, `action?: ReactNode`, `onClose?: () => void`
  - `onClose`: Without it the toast has no close button and stays as long as it is rendered.

Also exports: `useToast`, `createToaster`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`
- `ToastTone`: `"neutral" | "success" | "danger"`

## Sample

```tsx
// ToastProvider stands once around the app.
const toast = useToast();

const id = toast.add({
  type: "success",
  title: "議事録を削除しました",
  actionProps: { children: "元に戻す", onClick: () => toast.close(id) },
});
```
