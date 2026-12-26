import { useState } from "react";
import { SearchField } from "../../registry/ui/search-field";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "検索欄", zh: "搜索框", en: "Search field" },
  group: "inputs",
  order: 5,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withText: "入力済み",
    sizes: "サイズ",
    sizesNote:
      "入力すると消去ボタンが現れます。その場所は初めから空けてあります。",
    quarter: "四半期",
    disabled: "無効",
    scene: "メンバーを探す",
    sceneNote: "Esc を押すと、まず文字が消えます。",
    search: "メンバーを検索",
    byName: "名前で検索",
    none: "該当するメンバーはいません",
    person1: "佐藤 美咲",
    person2: "鈴木 健一",
    person3: "高橋 由美",
    person4: "田中 翔太",
    person5: "伊藤 さくら",
    person6: "渡辺 直樹",
  },
  zh: {
    basic: "基本用法",
    withText: "已有文字",
    sizes: "尺寸",
    sizesNote: "输入后出现清除按钮，位置早已留好。",
    quarter: "季度",
    disabled: "禁用",
    scene: "找人",
    sceneNote: "按 Esc 先清空文字。",
    search: "搜索成员",
    byName: "按姓名搜索",
    none: "没有符合的成员",
    person1: "林 晓雯",
    person2: "陈 宇",
    person3: "赵 一帆",
    person4: "王 思远",
    person5: "周 可欣",
    person6: "吴 磊",
  },
  en: {
    basic: "Basic",
    withText: "With text",
    sizes: "Sizes",
    sizesNote:
      "The clear button appears once you type; its place was kept from the start.",
    quarter: "quarter",
    disabled: "Disabled",
    scene: "Finding a person",
    sceneNote: "Esc empties the field first.",
    search: "Search members",
    byName: "Search by name",
    none: "No such member",
    person1: "Maya Reed",
    person2: "Owen Clarke",
    person3: "Ines Duarte",
    person4: "Theo Lang",
    person5: "Ruth Okoye",
    person6: "Sam Weber",
  },
});

function Basic() {
  return <SearchField style={{ width: 260 }} />;
}

function WithText() {
  const t = useTexts(texts);
  return <SearchField style={{ width: 260 }} defaultValue={t.quarter} />;
}

function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}

function Sizes() {
  return (
    <Variants by="size" wide>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </Variants>
  );
}

function FindingAPerson() {
  const t = useTexts(texts);
  const people = [
    t.person1,
    t.person2,
    t.person3,
    t.person4,
    t.person5,
    t.person6,
  ];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label={t.search}
        placeholder={t.byName}
        value={query}
        onValueChange={setQuery}
      />
      <ul
        style={{
          height: 200,
          margin: "var(--space-4) 0 0",
          padding: "0 var(--space-6)",
          lineHeight: "32px",
          listStyle: "none",
        }}
      >
        {found.map((name) => (
          <li key={name}>{name}</li>
        ))}
        {found.length === 0 && <li>{t.none}</li>}
      </ul>
    </div>
  );
}

export default function SearchFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sizesNote} of={Basic} />
      <Example title={t.withText} of={WithText} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={FindingAPerson} />
    </Examples>
  );
}
