"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { classes } from "./part";
import { formatElapsed } from "./time-format";
import { useUiLocale } from "./ui-text";

const secondMs = 1000;

export interface ElapsedTimeProps extends Omit<
  ComponentProps<"span">,
  "children"
> {
  readonly since: number;
  // The moment the time stands still, such as a pause; without it the label ticks.
  readonly until?: number;
  // For a part in another language than the page; without it the language of the page holds.
  readonly locale?: string;
}

export function ElapsedTime({
  since,
  until,
  locale: givenLocale,
  className,
  ...rest
}: ElapsedTimeProps) {
  const locale = useUiLocale(givenLocale);
  const [now, setNow] = useState(Date.now);

  // Each tick is aimed at the next full second, so no second is skipped or shown twice.
  useEffect(() => {
    if (until !== undefined) return undefined;
    let timer = 0;
    const tick = () => {
      const current = Date.now();
      setNow(current);
      const intoSecond = (((current - since) % secondMs) + secondMs) % secondMs;
      timer = window.setTimeout(tick, secondMs - intoSecond);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [since, until]);

  return (
    <span
      role="timer"
      lang={givenLocale}
      {...rest}
      className={classes("ui-tabular", className)}
    >
      {formatElapsed((until ?? now) - since, locale)}
    </span>
  );
}
