import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { SelectionThumb } from "./selection-thumb.tsx";
import { Skeleton } from "./skeleton.tsx";

interface SegmentedControlProps<Value extends string> {
  readonly label: string;
  readonly options: readonly {
    readonly value: Value;
    readonly label: string;
    readonly count?: number | "loading";
  }[];
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
  readonly className?: string;
}

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<Value>) {
  return (
    <RadioGroup
      className={["segmented", className].filter(Boolean).join(" ")}
      aria-label={label}
      value={value ?? null}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
    >
      <SelectionThumb selected={value} />
      {options.map((option) => (
        <Radio.Root
          key={option.value}
          value={option.value}
          nativeButton
          render={<button type="button" />}
          data-selected={option.value === value || undefined}
          className="segmented__item hover-fade"
        >
          {option.label}
          {option.count === "loading" ? (
            <Skeleton width={8} height={8} line={18} />
          ) : (
            option.count !== undefined && (
              <span className="segmented__count tabular">{option.count}</span>
            )
          )}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
