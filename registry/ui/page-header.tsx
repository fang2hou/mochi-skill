"use client";

import { useRender } from "@base-ui/react/use-render";
import { type LucideIcon, Pencil } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "./button";
import { headerMiddle } from "./header-room";
import { Icon } from "./icon";
import { InlineField } from "./inline-field";
import { useMarking } from "./marked-text";
import { classes } from "./part";
import { Skeleton } from "./skeleton";
import { type UiTexts, useUiText } from "./ui-text";
import "./page-header.css";

const texts: UiTexts<"rename" | "name"> = {
  ja: { rename: "名前を変更", name: "名前" },
  zh: { rename: "重命名", name: "名称" },
  "zh-Hant": { rename: "重新命名", name: "名稱" },
  ko: { rename: "이름 변경", name: "이름" },
  en: { rename: "Rename", name: "Name" },
};

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

// A sheet cannot compare the title with the buttons, so it is told where the way around goes.
function middleOf(header: HTMLElement): string | undefined {
  const nav = header.querySelector(":scope > .ui-page-header__nav");
  const title = header.querySelector(":scope > .ui-page-title");
  if (nav === null || title === null) return undefined;
  const actions = header.querySelector(":scope > .ui-page-header__actions");
  const widthOf = (element: Element | null) =>
    element === null ? 0 : lengthOf(getComputedStyle(element).width);
  const before = header.dataset["middle"];
  header.removeAttribute("data-middle");
  header.setAttribute("data-measuring", "");
  const [start, middle, end] = [title, nav, actions].map(widthOf) as [
    number,
    number,
    number,
  ];
  header.removeAttribute("data-measuring");
  const { width, columnGap } = getComputedStyle(header);
  if (before !== undefined) header.dataset["middle"] = before;
  const line = lengthOf(width);
  // Nothing to measure while the screen lies under another page.
  if (line === 0) return before;
  return headerMiddle(start, middle, end, line, lengthOf(columnGap));
}

// Where the user is, the way around, and the buttons every screen has, each in its place on one line. What has no room
// beside a readable title goes into a second one.
export function PageHeader({
  className,
  ref,
  ...rest
}: ComponentProps<"header">) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const header = root.current;
    if (header === null) return undefined;
    let frame = 0;
    const place = () => {
      const middle = middleOf(header);
      const changes = middle !== header.dataset["middle"];
      if (middle === undefined) delete header.dataset["middle"];
      else header.dataset["middle"] = middle;
      return changes;
    };
    const observe = () => {
      resize.observe(header);
      for (const child of header.children) resize.observe(child);
    };
    // A new place changes the sizes that are watched, which must not call back within the same frame.
    const resize = new ResizeObserver(() => {
      if (!place()) return;
      resize.disconnect();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(observe);
    });
    const changes = new MutationObserver(() => {
      resize.disconnect();
      place();
      observe();
    });
    changes.observe(header, { childList: true });
    place();
    observe();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      changes.disconnect();
    };
  }, []);
  return useRender({
    defaultTagName: "header",
    ref: ref === undefined ? root : [ref, root],
    props: { ...rest, className: classes("ui-page-header", className) },
  });
}

export function PageHeaderNav({ className, ...rest }: ComponentProps<"nav">) {
  return (
    <nav
      className={classes("ui-page-header__nav ui-chrome", className)}
      {...rest}
    />
  );
}

export function PageHeaderActions({
  className,
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={classes("ui-page-header__actions", className)} {...rest} />
  );
}

export interface PageTitleProps extends Omit<
  ComponentProps<"div">,
  "title" | "children"
> {
  readonly icon?: LucideIcon;
  // undefined while it loads.
  readonly title: string | undefined;
  // Stands in for an empty title.
  readonly placeholder?: string;
  // Beside the title, such as a badge; it stays whole while the title truncates.
  readonly status?: ReactNode;
  // With it the title can be edited in place.
  readonly onRename?: (title: string) => void;
  readonly renameLabel?: string;
  readonly fieldLabel?: string;
  readonly maxLength?: number;
}

export function PageTitle({
  icon,
  title,
  placeholder,
  status,
  onRename,
  renameLabel,
  fieldLabel,
  maxLength,
  className,
  ...rest
}: PageTitleProps) {
  const text = useUiText(texts, { rename: renameLabel, name: fieldLabel });
  const [editing, setEditing] = useState(false);
  const editable = onRename !== undefined && title !== undefined;
  const edit = () => setEditing(true);
  const { noteStart, hasMarked } = useMarking();
  return (
    <div className={classes("ui-page-title", className)} {...rest}>
      {icon !== undefined && (
        <span className="ui-page-title__icon">
          <Icon icon={icon} size={24} />
        </span>
      )}
      <div className="ui-page-title__row" data-editing={editing || undefined}>
        {title === undefined ? (
          <Skeleton width={240} height={16} line={28} />
        ) : editing && editable ? (
          <InlineField
            singleLine
            className="ui-page-title__field"
            label={text.name}
            initial={title}
            placeholder={placeholder}
            maxLength={maxLength}
            onSave={(draft) => {
              setEditing(false);
              const next = draft.trim();
              if (next.length > 0 && next !== title) onRename(next);
            }}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <h1
            className={classes(
              "ui-page-title__text",
              title.length === 0 && "ui-chrome",
            )}
            data-placeholder={title.length === 0 || undefined}
            data-editable={editable || undefined}
            onPointerDown={noteStart}
            onClick={
              editable
                ? (event) => {
                    if (!hasMarked(event, event.currentTarget)) edit();
                  }
                : undefined
            }
          >
            {title.length === 0 ? placeholder : title}
          </h1>
        )}
        {(status !== undefined || editable) && (
          <span className="ui-page-title__tail" inert={editing}>
            {status}
            {editable && (
              <IconButton
                label={text.rename}
                size="compact"
                tone="plain"
                className="ui-page-title__edit"
                onClick={edit}
              >
                <Icon icon={Pencil} />
              </IconButton>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
