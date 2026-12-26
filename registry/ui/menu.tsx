"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type Ref,
  use,
  useState,
} from "react";
import { viewportMargin } from "./floating-placement";
import { Icon } from "./icon";
import "./menu.css";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";
import { popMotion } from "./presence";
import { classes } from "./part";
import { pressClass } from "./press";

type Styled<Props> = Readonly<Omit<Props, "className">> & {
  readonly className?: string;
};

const OpenedByPointer = createContext(false);

export type MenuProps = Readonly<
  Omit<ComponentProps<typeof BaseMenu.Root>, "children">
> & { readonly children?: ReactNode };

export function Menu({
  modal = false,
  onOpenChange,
  children,
  ...rest
}: MenuProps) {
  // After a click the trigger gets no focus back, so a list row does not stay marked.
  const [byPointer, setByPointer] = useState(false);
  return (
    <BaseMenu.Root
      modal={modal}
      onOpenChange={(open, details) => {
        const { event, reason } = details;
        setByPointer(
          reason === "outside-press" ||
            ("detail" in event && Number(event.detail) > 0),
        );
        onOpenChange?.(open, details);
      }}
      {...rest}
    >
      <TriggerHost>
        <OpenedByPointer value={byPointer}>{children}</OpenedByPointer>
      </TriggerHost>
    </BaseMenu.Root>
  );
}

export type MenuTriggerProps = Readonly<
  ComponentProps<typeof BaseMenu.Trigger>
>;

export function MenuTrigger({ ref, ...rest }: MenuTriggerProps) {
  return <BaseMenu.Trigger ref={useTriggerRef(ref)} {...rest} />;
}

type PositionerProps = ComponentProps<typeof BaseMenu.Positioner>;

type Placement = Pick<
  PositionerProps,
  | "side"
  | "align"
  | "sideOffset"
  | "alignOffset"
  | "anchor"
  | "collisionPadding"
  | "collisionBoundary"
  | "collisionAvoidance"
  | "sticky"
>;

export type MenuContentProps = Styled<ComponentProps<typeof BaseMenu.Popup>> &
  Readonly<Placement> & {
    // The accessible name, for a trigger that shows only an icon.
    readonly label?: string;
    readonly container?: PortalContainer;
    readonly positionerClassName?: string;
  };

export function MenuContent({
  align = "end",
  sideOffset = 6,
  finalFocus,
  ...rest
}: MenuContentProps) {
  const byPointer = use(OpenedByPointer);
  return (
    <MenuPanel
      align={align}
      sideOffset={sideOffset}
      finalFocus={finalFocus ?? (byPointer ? false : undefined)}
      {...rest}
    />
  );
}

function MenuPanel({
  label,
  container,
  className,
  positionerClassName,
  side,
  align,
  sideOffset,
  alignOffset,
  anchor,
  collisionPadding = viewportMargin,
  collisionBoundary,
  collisionAvoidance,
  sticky,
  ...rest
}: MenuContentProps) {
  const [drawnOn, hold] = usePopupSide(anchor);
  return (
    <BaseMenu.Portal container={usePortalContainer(container)}>
      <BaseMenu.Positioner
        ref={hold}
        className={classes("ui-menu__positioner", positionerClassName, drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionBoundary={collisionBoundary}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
      >
        <BaseMenu.Popup
          aria-label={label}
          className={classes(
            "ui-menu ui-chrome ui-holder",
            popMotion,
            className,
          )}
          {...rest}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export type MenuItemTone = "default" | "danger";

const itemClass = (tone: MenuItemTone, className: string | undefined) =>
  classes(
    "ui-menu__item",
    tone === "danger" && "ui-menu__item--danger",
    "ui-hover-fade",
    pressClass,
    className,
  );

export type MenuItemProps = Styled<ComponentProps<typeof BaseMenu.Item>> & {
  readonly tone?: MenuItemTone;
};

export function MenuItem({
  tone = "default",
  className,
  ...rest
}: MenuItemProps) {
  return <BaseMenu.Item className={itemClass(tone, className)} {...rest} />;
}

export type MenuLinkItemProps = Styled<
  ComponentProps<typeof BaseMenu.LinkItem>
>;

export function MenuLinkItem({ className, ...rest }: MenuLinkItemProps) {
  return (
    <BaseMenu.LinkItem className={itemClass("default", className)} {...rest} />
  );
}

export type MenuGroupProps = Styled<ComponentProps<typeof BaseMenu.Group>>;

export function MenuGroup({ className, ...rest }: MenuGroupProps) {
  return (
    <BaseMenu.Group
      className={classes("ui-menu__group", className)}
      {...rest}
    />
  );
}

export type MenuLabelProps = Styled<ComponentProps<typeof BaseMenu.GroupLabel>>;

// Belongs inside a MenuGroup or a MenuRadioGroup, which it names.
export function MenuLabel({ className, ...rest }: MenuLabelProps) {
  return (
    <BaseMenu.GroupLabel
      className={classes("ui-menu__label", className)}
      {...rest}
    />
  );
}

export type MenuSeparatorProps = Styled<
  ComponentProps<typeof BaseMenu.Separator>
>;

export function MenuSeparator({ className, ...rest }: MenuSeparatorProps) {
  return (
    <BaseMenu.Separator
      className={classes("ui-menu__separator", className)}
      {...rest}
    />
  );
}

export type MenuRadioGroupProps<Value = unknown> = Styled<
  BaseMenu.RadioGroup.Props<Value>
> & { readonly ref?: Ref<HTMLDivElement> };

export function MenuRadioGroup<Value = unknown>({
  className,
  ...rest
}: MenuRadioGroupProps<Value>) {
  return (
    <BaseMenu.RadioGroup
      className={classes("ui-menu__group", className)}
      {...rest}
    />
  );
}

function CheckMark() {
  return <Icon icon={Check} size={16} />;
}

export type MenuRadioItemProps = Styled<
  ComponentProps<typeof BaseMenu.RadioItem>
>;

export function MenuRadioItem({
  className,
  children,
  ...rest
}: MenuRadioItemProps) {
  return (
    <BaseMenu.RadioItem
      className={classes(
        "ui-menu__item",
        "ui-menu__item--choice",
        "ui-hover-fade",
        pressClass,
        className,
      )}
      {...rest}
    >
      {children}
      <BaseMenu.RadioItemIndicator keepMounted className="ui-menu__check">
        <CheckMark />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

export type MenuCheckboxItemProps = Styled<
  ComponentProps<typeof BaseMenu.CheckboxItem>
>;

export function MenuCheckboxItem({
  className,
  children,
  ...rest
}: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem
      className={itemClass("default", className)}
      {...rest}
    >
      {children}
      <BaseMenu.CheckboxItemIndicator keepMounted className="ui-menu__check">
        <CheckMark />
      </BaseMenu.CheckboxItemIndicator>
    </BaseMenu.CheckboxItem>
  );
}

export type MenuSubProps = Readonly<
  ComponentProps<typeof BaseMenu.SubmenuRoot>
>;

export function MenuSub(props: MenuSubProps) {
  return <BaseMenu.SubmenuRoot {...props} />;
}

export type MenuSubTriggerProps = Styled<
  ComponentProps<typeof BaseMenu.SubmenuTrigger>
>;

export function MenuSubTrigger({
  className,
  children,
  ...rest
}: MenuSubTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      className={itemClass("default", className)}
      {...rest}
    >
      {children}
      <span className="ui-menu__more">
        <Icon icon={ChevronRight} size={16} />
      </span>
    </BaseMenu.SubmenuTrigger>
  );
}

export type MenuSubContentProps = MenuContentProps;

// Offset so the first row of the submenu continues the row it opens from.
const submenuAlignOffset = -5;

export function MenuSubContent({
  sideOffset = 6,
  alignOffset = submenuAlignOffset,
  ...rest
}: MenuSubContentProps) {
  return (
    <MenuPanel sideOffset={sideOffset} alignOffset={alignOffset} {...rest} />
  );
}

export type MenuShortcutProps = Readonly<ComponentProps<"span">>;

export function MenuShortcut({ className, ...rest }: MenuShortcutProps) {
  return <span className={classes("ui-menu__shortcut", className)} {...rest} />;
}

export interface MenuChoicesProps<Value extends string> {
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
    <>
      {separated && <MenuSeparator />}
      <MenuRadioGroup value={value} onValueChange={(next) => onChange(next)}>
        <MenuLabel>{label}</MenuLabel>
        {options.map((option) => (
          <MenuRadioItem key={option.value} value={option.value} closeOnClick>
            {option.label}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </>
  );
}
