import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "../../registry/ui/caret";
import { useAutoHeight } from "../../registry/ui/use-auto-height";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./caret.css";

export const meta: DemoMeta = { title: "文字光标", group: "动效", order: 2 };

export default function CaretDemo() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(
    "公開日は3月10日とし、\n説明会を2月中に2回開きます。",
  );
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <DemoSection
      title="attachTextareaCaret 与 useAutoHeight"
      note="2px 的主题色光标；输入框随内容增高"
    >
      <div className="pv-caret">
        <textarea
          ref={field}
          className="pv-caret__field"
          aria-label="メモ"
          rows={1}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </div>
    </DemoSection>
  );
}
