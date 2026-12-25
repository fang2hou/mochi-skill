"use client";

import { type LucideIcon, Pencil } from "lucide-react";
import { type ComponentProps, type ReactNode, useState } from "react";
import { IconButton } from "./button";
import { Icon } from "./icon";
import { InlineField } from "./inline-field";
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

// One line of constant height: where the user is, the way around, and the buttons every screen has, each in its place.
export function PageHeader({ className, ...rest }: ComponentProps<"header">) {
  return <header className={classes("ui-page-header", className)} {...rest} />;
}

export function PageHeaderNav({ className, ...rest }: ComponentProps<"nav">) {
  return (
    <nav className={classes("ui-page-header__nav", className)} {...rest} />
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
            className="ui-page-title__text"
            data-placeholder={title.length === 0 || undefined}
            data-editable={editable || undefined}
            onClick={editable ? edit : undefined}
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
