import { FieldBox } from "../../registry/ui/field-box";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "./input.css";

const texts = defineTexts({
  ja: ["佐藤 ", "佐藤 あ", "佐藤 あおい", "佐藤 葵"],
  zh: ["林晓", "林晓w", "林晓wen", "林晓雯"],
  en: ["Emma F", "Emma Fi", "Emma Fiel", "Emma Field"],
});

export default function InputScene() {
  const typed = useTexts(texts);
  const beat = useBeats(260, 320, 1000);
  return (
    <Scene name="input" beat={beat} ground="desk">
      <FieldBox size="large" data-popup-open>
        <TypedText text={typed[beat] ?? ""} />
      </FieldBox>
    </Scene>
  );
}
