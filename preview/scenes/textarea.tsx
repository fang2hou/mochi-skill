import { Textarea } from "../../registry/ui/textarea";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "./textarea.css";

const texts = defineTexts({
  ja: {
    note: "今週もおつかれさま。\nお菓子を買ってきました。",
    more: "\nご自由にどうぞ！",
  },
  zh: { note: "这周大家辛苦了。\n茶水间有蛋糕，", more: "\n自己拿，别客气！" },
  en: {
    note: "Thanks for this week!\nCake is in the kitchen.",
    more: "\nHelp yourselves.",
  },
});

export default function TextareaScene() {
  const t = useTexts(texts);
  const beat = useBeats(260, 1400);
  const text =
    beat === 2 ? t.note + t.more : beat === 1 ? `${t.note}\n` : t.note;
  return (
    <Scene name="textarea" beat={beat}>
      <Textarea
        minRows={2}
        value={text}
        readOnly
        cover={<TypedText text={text} />}
      />
    </Scene>
  );
}
