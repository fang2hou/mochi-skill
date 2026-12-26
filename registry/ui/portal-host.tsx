"use client";

import {
  createContext,
  type ReactNode,
  type Ref,
  type RefCallback,
  type RefObject,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { watchPresses } from "./press";

export type PortalContainer = HTMLElement | ShadowRoot;

interface Host {
  // Null where nothing opens.
  readonly container: PortalContainer | null | undefined;
  readonly track: (element: Element | null) => void;
  readonly trigger?: RefObject<Element | null>;
}

const ignore = () => undefined;

const HostContext = createContext<Host>({
  container: undefined,
  track: ignore,
});

// The body of the element's document when that is another one than ours, such as a Document Picture-in-Picture window.
export function foreignBody(
  element: Element | null | undefined,
): HTMLElement | undefined {
  const owner = element?.ownerDocument;
  return owner === undefined || owner === document ? undefined : owner.body;
}

interface PortalHostProps {
  readonly container: PortalContainer | null | undefined;
  readonly children: ReactNode;
}

// Around a tree that renders into another window: every overlay inside opens there.
export function PortalHost({ container, children }: PortalHostProps) {
  const host = useMemo(
    () => ({ container: container ?? undefined, track: ignore }),
    [container],
  );
  useEffect(() => {
    const page = container?.ownerDocument;
    if (page !== undefined && page !== document) watchPresses(page);
  }, [container]);
  return <HostContext value={host}>{children}</HostContext>;
}

const closedHost: Host = { container: null, track: ignore };

// Around a tree that only shows how something looks, such as a small picture of a page: no overlay inside opens,
// whatever its `open` says, so nothing leaves the picture, takes the focus or holds the scrolling.
export function NothingOpens({ children }: { readonly children: ReactNode }) {
  return <HostContext value={closedHost}>{children}</HostContext>;
}

// For the root of what covers the page: it holds the scrolling as soon as it is open, even without a popup.
export function useKeptClosed(): { readonly open?: false } {
  return use(HostContext).container === null ? { open: false } : {};
}

// Around one overlay: its portal follows the document its trigger is in.
export function TriggerHost({ children }: { readonly children: ReactNode }) {
  const inherited = use(HostContext).container;
  const [found, setFound] = useState<HTMLElement>();
  const trigger = useRef<Element | null>(null);
  const track = useCallback((element: Element | null) => {
    trigger.current = element;
    if (element !== null) setFound(foreignBody(element));
  }, []);
  const host = useMemo(
    () => ({ container: found ?? inherited, track, trigger }),
    [found, inherited, track],
  );
  return <HostContext value={host}>{children}</HostContext>;
}

export function useTriggerRef<Target extends Element>(
  ref: Ref<Target> | undefined,
): RefCallback<Target> {
  const { track } = use(HostContext);
  return useCallback(
    (element: Target | null) => {
      track(element);
      if (typeof ref === "function") return ref(element);
      if (ref) ref.current = element;
      return undefined;
    },
    [ref, track],
  );
}

interface Placed {
  readonly contextElement?: Element | undefined;
}
type Anchor = Element | Placed | RefObject<Element | Placed | null> | null;

function elementOf(
  anchor: Anchor | (() => Anchor) | undefined,
): Element | undefined {
  const found = typeof anchor === "function" ? anchor() : anchor;
  const place = found && "current" in found ? found.current : found;
  if (!place) return undefined;
  return "nodeType" in place ? place : place.contextElement;
}

const themeAround = (element: Element) =>
  [...(element.closest('[class*="ui-theme-"]')?.classList ?? [])].find((name) =>
    name.startsWith("ui-theme-"),
  );

// A popup is drawn on the light or dark side and in the theme of what it hangs on, though its portal lies elsewhere on
// the page. Where both agree it takes no class, so an open popup turns with the page.
export function usePopupSide(
  anchor?: Anchor | (() => Anchor),
): readonly [classes: string | undefined, hold: RefCallback<HTMLElement>] {
  const { trigger } = use(HostContext);
  const [classes, setClasses] = useState<string>();
  const latest = useRef(anchor);
  useLayoutEffect(() => {
    latest.current = anchor;
  });
  const hold = useCallback(
    (popup: HTMLElement | null) => {
      const origin = trigger?.current ?? elementOf(latest.current);
      if (!popup?.parentElement || !origin?.isConnected) return;
      const { colorScheme } = getComputedStyle(origin);
      const around = getComputedStyle(popup.parentElement).colorScheme;
      const side =
        colorScheme !== around && /^(?:light|dark)$/.test(colorScheme)
          ? colorScheme
          : undefined;
      const theme = themeAround(origin);
      const other =
        theme === themeAround(popup.parentElement) ? undefined : theme;
      setClasses([side, other].filter(Boolean).join(" ") || undefined);
    },
    [trigger],
  );
  return [classes, hold];
}

// The first control of a dialog is often the button that closes it, and a browser that marks the focus after a press
// would ring that button and show its tooltip. The popup takes the focus itself, and Tab goes on from there.
export function usePopupFocus<Target extends HTMLElement>(
  ref: Ref<Target> | undefined,
): readonly [hold: RefCallback<Target>, popup: RefObject<Target | null>] {
  const popup = useRef<Target | null>(null);
  const hold = useCallback(
    (element: Target | null) => {
      popup.current = element;
      if (typeof ref === "function") return ref(element);
      if (ref) ref.current = element;
      return undefined;
    },
    [ref],
  );
  return [hold, popup];
}

// Undefined leaves the choice to Base UI: the portal of the overlay around it, or the body. With null it draws nothing.
export function usePortalContainer(
  explicit?: PortalContainer | null,
): PortalContainer | null | undefined {
  const { container } = use(HostContext);
  return container === null ? null : (explicit ?? container);
}
