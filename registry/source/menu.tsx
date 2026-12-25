import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import { type ReactElement, type ReactNode, useRef, useState } from "react";
import { viewportMargin } from "./floating-placement.ts";
import { Icon } from "./icon.tsx";

interface MenuProps {
  readonly label: string;
  // The button that opens the menu; it gets the ARIA attributes and the keys.
  readonly trigger: ReactElement;
  readonly className: string;
  readonly children: ReactNode;
  readonly open?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

export function Menu({
  label,
  trigger,
  className,
  children,
  open,
  onOpenChange,
}: MenuProps) {
  const button = useRef<HTMLButtonElement>(null);
  const [host, setHost] = useState<HTMLElement>();
  // After a click the button gets no focus back, so a list row does not stay marked.
  const [byPointer, setByPointer] = useState(false);
  return (
    <BaseMenu.Root
      modal={false}
      open={open}
      onOpenChange={(next, { reason, event }) => {
        setByPointer(
          reason === "outside-press" ||
            (event instanceof MouseEvent && event.detail > 0),
        );
        // Inside a modal dialog everything outside it is inert, and the compact window is a document of its own.
        if (next)
          setHost(
            button.current?.closest<HTMLElement>("dialog[open]") ??
              button.current?.ownerDocument.body,
          );
        onOpenChange?.(next);
      }}
    >
      <BaseMenu.Trigger ref={button} render={trigger} />
      <BaseMenu.Portal container={host}>
        <BaseMenu.Positioner
          className="menu-positioner"
          positionMethod="fixed"
          align="end"
          sideOffset={6}
          collisionPadding={viewportMargin}
        >
          <BaseMenu.Popup
            aria-label={label}
            finalFocus={byPointer ? false : undefined}
            className={`item-menu pop-motion ${className}`}
          >
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

interface MenuItemProps {
  readonly label: string;
  readonly icon: ReactNode;
  readonly danger?: boolean;
  readonly disabled?: boolean;
  readonly onSelect: () => void;
}

export function MenuItem({
  label,
  icon,
  danger = false,
  disabled = false,
  onSelect,
}: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={
        danger
          ? "item-menu__item item-menu__item--danger hover-fade"
          : "item-menu__item hover-fade"
      }
      disabled={disabled}
      onClick={onSelect}
    >
      {icon}
      {label}
    </BaseMenu.Item>
  );
}

interface MenuChoicesProps<Value extends string> {
  readonly label: string;
  readonly value: Value;
  readonly options: readonly {
    readonly value: Value;
    readonly label: string;
  }[];
  readonly onChange: (value: Value) => void;
  readonly separated?: boolean;
}

export function MenuChoices<Value extends string>({
  label,
  value,
  options,
  onChange,
  separated = false,
}: MenuChoicesProps<Value>) {
  return (
    <BaseMenu.RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next: Value) => onChange(next)}
    >
      {separated && <MenuSeparator />}
      <span className="item-menu__heading">{label}</span>
      {options.map((option) => (
        <BaseMenu.RadioItem
          key={option.value}
          value={option.value}
          closeOnClick
          className={
            option.value === value
              ? "item-menu__item item-menu__item--chosen hover-fade"
              : "item-menu__item hover-fade"
          }
        >
          {option.label}
          {option.value === value && (
            <span className="push-end item-menu__check">
              <Icon icon={Check} size={16} />
            </span>
          )}
        </BaseMenu.RadioItem>
      ))}
    </BaseMenu.RadioGroup>
  );
}

export function MenuSeparator() {
  return <BaseMenu.Separator className="item-menu__separator" />;
}
