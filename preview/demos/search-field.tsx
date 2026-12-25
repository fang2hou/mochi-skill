import { useState } from "react";
import type { FieldSize } from "../../registry/ui/field-box";
import { SearchField } from "../../registry/ui/search-field";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./search-field.css";

export const meta: DemoMeta = {
  title: { ja: "検索欄", zh: "搜索框", en: "Search field" },
  group: "inputs",
  order: 5,
};

const texts = defineTexts({
  ja: {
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
    people: {
      a: "佐藤 美咲",
      b: "鈴木 健一",
      c: "高橋 由美",
      d: "田中 翔太",
      e: "伊藤 さくら",
      f: "渡辺 直樹",
    },
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "输入后出现清除按钮，位置早已留好。",
    quarter: "季度",
    disabled: "禁用",
    scene: "找人",
    sceneNote: "按 Esc 先清空文字。",
    search: "搜索成员",
    byName: "按姓名搜索",
    none: "没有符合的成员",
    people: {
      a: "林 晓雯",
      b: "陈 宇",
      c: "赵 一帆",
      d: "王 思远",
      e: "周 可欣",
      f: "吴 磊",
    },
  },
  en: {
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
    people: {
      a: "Maya Reed",
      b: "Owen Clarke",
      c: "Ines Duarte",
      d: "Theo Lang",
      e: "Ruth Okoye",
      f: "Sam Weber",
    },
  },
});

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

export default function SearchFieldDemo() {
  const t = useTexts(texts);
  const people = [
    t.people.a,
    t.people.b,
    t.people.c,
    t.people.d,
    t.people.e,
    t.people.f,
  ];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <>
      <DemoSection title={t.sizes} note={t.sizesNote}>
        {sizes.map((size) => (
          <DemoRow key={size} name={size}>
            <SearchField size={size} className="pv-search" />
            <SearchField
              size={size}
              className="pv-search"
              defaultValue={t.quarter}
            />
          </DemoRow>
        ))}
        <DemoRow label={t.disabled}>
          <SearchField className="pv-search" disabled />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-search-scene">
          <SearchField
            label={t.search}
            placeholder={t.byName}
            value={query}
            onValueChange={setQuery}
          />
          <ul>
            {found.map((name) => (
              <li key={name}>{name}</li>
            ))}
            {found.length === 0 && <li>{t.none}</li>}
          </ul>
        </div>
      </DemoSection>
    </>
  );
}
