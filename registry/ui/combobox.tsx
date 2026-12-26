"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { ChevronDown, Search, X } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import {
  FieldBox,
  fieldIconSize,
  type FieldSize,
  fieldTriggerClass,
} from "./field-box";
import { Icon } from "./icon";
import {
  type OptionAlign,
  optionClass,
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
import { pressClass } from "./press";
import { useUiText } from "./ui-text";
import "./combobox.css";

type Styled<Props> = Omit<Props, "className"> & { readonly className?: string };

const texts = {
  ja: {
    clear: "選択を解除",
    open: "候補を開く",
    empty: "該当なし",
    remove: "外す",
  },
  zh: {
    clear: "清除选择",
    open: "展开选项",
    empty: "没有匹配项",
    remove: "移除",
  },
  "zh-Hant": {
    clear: "清除選擇",
    open: "展開選項",
    empty: "沒有符合的項目",
    remove: "移除",
  },
  ko: {
    clear: "선택 해제",
    open: "목록 열기",
    empty: "일치하는 항목 없음",
    remove: "제거",
  },
  en: {
    clear: "Clear selection",
    open: "Show options",
    empty: "No matches",
    remove: "Remove",
  },
};

export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item>;

export function Combobox<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>({ autoHighlight = true, ...rest }: ComboboxProps<Value, Multiple, Item>) {
  return (
    <TriggerHost>
      <BaseCombobox.Root autoHighlight={autoHighlight} {...rest} />
    </TriggerHost>
  );
}

export const ComboboxValue = BaseCombobox.Value;
export const ComboboxCollection = BaseCombobox.Collection;
export const useComboboxFilter = BaseCombobox.useFilter;

export interface ComboboxInputProps extends Omit<
  ComponentProps<typeof BaseCombobox.Input>,
  "size" | "className" | "style"
> {
  readonly size?: FieldSize;
  readonly leading?: ReactNode;
  readonly clearable?: boolean;
  readonly clearLabel?: string;
  readonly openLabel?: string;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

export function ComboboxInput({
  size = "regular",
  leading,
  clearable = true,
  clearLabel,
  openLabel,
  className,
  style,
  ref,
  ...rest
}: ComboboxInputProps) {
  const text = useUiText(texts, { clear: clearLabel, open: openLabel });
  return (
    <BaseCombobox.InputGroup
      className={classes("ui-combobox", className)}
      style={style}
      render={
        <FieldBox
          size={size}
          leading={leading}
          trailing={
            <>
              {clearable && (
                <BaseCombobox.Clear
                  keepMounted
                  className={`ui-combobox__button ui-combobox__clear ui-field-box__plate ui-hover-fade ${pressClass}`}
                  aria-label={text.clear}
                >
                  <Icon icon={X} size={fieldIconSize[size]} />
                </BaseCombobox.Clear>
              )}
              <BaseCombobox.Trigger
                className={`ui-combobox__button ui-field-box__plate ui-hover-fade ${pressClass}`}
                aria-label={text.open}
              >
                <Icon icon={ChevronDown} size={fieldIconSize[size]} />
              </BaseCombobox.Trigger>
            </>
          }
        />
      }
    >
      <BaseCombobox.Input
        ref={useTriggerRef(ref)}
        className="ui-field-box__control"
        {...rest}
      />
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxChipsProps<Value> extends Omit<
  ComponentProps<typeof BaseCombobox.Input>,
  "size" | "className" | "style" | "children"
> {
  // Draws one `ComboboxChip` for each chosen value.
  readonly children: (values: readonly Value[]) => ReactNode;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

export function ComboboxChips<Value>({
  children,
  placeholder,
  className,
  style,
  ref,
  ...rest
}: ComboboxChipsProps<Value>) {
  const input = useTriggerRef(ref);
  return (
    <BaseCombobox.InputGroup
      className={classes("ui-combobox-chips", className)}
      style={style}
      render={<FieldBox size="large" />}
    >
      <BaseCombobox.Chips className="ui-combobox-chips__row">
        <BaseCombobox.Value>
          {(values: readonly Value[]) => (
            <>
              {children(values)}
              <BaseCombobox.Input
                ref={input}
                className="ui-field-box__control ui-combobox-chips__input"
                placeholder={values.length === 0 ? placeholder : undefined}
                {...rest}
              />
            </>
          )}
        </BaseCombobox.Value>
      </BaseCombobox.Chips>
    </BaseCombobox.InputGroup>
  );
}

export interface ComboboxChipProps extends Styled<
  ComponentProps<typeof BaseCombobox.Chip>
> {
  readonly removeLabel?: string;
}

export function ComboboxChip({
  removeLabel,
  className,
  children,
  ...rest
}: ComboboxChipProps) {
  const text = useUiText(texts, { remove: removeLabel });
  return (
    <BaseCombobox.Chip
      className={classes("ui-combobox-chip ui-holder ui-chrome", className)}
      {...rest}
    >
      <span className="ui-combobox-chip__text">{children}</span>
      <BaseCombobox.ChipRemove
        className={`ui-combobox-chip__remove ui-hover-fade ${pressClass}`}
        aria-label={text.remove}
      >
        <Icon icon={X} size={12} />
      </BaseCombobox.ChipRemove>
    </BaseCombobox.Chip>
  );
}

export interface ComboboxTriggerProps extends Styled<
  ComponentProps<typeof BaseCombobox.Trigger>
> {
  readonly size?: FieldSize;
  readonly leading?: ReactNode;
}

// The combobox as a select, whose search field is in the panel (`ComboboxContent` with `search`).
export function ComboboxTrigger({
  size = "regular",
  leading,
  className,
  children,
  ref,
  ...rest
}: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger
      ref={useTriggerRef(ref)}
      className={fieldTriggerClass(size, className)}
      {...rest}
    >
      {leading}
      <span className="ui-field-trigger__value">{children}</span>
      <Icon icon={ChevronDown} className="ui-field-trigger__icon" />
    </BaseCombobox.Trigger>
  );
}

export interface ComboboxContentProps extends Styled<
  Omit<ComponentProps<typeof BaseCombobox.Popup>, "children">
> {
  readonly children: ComponentProps<typeof BaseCombobox.List>["children"];
  readonly side?: OptionSide;
  readonly align?: OptionAlign;
  readonly sideOffset?: number;
  // Puts a search field with this placeholder over the options.
  readonly search?: string;
  // Said when nothing matches.
  readonly empty?: ReactNode;
  // Stays under the options, for a button that creates what was not found.
  readonly foot?: ReactNode;
  readonly container?: PortalContainer;
}

export function ComboboxContent({
  side = "bottom",
  align = "start",
  sideOffset = 6,
  search,
  empty,
  foot,
  container,
  className,
  children,
  ...rest
}: ComboboxContentProps) {
  const text = useUiText(texts);
  const [drawnOn, hold] = usePopupSide();
  return (
    <BaseCombobox.Portal container={usePortalContainer(container)}>
      <BaseCombobox.Positioner
        ref={hold}
        className={classes("ui-option-positioner", drawnOn)}
        positionMethod="fixed"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={12}
      >
        <BaseCombobox.Popup className={optionPopupClass(className)} {...rest}>
          {search !== undefined && (
            <FieldBox
              className="ui-combobox-search"
              leading={<Icon icon={Search} />}
            >
              <BaseCombobox.Input
                className="ui-field-box__control"
                placeholder={search}
                aria-label={search}
              />
            </FieldBox>
          )}
          <BaseCombobox.Empty className="ui-combobox-empty">
            {empty ?? text.empty}
          </BaseCombobox.Empty>
          <OptionScroll>
            <BaseCombobox.List className="ui-option-list">
              {children}
            </BaseCombobox.List>
          </OptionScroll>
          {foot !== undefined && <div className="ui-combobox-foot">{foot}</div>}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export interface ComboboxItemProps
  extends
    Styled<ComponentProps<typeof BaseCombobox.Item>>,
    Omit<OptionFaceProps, "cells"> {}

export function ComboboxItem({
  icon,
  tag,
  description,
  className,
  children,
  ...rest
}: ComboboxItemProps) {
  return (
    <BaseCombobox.Item className={optionClass(className)} {...rest}>
      <OptionRow
        icon={icon}
        tag={tag}
        description={description}
        text={plainText(children)}
        label={children}
      />
    </BaseCombobox.Item>
  );
}

export function ComboboxGroup({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseCombobox.Group>>) {
  return (
    <BaseCombobox.Group
      className={classes("ui-option-group", className)}
      {...rest}
    />
  );
}

export function ComboboxGroupLabel({
  className,
  ...rest
}: Styled<ComponentProps<typeof BaseCombobox.GroupLabel>>) {
  return (
    <BaseCombobox.GroupLabel
      className={classes("ui-option-group__label", className)}
      {...rest}
    />
  );
}
