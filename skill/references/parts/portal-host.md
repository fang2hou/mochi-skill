# portal-host

Overlays in another window or frame, such as Picture-in-Picture.

Not for: an ordinary page; nothing is needed there.

```sh
npx shadcn@latest add fang2hou/mochi/portal-host
```

Files: `portal-host.tsx`. Comes with: `press`.

## Components

- `PortalHost`: `container: PortalContainer | null | undefined`, `children: ReactNode`
- `NothingOpens`: `children: ReactNode`
- `TriggerHost`: `children: ReactNode`

Also exports: `foreignBody( element: Element | null | undefined, ): HTMLElement | undefined`, `useKeptClosed(): { readonly open?: false }`, `useTriggerRef<Target extends Element>( ref: Ref<Target> | undefined, ): RefCallback<Target>`, `usePopupSide( anchor?: Anchor | (() => Anchor), ): readonly [classes: string | undefined, hold: RefCallback<HTMLElement>]`, `usePopupFocus<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): readonly [hold: RefCallback<Target>, popup: RefObject<Target | null>]`, `usePortalContainer( explicit?: PortalContainer | null, ): PortalContainer | null | undefined`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { PortalHost } from "./portal-host";

<PortalHost container={body}>
  <Overlays />
</PortalHost>;
```
