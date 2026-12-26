import{Gc as e,Kc as t,ci as n,dr as r,fr as i,oi as a,uc as o,xi as s}from"./index-B9DE45x2.js";var c=t(e(),1),l=o(),u={title:{ja:`検索欄`,zh:`搜索框`,en:`Search field`},group:`inputs`,order:5},d=a({ja:{sizes:`サイズ`,sizesNote:`入力すると消去ボタンが現れます。その場所は初めから空けてあります。`,quarter:`四半期`,disabled:`無効`,scene:`メンバーを探す`,sceneNote:`Esc を押すと、まず文字が消えます。`,search:`メンバーを検索`,byName:`名前で検索`,none:`該当するメンバーはいません`,people:{a:`佐藤 美咲`,b:`鈴木 健一`,c:`高橋 由美`,d:`田中 翔太`,e:`伊藤 さくら`,f:`渡辺 直樹`}},zh:{sizes:`尺寸`,sizesNote:`输入后出现清除按钮，位置早已留好。`,quarter:`季度`,disabled:`禁用`,scene:`找人`,sceneNote:`按 Esc 先清空文字。`,search:`搜索成员`,byName:`按姓名搜索`,none:`没有符合的成员`,people:{a:`林 晓雯`,b:`陈 宇`,c:`赵 一帆`,d:`王 思远`,e:`周 可欣`,f:`吴 磊`}},en:{sizes:`Sizes`,sizesNote:`The clear button appears once you type; its place was kept from the start.`,quarter:`quarter`,disabled:`Disabled`,scene:`Finding a person`,sceneNote:`Esc empties the field first.`,search:`Search members`,byName:`Search by name`,none:`No such member`,people:{a:`Maya Reed`,b:`Owen Clarke`,c:`Ines Duarte`,d:`Theo Lang`,e:`Ruth Okoye`,f:`Sam Weber`}}}),f=[`large`,`regular`,`small`,`compact`];function p(){let e=n(d),t=[e.people.a,e.people.b,e.people.c,e.people.d,e.people.e,e.people.f],[a,o]=(0,c.useState)(``),u=t.filter(e=>e.includes(a.trim()));return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(i,{title:e.sizes,note:e.sizesNote,code:{ja:`import { type FieldSize } from "./ui/field-box";
import { SearchField } from "./ui/search-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <SearchField size={size} />
    <SearchField
      size={size}
      defaultValue="四半期"
    />
  </div>
))}

  <SearchField disabled />`,zh:`import { type FieldSize } from "./ui/field-box";
import { SearchField } from "./ui/search-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <SearchField size={size} />
    <SearchField
      size={size}
      defaultValue="季度"
    />
  </div>
))}

  <SearchField disabled />`,en:`import { type FieldSize } from "./ui/field-box";
import { SearchField } from "./ui/search-field";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

{sizes.map((size) => (
  <div key={size}>
    <SearchField size={size} />
    <SearchField
      size={size}
      defaultValue="quarter"
    />
  </div>
))}

  <SearchField disabled />`},children:[f.map(t=>(0,l.jsxs)(r,{name:t,children:[(0,l.jsx)(s,{size:t,className:`pv-search`}),(0,l.jsx)(s,{size:t,className:`pv-search`,defaultValue:e.quarter})]},t)),(0,l.jsx)(r,{label:e.disabled,children:(0,l.jsx)(s,{className:`pv-search`,disabled:!0})})]}),(0,l.jsx)(i,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

const people = [
  "佐藤 美咲",
  "鈴木 健一",
  "高橋 由美",
  "田中 翔太",
  "伊藤 さくら",
  "渡辺 直樹",
];
const [query, setQuery] = useState("");
const found = people.filter((name) => name.includes(query.trim()));

<div>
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
</div>`,zh:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

const people = [
  "林 晓雯",
  "陈 宇",
  "赵 一帆",
  "王 思远",
  "周 可欣",
  "吴 磊",
];
const [query, setQuery] = useState("");
const found = people.filter((name) => name.includes(query.trim()));

<div>
  <SearchField
    label="搜索成员"
    placeholder="按姓名搜索"
    value={query}
    onValueChange={setQuery}
  />
  <ul>
    {found.map((name) => (
      <li key={name}>{name}</li>
    ))}
    {found.length === 0 && <li>没有符合的成员</li>}
  </ul>
</div>`,en:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

const people = [
  "Maya Reed",
  "Owen Clarke",
  "Ines Duarte",
  "Theo Lang",
  "Ruth Okoye",
  "Sam Weber",
];
const [query, setQuery] = useState("");
const found = people.filter((name) => name.includes(query.trim()));

<div>
  <SearchField
    label="Search members"
    placeholder="Search by name"
    value={query}
    onValueChange={setQuery}
  />
  <ul>
    {found.map((name) => (
      <li key={name}>{name}</li>
    ))}
    {found.length === 0 && <li>No such member</li>}
  </ul>
</div>`},children:(0,l.jsxs)(`div`,{className:`pv-search-scene`,children:[(0,l.jsx)(s,{label:e.search,placeholder:e.byName,value:a,onValueChange:o}),(0,l.jsxs)(`ul`,{children:[u.map(e=>(0,l.jsx)(`li`,{children:e},e)),u.length===0&&(0,l.jsx)(`li`,{children:e.none})]})]})})]})}export{p as default,u as meta};