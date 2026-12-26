import { useState } from "react";
import { Field, FieldError, FieldLabel } from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { useTexts } from "./language";
import { themeTexts } from "./theme-texts";
import "./colour-field.css";

const isHex = (value: string) => /^#[\da-f]{6}$/i.test(value);
const withHash = (value: string) => {
  const digits = value.trim().replace(/^#?/, "#").toLowerCase();
  return /^#[\da-f]{3}$/.test(digits)
    ? `#${[...digits.slice(1)].map((each) => each + each).join("")}`
    : digits;
};

interface ColourFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onValueChange: (hex: string) => void;
  // What the theme makes of it, in the light and in the dark.
  readonly used: readonly [light: string, dark: string];
}

export function ColourField({
  label,
  value,
  onValueChange,
  used: [light, dark],
}: ColourFieldProps) {
  const t = useTexts(themeTexts);
  // What is being written, as long as it is no colour yet.
  const [draft, setDraft] = useState<string>();
  const take = (written: string) => {
    const hex = withHash(written);
    if (isHex(hex)) {
      setDraft(undefined);
      onValueChange(hex);
    } else setDraft(written);
  };
  return (
    <Field invalid={draft !== undefined}>
      <FieldLabel>{label}</FieldLabel>
      <Input
        size="large"
        className="pv-colour"
        spellCheck={false}
        value={draft ?? value}
        onValueChange={(written) =>
          written.length >= 7 ? take(written) : setDraft(written)
        }
        onBlur={() => {
          if (draft !== undefined) take(draft);
        }}
        onEnter={take}
        leading={
          <input
            type="color"
            className="pv-colour__pick ui-touch"
            aria-label={t.pick}
            value={value}
            onChange={(event) => take(event.currentTarget.value)}
          />
        }
        trailing={
          <span className="pv-colour__used">
            <i
              role="img"
              aria-label={t.byDay}
              title={t.byDay}
              style={{ background: light }}
            />
            <i
              role="img"
              aria-label={t.byNight}
              title={t.byNight}
              style={{ background: dark }}
            />
          </span>
        }
      />
      <FieldError match={draft !== undefined}>{t.notHex}</FieldError>
    </Field>
  );
}
