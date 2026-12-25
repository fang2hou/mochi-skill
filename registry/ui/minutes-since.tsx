import type { ComponentProps } from "react";
import { classes } from "./part";
import { formatMinutes } from "./time-format";
import { useUiLocale } from "./ui-text";
import { useNow } from "./use-now";

const refreshMs = 15_000;

export interface MinutesSinceProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly since: number;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function MinutesSince({
  since,
  locale: givenLocale,
  className,
  ...rest
}: MinutesSinceProps) {
  const locale = useUiLocale(givenLocale);
  const now = useNow(refreshMs);
  return (
    <span
      lang={givenLocale}
      {...rest}
      className={classes("ui-tabular", className)}
    >
      {formatMinutes(now - since, locale)}
    </span>
  );
}
