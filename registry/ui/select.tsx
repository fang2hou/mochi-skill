"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { fieldTriggerClass, type FieldSize } from "./field-box";
import { Icon } from "./icon";
import {
  type OptionAlign,
  optionClass,
  OptionColumns,
  type OptionColumnsProps,
  type OptionFaceProps,
  optionPopupClass,
  OptionRow,
  OptionScroll,
  type OptionSide,
  plainText,
} from "./option-list";
import { classes } from "./part";
import {
  type PortalContainer,
  TriggerHost,
  usePopupSide,
  usePortalContainer,
  useTriggerRef,
} from "./portal-host";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

export type SelectProps<
  Value,
  Multiple extends boolean | undefined = false,
> = BaseSelect.Root.Props<Value, Multiple>;

export function Select<Value, Multiple extends boolean | undefined = false>({
  modal = false,
  ...rest
}: SelectProps<Value, Multiple>) {
  return (
    <TriggerHost>
      <BaseSelect.Root modal={modal} {...rest} />
    </TriggerHost>
  );
}

export interface SelectTriggerProps extends Styled<
  ComponentProps<typeof BaseSelect.Trigger>
> {
  readonly size?: FieldSize;
  readonly leading?: ReactNode;
}

export function SelectTrigger({
  size = "regular",
  leading,
  className,
  children,
  ref,
  ...rest
}: SelectTriggerProps) {
  return (
    <BaseSelect.Trigger
      ref={useTriggerRef(ref)}
      className={fieldTriggerClass(size, className)}
      {...rest}
    >
      {leading}
      {children}
      <BaseSelect.Icon className="ui-field-trigger__icon">
        <Icon icon={ChevronDown} />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export type SelectValueProps = Styled<ComponentProps<typeof BaseSelect.Value>>;

export function SelectValue({ className, ...rest }: SelectValueProps) {
  return (
    <BaseSelect.Value
      className={classes("ui-field-trigger__value", className)}
      {...rest}
    />
  );
}

export interface SelectContentProps extends Styled<
  ComponentProps<typeof BaseSelect.Popup>
> {
  readonly side?: OptionSide;
  readonly align?: OptionAlign;
  readonly sideOffset?: number;
  // The menu becomes a table: each item brings one of its `cells` for every name.
  readonly columns?: OptionColumnsProps;
  readonly container?: PortalContainer;
}

export function SelectContent({
  side = "bottom",
  align = "start",
  sideOffset = 6,
  columns,
  container,
  className,
  children,
  "aria-label": label,
  ...rest
}: SelectContentProps) {
  const [drawnOn, hold] = usePopupSide();
  return (
    <BaseSelect.Portal container={usePortalContainer(container)}>
      <BaseSelect.Positioner
        ref={hold}
        className={classes("ui-option-positioner", drawnOn)}
        positionMethod="fixed"
        alignItemWithTrigger={false}
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
      >
        <BaseSelect.Popup className={optionPopupClass(className)} {...rest}>
          <OptionScroll
            head={
              columns === undefined ? undefined : <OptionColumns {...columns} />
            }
          >
            <BaseSelect.List className="ui-option-list" aria-label={label}>
              {children}
            </BaseSelect.List>
          </OptionScroll>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export interface SelectItemProps
  extends Styled<ComponentProps<typeof BaseSelect.Item>>, OptionFaceProps {}

export function SelectItem({
  icon,
  tag,
  description,
  cells,
  className,
  children,
  ...rest
}: SelectItemProps) {
  return (
    <BaseSelect.Item className={optionClass(className)} {...rest}>
      <OptionRow
        icon={icon}
        tag={tag}
        description={description}
        cells={cells}
        text={plainText(children)}
        label={<BaseSelect.ItemText>{children}</BaseSelect.ItemText>}
      />
    </BaseSelect.Item>
  );
}

export type SelectGroupProps = Styled<ComponentProps<typeof BaseSelect.Group>>;

export function SelectGroup({ className, ...rest }: SelectGroupProps) {
  return (
    <BaseSelect.Group
      className={classes("ui-option-group", className)}
      {...rest}
    />
  );
}

export type SelectGroupLabelProps = Styled<
  ComponentProps<typeof BaseSelect.GroupLabel>
>;

export function SelectGroupLabel({
  className,
  ...rest
}: SelectGroupLabelProps) {
  return (
    <BaseSelect.GroupLabel
      className={classes("ui-option-group__label", className)}
      {...rest}
    />
  );
}

export function SelectSeparator({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseSelect.Separator>>) {
  return (
    <BaseSelect.Separator
      className={classes("ui-option-separator", className)}
      {...rest}
    />
  );
}
