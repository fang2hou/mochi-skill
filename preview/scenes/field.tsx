import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { FieldBox } from "../../registry/ui/field-box";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "./field.css";

const texts = defineTexts({
  ja: {
    label: "メール",
    hint: "確認メールが届きます",
    error: "「.com」が抜けています",
  },
  zh: { label: "邮箱", hint: "确认信会发到这里", error: "好像少了“.com”" },
  en: {
    label: "Email",
    hint: "For your receipt",
    error: "Is “.com” missing?",
  },
});

export default function FieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(1700);
  const wrong = beat === 1;
  return (
    <Scene name="field" beat={beat} ground="sunken">
      <Field>
        <FieldLabel render={<span />} nativeLabel={false}>
          {t.label}
        </FieldLabel>
        <FieldBox data-invalid={wrong ? "" : undefined}>
          <TypedText text="hello@mail" />
        </FieldBox>
        <FieldMessage error={wrong ? t.error : undefined}>
          {t.hint}
        </FieldMessage>
      </Field>
    </Scene>
  );
}
