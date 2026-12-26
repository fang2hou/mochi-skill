import {
  CircleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";
import { AgentIcon } from "./agent-icons";
import { Icon } from "./icon";
import { classes } from "./part";
import { Surface, type SurfaceProps } from "./surface";
import "./notice.css";

export type NoticeTone =
  "neutral" | "accent" | "ai" | "success" | "warning" | "danger";

const icons: Record<NoticeTone, LucideIcon> = {
  neutral: Info,
  accent: Info,
  ai: AgentIcon,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
};

export interface NoticeProps extends Omit<
  SurfaceProps,
  "tone" | "radius" | "outlined" | "title"
> {
  readonly tone?: NoticeTone;
  // `null` draws none.
  readonly icon?: LucideIcon | null;
  readonly title?: ReactNode;
  // Compact buttons. They go below the text when they would leave it too little room.
  readonly actions?: ReactNode;
}

export function Notice({
  tone = "neutral",
  icon = icons[tone],
  title,
  actions,
  className,
  children,
  ...rest
}: NoticeProps) {
  return (
    <Surface
      role={tone === "warning" || tone === "danger" ? "alert" : "status"}
      tone={tone === "neutral" ? "subtle" : tone}
      radius="control"
      className={classes("ui-notice ui-holder", className)}
      {...rest}
    >
      <div className="ui-notice__message">
        {icon !== null && (
          <span className="ui-notice__icon">
            <Icon icon={icon} />
          </span>
        )}
        <div className="ui-notice__text">
          {title !== undefined && (
            <strong className="ui-notice__title">{title}</strong>
          )}
          {children}
        </div>
      </div>
      {actions !== undefined && (
        <div className="ui-notice__actions">{actions}</div>
      )}
    </Surface>
  );
}
