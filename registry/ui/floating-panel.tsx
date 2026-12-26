"use client";

import type { Placement, VirtualElement } from "@floating-ui/dom";
import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
} from "react";
import { classes } from "./part";
import { Popover, PopoverContent } from "./popover";
import { foreignBody, type PortalContainer } from "./portal-host";

type Reference = HTMLElement | VirtualElement | null;

export interface FloatingPanelProps {
  readonly open: boolean;
  // An element, or a virtual one for a place in a text.
  readonly anchor: RefObject<Reference>;
  readonly onClose: () => void;
  readonly children: ReactNode;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly id?: string;
  readonly role?: string;
  readonly label?: string;
  readonly placement?: Placement;
  readonly gap?: number;
  // A press outside does not close it, so what was typed is not lost.
  readonly holdsDraft?: boolean;
  // For a panel opened from a menu, whose focus would otherwise go back to the button.
  readonly takesFocus?: boolean;
  // For a panel whose height changes while it is open: it stays on the side it opened on.
  readonly holdSide?: boolean;
  readonly container?: PortalContainer;
}

const isElement = (reference: Reference): reference is HTMLElement =>
  reference !== null && "nodeType" in reference;

function elementOf(reference: Reference): Element | undefined {
  if (reference === null) return undefined;
  return isElement(reference)
    ? reference
    : (reference.contextElement ?? undefined);
}

// Inside a native modal dialog everything outside it is inert, so the panel joins the dialog.
function hostOf(reference: Reference): PortalContainer | undefined {
  const element = elementOf(reference);
  return element?.closest<HTMLElement>("dialog[open]") ?? foreignBody(element);
}

function pressedOn(reference: Reference, target: EventTarget | null): boolean {
  return (
    isElement(reference) &&
    target !== null &&
    "nodeType" in target &&
    reference.contains(target as Node)
  );
}

// A popover without a trigger of its own: the app says when it is open and where.
export function FloatingPanel({
  open,
  anchor,
  onClose,
  children,
  className,
  style,
  id,
  role,
  label,
  placement = "bottom-start",
  gap = 6,
  holdsDraft = false,
  takesFocus = false,
  holdSide = false,
  container,
}: FloatingPanelProps) {
  const popup = useRef<HTMLDivElement>(null);
  const pressedOutside = useRef(false);
  useEffect(() => {
    if (open) pressedOutside.current = false;
  }, [open]);
  const [side = "bottom", align = "center"] = placement.split("-") as [
    "top" | "bottom" | "left" | "right",
    ("start" | "end")?,
  ];
  return (
    <Popover
      open={open}
      onOpenChange={(next, details) => {
        if (next) return;
        const outside = details.reason === "outside-press";
        if (
          details.reason === "focus-out" ||
          (outside &&
            (holdsDraft || pressedOn(anchor.current, details.event.target)))
        ) {
          details.cancel();
          return;
        }
        pressedOutside.current = outside;
        onClose();
      }}
    >
      <PopoverContent
        ref={popup}
        id={id}
        role={role ?? "dialog"}
        aria-label={label}
        className={classes("ui-floating-panel", className)}
        style={style}
        container={container ?? hostOf(anchor.current)}
        anchor={() => anchor.current}
        side={side}
        align={align}
        sideOffset={gap}
        holdSide={holdSide}
        initialFocus={takesFocus ? popup : false}
        finalFocus={() => {
          if (pressedOutside.current) return false;
          const reference = anchor.current;
          return isElement(reference) ? reference : true;
        }}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
