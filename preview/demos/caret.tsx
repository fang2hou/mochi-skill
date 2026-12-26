import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "../../registry/ui/caret";
import { useAutoHeight } from "../../registry/ui/use-auto-height";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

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

function Basic() {
  const t = useTexts(texts);
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(t.start);
  const [focused, setFocused] = useState(false);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-6) var(--space-7)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        boxShadow: focused
          ? "inset 0 0 0 1.5px var(--color-accent)"
          : "inset 0 0 0 1px var(--color-border-strong)",
      }}
    >
      <textarea
        ref={field}
        aria-label={t.memo}
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          caretColor: "transparent",
          font: "inherit",
          lineHeight: "24px",
          outline: "none",
          resize: "none",
        }}
      />
    </div>
  );
}

export default function CaretDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.caret} note={t.caretNote} of={Basic} />
    </Examples>
  );
}
