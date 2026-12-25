# portal-host

Overlays in another window or frame, such as Picture-in-Picture.

Not for: an ordinary page; nothing is needed there.

```sh
bunx shadcn@latest add fang2hou/mochi-skill/portal-host
```

Files: `portal-host.tsx`. Comes with: `press`.

## Components

- `PortalHost`: `container: PortalContainer | null | undefined`, `children: ReactNode`
- `TriggerHost`: `children: ReactNode`

Also exports: `foreignBody( element: Element | null | undefined, ): HTMLElement | undefined`, `useTriggerRef<Target extends Element>( ref: Ref<Target> | undefined, ): RefCallback<Target>`, `usePopupSide( anchor?: Anchor | (() => Anchor), ): readonly [side: string | undefined, hold: RefCallback<HTMLElement>]`, `usePopupFocus<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): readonly [hold: RefCallback<Target>, popup: RefObject<Target | null>]`, `usePortalContainer( explicit?: PortalContainer | null, ): PortalContainer | undefined`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { PortalHost } from "./portal-host";

<PortalHost container={body}>
  <Scene />
</PortalHost>;
```
