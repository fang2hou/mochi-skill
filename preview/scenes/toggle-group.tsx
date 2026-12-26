import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./toggle-group.css";

const texts = defineTexts({
  ja: {
    word: "ありがとう",
    group: "文字の書式",
    bold: "太字",
    italic: "斜体",
    underline: "下線",
  },
  zh: {
    word: "谢谢大家",
    group: "文字格式",
    bold: "加粗",
    italic: "斜体",
    underline: "下划线",
  },
  en: {
    word: "Thank you",
    group: "Text style",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
  },
});

export default function ToggleGroupScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1000, 160);
  return (
    <Scene name="toggle-group" beat={beat} ground="sunken">
      <div className="pv-style">
        <strong>{t.word}</strong>
        <ToggleGroup
          label={t.group}
          joined
          multiple
          value={beat < 2 ? ["bold", "underline"] : ["bold"]}
        >
          <Toggle value="bold" label={t.bold}>
            <Icon icon={Bold} />
          </Toggle>
          <Toggle value="italic" label={t.italic}>
            <Icon icon={Italic} />
          </Toggle>
          <Toggle value="underline" label={t.underline}>
            <Icon icon={Underline} />
          </Toggle>
        </ToggleGroup>
      </div>
    </Scene>
  );
}
