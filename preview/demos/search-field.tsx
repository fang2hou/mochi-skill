import { useState } from "react";
import type { FieldSize } from "../../registry/ui/field-box";
import { SearchField } from "../../registry/ui/search-field";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./search-field.css";

export const meta: DemoMeta = { title: "搜索框", group: "输入", order: 5 };

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const people = [
  "佐藤 美咲",
  "鈴木 健一",
  "高橋 由美",
  "田中 翔太",
  "伊藤 さくら",
  "渡辺 直樹",
];

export default function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <>
      <DemoSection title="尺寸" note="有文字时出现清除按钮，位置早已留好">
        {sizes.map((size) => (
          <DemoRow key={size} label={size}>
            <SearchField size={size} className="pv-search" />
            <SearchField
              size={size}
              className="pv-search"
              defaultValue="四半期"
            />
          </DemoRow>
        ))}
        <DemoRow label="禁用">
          <SearchField className="pv-search" disabled />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景：找人" note="Esc 先清空文字">
        <div className="pv-search-scene">
          <SearchField
            label="メンバーを検索"
            placeholder="名前で検索"
            value={query}
            onValueChange={setQuery}
          />
          <ul>
            {found.map((name) => (
              <li key={name}>{name}</li>
            ))}
            {found.length === 0 && <li>該当するメンバーはいません</li>}
          </ul>
        </div>
      </DemoSection>
    </>
  );
}
