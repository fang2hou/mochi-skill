import type { Placement, VirtualElement } from "@floating-ui/dom";
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { placeFloating } from "./floating-placement.ts";
import { presenceProps, usePresence } from "./presence.ts";

interface FloatingPanelProps {
  readonly open: boolean;
  readonly anchor: RefObject<HTMLElement | VirtualElement | null>;
  readonly onClose: () => void;
  readonly className: string;
  readonly children: ReactNode;
  readonly id?: string;
  readonly role?: string;
  readonly label?: string;
  readonly placement?: Placement;
  readonly gap?: number;
  readonly holdsDraft?: boolean;
  // For a panel opened from a menu, whose focus would otherwise go back to the button.
  readonly takesFocus?: boolean;
}

export function FloatingPanel({ open, ...props }: FloatingPanelProps) {
  const presence = usePresence(open);
  if (!presence.mounted) return null;
  return <PlacedPanel {...props} closing={presence.closing} />;
}

function PlacedPanel({
  anchor,
  onClose,
  className,
  children,
  id,
  role,
  label,
  placement = "bottom-start",
  gap = 6,
  holdsDraft = false,
  takesFocus = false,
  closing,
}: Omit<FloatingPanelProps, "open"> & { readonly closing: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const closed = useRef(closing);
  closed.current = closing;

  useEffect(() => {
    const reference = anchor.current;
    const floating = panel.current;
    if (reference === null || floating === null) return undefined;
    const stopUpdating = placeFloating(reference, floating, { placement, gap });
    const closeOutside = (event: PointerEvent) => {
      const target = event.target;
      if (closed.current || holdsDraft) return;
      if (
        target instanceof Node &&
        (contains(reference, target) || floating.contains(target))
      )
        return;
      close.current();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing || closed.current) return;
      event.preventDefault();
      close.current();
      if (reference instanceof HTMLElement) reference.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      stopUpdating();
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [anchor, placement, gap, holdsDraft]);

  useEffect(() => {
    const reference = anchor.current;
    const floating = panel.current;
    if (!holdsDraft || !closing || floating === null) return;
    if (
      reference instanceof HTMLElement &&
      floating.contains(document.activeElement)
    )
      reference.focus();
  }, [anchor, holdsDraft, closing]);

  useEffect(() => {
    if (takesFocus) panel.current?.focus({ preventScroll: true });
  }, [takesFocus]);

  return createPortal(
    <div
      ref={panel}
      tabIndex={takesFocus ? -1 : undefined}
      id={id}
      role={role}
      aria-label={label}
      className={`floating-panel pop-motion surface ${className}`}
      {...presenceProps(closing)}
    >
      {children}
    </div>,
    // Inside a modal dialog everything outside it is inert, so the panel joins the dialog.
    hostOf(anchor.current)?.closest("dialog[open]") ?? document.body,
  );
}

function hostOf(
  reference: HTMLElement | VirtualElement | null,
): Element | null | undefined {
  return reference instanceof Element ? reference : reference?.contextElement;
}

function contains(
  reference: HTMLElement | VirtualElement,
  target: Node,
): boolean {
  return reference instanceof Element && reference.contains(target);
}
