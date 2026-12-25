import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./toggle-group.css";

export const meta: DemoMeta = { title: "切换组", group: "输入", order: 17 };

const kinds = [
  { value: "customer", label: "お客様", count: 12 },
  { value: "product", label: "製品", count: 8 },
  { value: "person", label: "人物", count: 21 },
  { value: "term", label: "用語", count: 46 },
];

const marks = [
  { value: "bold", label: "太字", icon: Bold },
  { value: "italic", label: "斜体", icon: Italic },
  { value: "underline", label: "下線", icon: Underline },
  { value: "strike", label: "取り消し線", icon: Strikethrough },
];

export default function ToggleGroupDemo() {
  const [chosen, setChosen] = useState<string[]>(["customer"]);
  const [style, setStyle] = useState<string[]>(["bold"]);
  const total = kinds
    .filter(({ value }) => chosen.length === 0 || chosen.includes(value))
    .reduce((sum, { count }) => sum + count, 0);
  return (
    <>
      <DemoSection title="场景：按种类筛选" note="可以同时选几个">
        <ToggleGroup
          label="種類"
          multiple
          value={chosen}
          onValueChange={setChosen}
        >
          {kinds.map(({ value, label, count }) => (
            <Toggle key={value} value={value} size="small" count={count}>
              {label}
            </Toggle>
          ))}
        </ToggleGroup>
        <p className="pv-toggle-group__sum ui-tabular">{total}件</p>
      </DemoSection>
      <DemoSection title="场景：编辑器工具条" note="joined：放在同一块底上">
        <ToggleGroup
          label="文字の書式"
          joined
          multiple
          value={style}
          onValueChange={setStyle}
        >
          {marks.map(({ value, label, icon }) => (
            <Toggle
              key={value}
              value={value}
              label={label}
              tone="plain"
              size="compact"
            >
              <Icon icon={icon} />
            </Toggle>
          ))}
        </ToggleGroup>
        <p
          className="pv-toggle-group__text"
          data-bold={style.includes("bold") || undefined}
          data-italic={style.includes("italic") || undefined}
          data-underline={style.includes("underline") || undefined}
          data-strike={style.includes("strike") || undefined}
        >
          選んだ書式がこの文に付きます。
        </p>
      </DemoSection>
      <DemoSection title="禁用">
        <ToggleGroup label="種類" disabled defaultValue={["product"]}>
          {kinds.map(({ value, label }) => (
            <Toggle key={value} value={value} size="small">
              {label}
            </Toggle>
          ))}
        </ToggleGroup>
      </DemoSection>
    </>
  );
}
