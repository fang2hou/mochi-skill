"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
import { classes } from "./part";
import { pressClass } from "./press";
import { ProgressBar } from "./progress-bar";
import { doneOfText } from "./run-state";
import { type RunStep, RunStepList } from "./run-steps";
import { useUiLocale, useUiText } from "./ui-text";
import "./plan.css";

export interface PlanProps extends Omit<
  ComponentProps<"section">,
  "children" | "title"
> {
  readonly title?: string;
  // In the order it will take them; the same steps as in `RunSteps`.
  readonly steps: readonly RunStep[];
  readonly open?: boolean;
  readonly defaultOpen?: boolean;
  readonly onOpenChange?: (open: boolean) => void;
}

// What the agent intends to do and how far it is, in one place that stays while the work goes on.
export function Plan({
  title,
  steps,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  ...rest
}: PlanProps) {
  const locale = useUiLocale();
  const text = useUiText(
    {
      ja: { title: "進め方", progress: "完了した手順" },
      zh: { title: "计划", progress: "已完成的步骤" },
      "zh-Hant": { title: "計畫", progress: "已完成的步驟" },
      ko: { title: "진행 계획", progress: "완료한 단계" },
      en: { title: "Plan", progress: "Steps done" },
    },
    { title },
  );
  const done = steps.filter((step) => step.state === "done").length;
  return (
    <section
      aria-label={text.title}
      {...rest}
      className={classes("ui-plan ui-lined", className)}
    >
      <Collapsible
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
      >
        <CollapsibleTrigger
          render={
            <button type="button" className={`ui-plan__head ${pressClass}`} />
          }
        >
          <span className="ui-plan__title">{text.title}</span>{" "}
          <span className="ui-plan__count ui-tabular">
            {doneOfText(done, steps.length, locale)}
          </span>
          <span className="ui-plan__chevron">
            <Icon icon={ChevronDown} />
          </span>
        </CollapsibleTrigger>
        <div className="ui-plan__bar">
          <ProgressBar
            value={done}
            max={Math.max(steps.length, 1)}
            tone="accent"
            label={text.progress}
          />
        </div>
        <CollapsiblePanel>
          <RunStepList steps={steps} />
        </CollapsiblePanel>
      </Collapsible>
    </section>
  );
}
