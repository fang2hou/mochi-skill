import { Check, ChevronDown, type LucideIcon } from "lucide-react";
import type { Placement } from "@floating-ui/dom";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { Badge } from "./badge.tsx";
import { FloatingPanel } from "./floating-panel.tsx";
import { Icon } from "./icon.tsx";

interface SelectMenuProps<Value extends string> {
  readonly label: string;
  readonly value: Value;
  readonly options: readonly {
    readonly value: Value;
    readonly label: string;
    readonly icon?: LucideIcon;
    readonly tag?: string;
    // One value for each of `columns`.
    readonly cells?: readonly string[];
  }[];
  // With these the menu is a table: what the figures are per, then the name of each figure.
  readonly columns?: {
    readonly unit: string;
    readonly names: readonly string[];
  };
  readonly placement?: Placement;
  readonly gap?: number;
  readonly menuClassName?: string;
  readonly onChange: (value: Value) => void;
  readonly className?: string;
  readonly placeholder?: string;
}

export function SelectMenu<Value extends string>({
  label,
  value,
  options,
  onChange,
  className,
  placeholder,
  columns,
  placement,
  gap,
  menuClassName,
}: SelectMenuProps<Value>) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = options.find((option) => option.value === value);

  const show = () => {
    if (options.length === 0) return;
    setActive(
      Math.max(
        0,
        options.findIndex((option) => option.value === value),
      ),
    );
    setOpen(true);
  };

  const choose = (next: Value) => {
    onChange(next);
    setOpen(false);
    trigger.current?.focus();
  };

  const keyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        show();
      }
      return;
    }
    if (event.key === "ArrowDown")
      setActive((index) => (index + 1) % options.length);
    else if (event.key === "ArrowUp")
      setActive((index) => (index - 1 + options.length) % options.length);
    else if (event.key === "Enter" || event.key === " ") {
      const option = options[active];
      if (option !== undefined) choose(option.value);
    } else if (event.key === "Tab") setOpen(false);
    else return;
    event.preventDefault();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={["select-trigger hover-fade surface", className]
          .filter(Boolean)
          .join(" ")}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={keyDown}
      >
        {current === undefined ? (
          <span className="select-trigger__value select-trigger__placeholder">
            {placeholder}
          </span>
        ) : (
          <span className="select-trigger__value">{current.label}</span>
        )}
        <Icon icon={ChevronDown} />
      </button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        id={listId}
        role="listbox"
        label={label}
        placement={placement}
        gap={gap}
        className={["select-menu", menuClassName].filter(Boolean).join(" ")}
      >
        {columns !== undefined && (
          <div className="select-menu__head" aria-hidden>
            <span className="select-menu__label">{columns.unit}</span>
            {columns.names.map((name) => (
              <strong key={name} className="select-menu__cell">
                {name}
              </strong>
            ))}
          </div>
        )}
        {options.map((option, index) => (
          <button
            key={option.value}
            id={`${listId}-${index}`}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={option.value === value}
            className="select-menu__item hover-fade"
            data-active={index === active || undefined}
            onPointerEnter={() => setActive(index)}
            onClick={() => choose(option.value)}
          >
            {option.icon !== undefined && <Icon icon={option.icon} />}
            <span className="select-menu__label">
              {option.label}
              {option.tag !== undefined && (
                <Badge tone="neutral">{option.tag}</Badge>
              )}
            </span>
            {option.cells?.map((cell, column) => (
              <span
                key={columns?.names[column] ?? column}
                className="select-menu__cell tabular"
              >
                {cell}
              </span>
            ))}
            {option.value === value && <Icon icon={Check} />}
          </button>
        ))}
      </FloatingPanel>
    </>
  );
}
