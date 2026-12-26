"use client";

import { ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactNode,
  use,
  useMemo,
} from "react";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import "./list.css";

export interface ListLayout {
  // The columns every row and the head share, as `grid-template-columns`. Without them the parts of a row follow each
  // other.
  readonly columns?: string;
  // How many compact icon buttons a row can show. Their slot is kept free in every row, so nothing lies under them.
  readonly actions?: number;
  // Every row ends in an arrow: it opens something.
  readonly arrow?: boolean;
}

const ListContext = createContext<ListLayout>({});

const layoutStyle = ({ columns, actions = 0 }: ListLayout) =>
  ({
    "--list-columns": columns,
    "--list-actions": actions,
  }) as CSSProperties;

const layoutAttributes = ({ columns, arrow }: ListLayout) => ({
  "data-columns": columns === undefined ? undefined : "",
  "data-arrow": arrow ? "" : undefined,
});

export interface ListProps extends ComponentProps<"ul">, ListLayout {
  // Lines between the rows, for long lists of records; otherwise a small gap.
  readonly divided?: boolean;
  readonly size?: "regular" | "compact";
}

export function List({
  columns,
  actions,
  arrow,
  divided = false,
  size = "regular",
  className,
  style,
  ...rest
}: ListProps) {
  const layout = useMemo(
    () => ({ columns, actions, arrow }),
    [columns, actions, arrow],
  );
  return (
    <ListContext value={layout}>
      <ul
        role="list"
        className={classes("ui-list", className)}
        {...layoutAttributes(layout)}
        data-divided={divided || undefined}
        data-size={size}
        style={{ ...layoutStyle(layout), ...style }}
        {...rest}
      />
    </ListContext>
  );
}

export interface ListHeadProps extends ComponentProps<"div">, ListLayout {}

// The names of the columns. Give it to the `header` of the ScrollArea around the list, with the same layout.
export function ListHead({
  columns,
  actions,
  arrow,
  className,
  style,
  children,
  ...rest
}: ListHeadProps) {
  const layout = { columns, actions, arrow };
  return (
    <div
      className={classes("ui-list-head ui-chrome", className)}
      {...layoutAttributes(layout)}
      style={{ ...layoutStyle(layout), ...style }}
      {...rest}
    >
      <div className="ui-list__cells">{children}</div>
    </div>
  );
}

export interface ListItemProps extends ComponentProps<"li"> {
  // The row has been removed and closes; take it out of the list after `listLeaveMs`.
  readonly leaving?: boolean;
}

export const listLeaveMs = 240;

export function ListItem({
  leaving = false,
  className,
  ...rest
}: ListItemProps) {
  return (
    <li
      className={classes("ui-list__item", className)}
      data-leaving={leaving || undefined}
      inert={leaving}
      {...rest}
    />
  );
}

export interface ListRowProps extends PartProps<"button"> {
  readonly selected?: boolean;
  // Its content is on its way.
  readonly busy?: boolean;
}

// The row itself: a button, or with `render` a link, or a plain `<div />` whose controls lie in it.
export function ListRow({
  selected = false,
  busy = false,
  children,
  render = <button type="button" />,
  ...rest
}: ListRowProps) {
  const { arrow = false } = use(ListContext);
  const attributes = {
    "data-selected": selected ? "" : undefined,
    "aria-current": selected || undefined,
    "aria-busy": busy || undefined,
  };
  return usePart("button", `ui-list__row ${pressClass}`, {
    ...attributes,
    ...rest,
    render,
    children: (
      <>
        <span className="ui-list__cells">{children}</span>
        {arrow && (
          <span className="ui-list__arrow">
            <Icon icon={ChevronRight} />
          </span>
        )}
      </>
    ),
  } as PartProps<"button">);
}

// Compact icon buttons beside the row, not in it. They show while the row is pointed at or holds the focus.
export function ListRowActions({
  always = false,
  ...rest
}: PartProps<"div"> & { readonly always?: boolean }) {
  const attributes = { "data-always": always ? "" : undefined };
  return usePart("div", "ui-list__actions", { ...attributes, ...rest });
}

interface ListTextProps extends Omit<ComponentProps<"span">, "title"> {
  readonly title: ReactNode;
  readonly description?: ReactNode;
}

// A title with a line below it; both truncate.
export function ListText({
  title,
  description,
  className,
  ...rest
}: ListTextProps) {
  return (
    <span className={classes("ui-list__text ui-ink-box", className)} {...rest}>
      <span className="ui-list__title">{title}</span>
      {description !== undefined && (
        <span className="ui-list__description">{description}</span>
      )}
    </span>
  );
}

export function ListCell({ className, ...rest }: ComponentProps<"span">) {
  return <span className={classes("ui-list__cell", className)} {...rest} />;
}

export function ListLabel({ className, ...rest }: ComponentProps<"div">) {
  return (
    <div className={classes("ui-list-label ui-chrome", className)} {...rest} />
  );
}
