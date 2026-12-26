"use client";

import { ChevronRight } from "lucide-react";
import {
  type ComponentProps,
  createContext,
  type CSSProperties,
  type ReactNode,
  type RefObject,
  use,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { columnsWithin, tracksOf } from "./column-room";
import { FollowingPlate } from "./following-plate";
import { Icon } from "./icon";
import { classes, type PartProps, usePart } from "./part";
import { pressClass } from "./press";
import "./list.css";

export interface ListLayout {
  // The columns every row and the head share, as `grid-template-columns`. Without them the parts of a row follow each
  // other. The first column that stretches is the title: it stays readable, and where there is too little room the last
  // columns go one after another, so the least important one stands last.
  readonly columns?: string;
  // How many compact icon buttons a row can show. Their slot is kept free in every row, so nothing lies under them.
  readonly actions?: number;
  // Every row ends in an arrow: it opens something.
  readonly arrow?: boolean;
}

interface Rows {
  readonly arrow: boolean | undefined;
  readonly following: boolean;
}

interface Shown {
  readonly columns: string | undefined;
  readonly count: number | undefined;
}

// The columns there is room for. The cells of a row and those of the head are equally wide, so both show the same ones.
function useColumns(
  box: RefObject<HTMLElement | null>,
  columns: string | undefined,
): Shown {
  const tracks = useMemo(() => tracksOf(columns), [columns]);
  const [count, setCount] = useState<number>();
  useLayoutEffect(() => {
    const own = box.current;
    if (own === null || tracks.length === 0) return undefined;
    const measure = () => {
      const cells = own.querySelector(".ui-list__cells");
      if (cells === null || cells.clientWidth === 0) return;
      const gap = Number.parseFloat(getComputedStyle(cells).columnGap) || 0;
      setCount(columnsWithin(tracks, gap, cells.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(own);
    return () => observer.disconnect();
  }, [box, tracks]);
  if (tracks.length === 0) return { columns, count: undefined };
  const shown = tracks.slice(0, count);
  return {
    columns: shown.map(({ size }) => size).join(" "),
    count: shown.length < tracks.length ? shown.length : undefined,
  };
}

const ListContext = createContext<Rows>({
  arrow: false,
  following: false,
});

const layoutStyle = ({ columns, actions = 0 }: ListLayout) =>
  ({
    "--list-columns": columns,
    "--list-actions": actions,
  }) as CSSProperties;

const layoutAttributes = ({ columns, arrow }: ListLayout, count?: number) => ({
  "data-columns": columns === undefined ? undefined : (count ?? ""),
  "data-arrow": arrow ? "" : undefined,
});

export interface ListProps extends ComponentProps<"ul">, ListLayout {
  // Lines between the rows, for long lists of records; otherwise a small gap.
  readonly divided?: boolean;
  readonly size?: "regular" | "compact";
  // For the places of an app: one ground slides to the chosen row and one follows the pointer, as in the sidebar. Keep
  // 4 px free at both sides.
  readonly following?: boolean;
}

export function List({
  columns,
  actions,
  arrow,
  divided = false,
  size = "regular",
  following = false,
  style,
  ref,
  children,
  ...rest
}: ListProps) {
  const box = useRef<HTMLUListElement>(null);
  const shown = useColumns(box, columns);
  const layout = { columns: shown.columns, actions, arrow };
  const context = useMemo(() => ({ arrow, following }), [arrow, following]);
  const attributes = {
    role: "list",
    ...layoutAttributes(layout, shown.count),
    "data-divided": divided || undefined,
    "data-size": size,
    style: { ...layoutStyle(layout), ...style },
  };
  const list = usePart("ul", "ui-list", {
    ...attributes,
    ...rest,
    ref: ref === undefined ? box : [ref, box],
    children: (
      <>
        {following && <FollowingPlate />}
        {children}
      </>
    ),
  } as PartProps<"li">);
  return <ListContext value={context}>{list}</ListContext>;
}

export interface ListHeadProps extends ComponentProps<"div">, ListLayout {}

// The names of the columns. Give it to the `header` of the ScrollArea around the list, with the same layout.
export function ListHead({
  columns,
  actions,
  arrow,
  style,
  ref,
  children,
  ...rest
}: ListHeadProps) {
  const box = useRef<HTMLDivElement>(null);
  const shown = useColumns(box, columns);
  const layout = { columns: shown.columns, actions, arrow };
  const attributes = {
    ...layoutAttributes(layout, shown.count),
    style: { ...layoutStyle(layout), ...style },
  };
  return usePart("div", "ui-list-head ui-chrome", {
    ...attributes,
    ...rest,
    ref: ref === undefined ? box : [ref, box],
    children: <div className="ui-list__cells">{children}</div>,
  } as PartProps<"div">);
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
  const { arrow = false, following } = use(ListContext);
  const attributes = {
    "data-selected": selected ? "" : undefined,
    "aria-current": selected || undefined,
    "aria-busy": busy || undefined,
  };
  const name = classes("ui-list__row", following && "ui-plate-row", pressClass);
  return usePart("button", name, {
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

export interface ListTextProps extends Omit<ComponentProps<"span">, "title"> {
  readonly title: ReactNode;
  readonly description?: ReactNode;
  // How many wait there. It goes before the title would be cut, and is a dot at the mark where the panel is a rail.
  readonly count?: ReactNode;
}

// A title with a line below it; both truncate.
export function ListText({
  title,
  description,
  count,
  className,
  ...rest
}: ListTextProps) {
  const { following } = use(ListContext);
  const isName = following && description === undefined;
  return (
    <span
      className={classes("ui-list__text ui-ink-box", className)}
      data-counted={count === undefined ? undefined : ""}
      {...rest}
    >
      <span className="ui-list__line">
        <span
          className={classes("ui-list__title", isName && "ui-bold-room")}
          data-text={isName && typeof title === "string" ? title : undefined}
        >
          {title}
        </span>
        {count !== undefined && (
          <span className="ui-list__count ui-tabular">{count}</span>
        )}
      </span>
      {description !== undefined && (
        <span className="ui-list__description">{description}</span>
      )}
    </span>
  );
}

export function ListCell({ className, ...rest }: ComponentProps<"span">) {
  return <span className={classes("ui-list__cell", className)} {...rest} />;
}

export function ListLabel({
  className,
  children,
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={classes("ui-list-label ui-chrome", className)} {...rest}>
      <span className="ui-list-label__text">{children}</span>
    </div>
  );
}
