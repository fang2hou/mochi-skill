"use client";

import {
  createContext,
  type ReactNode,
  type Ref,
  type RefCallback,
  type RefObject,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

export type PortalContainer = HTMLElement | ShadowRoot;

interface Host {
  readonly container: PortalContainer | undefined;
  readonly track: (element: Element | null) => void;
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
  return <HostContext value={host}>{children}</HostContext>;
}

// Around one overlay: its portal follows the document its trigger is in.
export function TriggerHost({ children }: { readonly children: ReactNode }) {
  const inherited = use(HostContext).container;
  const [found, setFound] = useState<HTMLElement>();
  const track = useCallback((element: Element | null) => {
    if (element !== null) setFound(foreignBody(element));
  }, []);
  const host = useMemo(
    () => ({ container: found ?? inherited, track }),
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

// Undefined leaves the choice to Base UI: the portal of the overlay around it, or the body.
export function usePortalContainer(
  explicit?: PortalContainer | null,
): PortalContainer | undefined {
  const { container } = use(HostContext);
  return explicit ?? container;
}
