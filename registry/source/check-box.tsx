interface CheckBoxProps {
  readonly checked: boolean;
  // Some of what it stands for is chosen.
  readonly mixed?: boolean;
  readonly label: string;
  readonly locked?: boolean;
  readonly onChange: (checked: boolean) => void;
}

export function CheckBox({
  checked,
  mixed = false,
  label,
  locked = false,
  onChange,
}: CheckBoxProps) {
  return (
    <span
      className="check-box"
      data-checked={checked || mixed || undefined}
      data-locked={locked || undefined}
    >
      <input
        ref={(input) => {
          if (input !== null) input.indeterminate = mixed;
        }}
        type="checkbox"
        className="check-box__input"
        checked={checked}
        disabled={locked}
        aria-label={label}
        onChange={(event) => onChange(event.target.checked)}
      />
      <svg className="check-box__mark" viewBox="0 0 16 16" aria-hidden>
        <path d={mixed ? "M4.5 8h7" : "M3.75 8.125 6.5 10.875l5.75-5.75"} />
      </svg>
    </span>
  );
}
