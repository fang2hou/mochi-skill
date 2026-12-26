"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { Icon } from "./icon";
import { segmentRowClass } from "./segment-room";
import { segmentClass, segmentedClass, type SegmentedSize } from "./segmented";
import { SelectionThumb } from "./selection-thumb";
import { Skeleton } from "./skeleton";

export interface SegmentedOption<Value extends string> {
  readonly value: Value;
  readonly label: string;
  // Before the label, or in its place with `iconOnly`.
  readonly icon?: LucideIcon;
  readonly count?: number | "loading";
  readonly disabled?: boolean;
}

export interface SegmentedControlProps<Value extends string> {
  readonly label: string;
  readonly options: readonly SegmentedOption<Value>[];
  readonly value: Value | undefined;
  readonly onValueChange: (value: Value) => void;
  readonly size?: SegmentedSize;
  // Takes the whole width instead of what the labels need.
  readonly fill?: boolean;
  readonly iconOnly?: boolean;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly style?: CSSProperties;
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  size,
  fill,
  iconOnly = false,
  disabled = false,
  className,
  style,
}: SegmentedControlProps<Value>) {
  return (
    <RadioGroup<Value | null>
      className={segmentedClass({ size, fill, className })}
      style={style}
      aria-label={label}
      value={value ?? null}
      disabled={disabled}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
    >
      <div className={segmentRowClass}>
        <SelectionThumb />
        {options.map((option) => (
          <Radio.Root
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            nativeButton
            render={<button type="button" />}
            aria-label={iconOnly ? option.label : undefined}
            className={segmentClass()}
          >
            {option.icon !== undefined && (
              <Icon icon={option.icon} size={size === "compact" ? 14 : 16} />
            )}
            {!iconOnly && (
              <span
                className="ui-segmented__label ui-bold-room"
                data-text={option.label}
              >
                {option.label}
              </span>
            )}
            {option.count === "loading" ? (
              <Skeleton width={8} height={8} line={18} />
            ) : (
              option.count !== undefined && (
                <span className="ui-segmented__count ui-tabular">
                  {option.count}
                </span>
              )
            )}
          </Radio.Root>
        ))}
      </div>
    </RadioGroup>
  );
}
