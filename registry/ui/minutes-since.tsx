import type { ComponentProps } from "react";
import { classes } from "./part";
import { formatMinutes } from "./time-format";
import { useUiLanguage } from "./ui-text";
import { useNow } from "./use-now";

const refreshMs = 15_000;

export interface MinutesSinceProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly since: number;
}

export function MinutesSince({ since, className, ...rest }: MinutesSinceProps) {
  const language = useUiLanguage();
  const now = useNow(refreshMs);
  return (
    <span {...rest} className={classes("ui-tabular", className)}>
      {formatMinutes(now - since, language)}
    </span>
  );
}
