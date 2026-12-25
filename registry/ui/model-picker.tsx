"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { Icon } from "./icon";
import {
  Menu,
  MenuContent,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "./menu";
import { classes } from "./part";
import { pressClass } from "./press";
import { StableText } from "./stable-text";
import { useUiText } from "./ui-text";
import "./model-picker.css";

export interface PickerOption<Value extends string = string> {
  readonly value: Value;
  // One word.
  readonly label: string;
  // What it is good for, in a few words.
  readonly note?: string;
}

export interface ModelPickerProps<
  Model extends string,
  Effort extends string,
> extends Omit<ComponentProps<"div">, "children" | "role"> {
  readonly models: readonly PickerOption<Model>[];
  readonly model: Model;
  readonly onModelChange: (model: Model) => void;
  // How long it thinks; without them only the models are offered.
  readonly efforts?: readonly PickerOption<Effort>[];
  readonly effort?: Effort;
  readonly onEffortChange?: (effort: Effort) => void;
  readonly disabled?: boolean;
  readonly modelLabel?: string;
  readonly effortLabel?: string;
}

interface HalfProps<Value extends string> {
  readonly label: string;
  readonly options: readonly PickerOption<Value>[];
  readonly value: Value | undefined;
  readonly onChange: ((value: Value) => void) | undefined;
  readonly disabled: boolean;
}

function Half<Value extends string>({
  label,
  options,
  value,
  onChange,
  disabled,
}: HalfProps<Value>) {
  const names = options.map((option) => option.label);
  const current = options.find((option) => option.value === value)?.label;
  return (
    <Menu>
      <MenuTrigger
        className={`ui-model-picker__half ui-hover-fade ${pressClass}`}
        disabled={disabled}
        aria-label={`${label} ${current ?? ""}`}
      >
        <StableText current={current ?? label} variants={names} />
        <Icon icon={ChevronDown} size={14} />
      </MenuTrigger>
      <MenuContent align="start" side="top" label={label}>
        <MenuRadioGroup
          value={value}
          onValueChange={(next: Value) => onChange?.(next)}
        >
          <MenuLabel>{label}</MenuLabel>
          {options.map((option) => (
            <MenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
              className="ui-model-picker__option"
            >
              <span className="ui-model-picker__text">
                <span>{option.label}</span>
                {option.note !== undefined && (
                  <span className="ui-model-picker__note">{option.note}</span>
                )}
              </span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}

// Two menus in one control for the row of a `Composer`: who answers, and how long it thinks.
export function ModelPicker<
  Model extends string,
  Effort extends string = string,
>({
  models,
  model,
  onModelChange,
  efforts = [],
  effort,
  onEffortChange,
  disabled = false,
  modelLabel,
  effortLabel,
  className,
  ...rest
}: ModelPickerProps<Model, Effort>) {
  const text = useUiText(
    {
      ja: { model: "モデル", effort: "考える時間" },
      zh: { model: "模型", effort: "思考时间" },
      "zh-Hant": { model: "模型", effort: "思考時間" },
      ko: { model: "모델", effort: "생각하는 시간" },
      en: { model: "Model", effort: "Thinking time" },
    },
    { model: modelLabel, effort: effortLabel },
  );
  return (
    <div
      {...rest}
      role="group"
      aria-label={text.model}
      className={classes("ui-model-picker ui-holder", className)}
    >
      <Half
        label={text.model}
        options={models}
        value={model}
        onChange={onModelChange}
        disabled={disabled}
      />
      {efforts.length > 0 && (
        <Half
          label={text.effort}
          options={efforts}
          value={effort}
          onChange={onEffortChange}
          disabled={disabled}
        />
      )}
    </div>
  );
}
