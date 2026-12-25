import { type ReactNode, useEffect, useRef } from "react";

interface DialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly labelledBy: string;
  readonly className?: string;
  // Escape does not close it either.
  readonly locked?: boolean;
  readonly onOpen?: () => void;
  readonly children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  labelledBy,
  className,
  locked = false,
  onOpen,
  children,
}: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opened = useRef(onOpen);
  opened.current = onOpen;

  useEffect(() => {
    const element = dialog.current;
    if (element === null) return;
    if (open && !element.open) {
      element.showModal();
      opened.current?.();
    }
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={["dialog", "surface", className].filter(Boolean).join(" ")}
      aria-labelledby={labelledBy}
      closedby={locked ? "none" : undefined}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.nativeEvent.isComposing)
          event.preventDefault();
      }}
    >
      {children}
    </dialog>
  );
}
