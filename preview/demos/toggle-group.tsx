import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./toggle-group.css";

export const meta: DemoMeta = {
  title: { ja: "トグルグループ", zh: "切换组", en: "Toggle group" },
  group: "inputs",
  order: 17,
};

const texts = defineTexts({
  ja: {
    kinds: "種類で絞り込む",
    kindsNote: "いくつでも同時に選べます。",
    kind: "種類",
    customer: "お客様",
    product: "製品",
    person: "人物",
    term: "用語",
    count: (count: number) => `${count}件`,
    bar: "文字の書式",
    barNote: "並んだボタンを一つの地の上に置きます。",
    format: "文字の書式",
    bold: "太字",
    italic: "斜体",
    underline: "下線",
    strike: "取り消し線",
    sentence: "選んだ書式がこの文に付きます。",
    disabled: "無効",
  },
  zh: {
    kinds: "按种类筛选",
    kindsNote: "可以同时选几个。",
    kind: "种类",
    customer: "客户",
    product: "产品",
    person: "人物",
    term: "术语",
    count: (count: number) => `${count} 条`,
    bar: "文字格式",
    barNote: "把几个按钮放在同一块底上。",
    format: "文字格式",
    bold: "粗体",
    italic: "斜体",
    underline: "下划线",
    strike: "删除线",
    sentence: "选中的格式会用在这句话上。",
    disabled: "禁用",
  },
  en: {
    kinds: "Filtering by kind",
    kindsNote: "Choose as many as you like.",
    kind: "Kind",
    customer: "Customers",
    product: "Products",
    person: "People",
    term: "Terms",
    count: (count: number) => `${count} entries`,
    bar: "Text style",
    barNote: "Puts the buttons on one shared ground.",
    format: "Text style",
    bold: "Bold",
    italic: "Italic",
    underline: "Underline",
    strike: "Strikethrough",
    sentence: "This sentence takes the styles you choose.",
    disabled: "Disabled",
  },
});

export default function ToggleGroupDemo() {
  const t = useTexts(texts);
  const kinds = [
    { value: "customer", label: t.customer, count: 12 },
    { value: "product", label: t.product, count: 8 },
    { value: "person", label: t.person, count: 21 },
    { value: "term", label: t.term, count: 46 },
  ];
  const marks = [
    { value: "bold", label: t.bold, icon: Bold },
    { value: "italic", label: t.italic, icon: Italic },
    { value: "underline", label: t.underline, icon: Underline },
    { value: "strike", label: t.strike, icon: Strikethrough },
  ];
  const [chosen, setChosen] = useState<string[]>(["customer"]);
  const [style, setStyle] = useState<string[]>(["bold"]);
  const total = kinds
    .filter(({ value }) => chosen.length === 0 || chosen.includes(value))
    .reduce((sum, { count }) => sum + count, 0);
  return (
    <>
      <DemoSection title={t.kinds} note={t.kindsNote}>
        <ToggleGroup
          label={t.kind}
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
        <p className="pv-toggle-group__sum ui-tabular">{t.count(total)}</p>
      </DemoSection>
      <DemoSection title={t.bar} props={["joined"]} note={t.barNote}>
        <ToggleGroup
          label={t.format}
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
          {t.sentence}
        </p>
      </DemoSection>
      <DemoSection title={t.disabled}>
        <ToggleGroup label={t.kind} disabled defaultValue={["product"]}>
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
