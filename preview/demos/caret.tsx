import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "../../registry/ui/caret";
import { useAutoHeight } from "../../registry/ui/use-auto-height";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./caret.css";

export const meta: DemoMeta = {
  title: { ja: "文字カーソル", zh: "文字光标", en: "Caret" },
  group: "motion",
  order: 2,
};

const texts = defineTexts({
  ja: {
    caret: "墨色のカーソル",
    caretNote: "太さは 2px です。入力欄は内容に合わせて伸びます。",
    start: "公開日は3月10日とし、\n説明会を2月中に2回開きます。",
    memo: "メモ",
  },
  zh: {
    caret: "墨色的光标",
    caretNote: "光标宽 2px，输入框随内容增高。",
    start: "3 月 10 日正式发布，\n2 月内举办两场说明会。",
    memo: "备忘",
  },
  en: {
    caret: "A caret in ink",
    caretNote: "It is 2px wide, and the field grows with its content.",
    start: "We go public on 10 March\nand hold two briefings in February.",
    memo: "Notes",
  },
});

export default function CaretDemo() {
  const t = useTexts(texts);
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(t.start);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <DemoSection
      title={t.caret}
      props={["attachTextareaCaret", "useAutoHeight"]}
      note={t.caretNote}
    >
      <div className="pv-caret">
        <textarea
          ref={field}
          className="pv-caret__field"
          aria-label={t.memo}
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </div>
    </DemoSection>
  );
}
