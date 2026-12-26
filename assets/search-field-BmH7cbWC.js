import{Ci as e,Qc as t,Zc as n,ci as r,dr as i,fc as a,fr as o,pr as s,ui as c}from"./index-ifZtnBK4.js";var l=t(n(),1),u=a(),d={title:{ja:`検索欄`,zh:`搜索框`,en:`Search field`},group:`inputs`,order:5},f=r({ja:{basic:`基本`,withText:`入力済み`,sizes:`サイズ`,sizesNote:`入力すると消去ボタンが現れます。その場所は初めから空けてあります。`,quarter:`四半期`,disabled:`無効`,scene:`メンバーを探す`,sceneNote:`Esc を押すと、まず文字が消えます。`,search:`メンバーを検索`,byName:`名前で検索`,none:`該当するメンバーはいません`,person1:`佐藤 美咲`,person2:`鈴木 健一`,person3:`高橋 由美`,person4:`田中 翔太`,person5:`伊藤 さくら`,person6:`渡辺 直樹`},zh:{basic:`基本用法`,withText:`已有文字`,sizes:`尺寸`,sizesNote:`输入后出现清除按钮，位置早已留好。`,quarter:`季度`,disabled:`禁用`,scene:`找人`,sceneNote:`按 Esc 先清空文字。`,search:`搜索成员`,byName:`按姓名搜索`,none:`没有符合的成员`,person1:`林 晓雯`,person2:`陈 宇`,person3:`赵 一帆`,person4:`王 思远`,person5:`周 可欣`,person6:`吴 磊`},en:{basic:`Basic`,withText:`With text`,sizes:`Sizes`,sizesNote:`The clear button appears once you type; its place was kept from the start.`,quarter:`quarter`,disabled:`Disabled`,scene:`Finding a person`,sceneNote:`Esc empties the field first.`,search:`Search members`,byName:`Search by name`,none:`No such member`,person1:`Maya Reed`,person2:`Owen Clarke`,person3:`Ines Duarte`,person4:`Theo Lang`,person5:`Ruth Okoye`,person6:`Sam Weber`}});function p(){return(0,u.jsx)(e,{style:{width:260}})}function m(){let t=c(f);return(0,u.jsx)(e,{style:{width:260},defaultValue:t.quarter})}function h(){return(0,u.jsx)(e,{style:{width:260},disabled:!0})}function g(){return(0,u.jsxs)(s,{by:`size`,wide:!0,children:[(0,u.jsx)(e,{size:`large`}),(0,u.jsx)(e,{size:`regular`}),(0,u.jsx)(e,{size:`small`}),(0,u.jsx)(e,{size:`compact`})]})}function _(){let t=c(f),n=[t.person1,t.person2,t.person3,t.person4,t.person5,t.person6],[r,i]=(0,l.useState)(``),a=n.filter(e=>e.includes(r.trim()));return(0,u.jsxs)(`div`,{style:{width:360},children:[(0,u.jsx)(e,{label:t.search,placeholder:t.byName,value:r,onValueChange:i}),(0,u.jsxs)(`ul`,{style:{height:200,margin:`var(--space-4) 0 0`,padding:`0 var(--space-6)`,lineHeight:`32px`,listStyle:`none`},children:[a.map(e=>(0,u.jsx)(`li`,{children:e},e)),a.length===0&&(0,u.jsx)(`li`,{children:t.none})]})]})}function v(){let e=c(f);return(0,u.jsxs)(o,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`,en:`import { SearchField } from "./ui/search-field";

export function Basic() {
  return <SearchField style={{ width: 260 }} />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.sizesNote,of:p}),(0,u.jsx)(i,{id:`with-text`,code:{ja:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="四半期" />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="季度" />;
}`,en:`import { SearchField } from "./ui/search-field";

export function WithText() {
  return <SearchField style={{ width: 260 }} defaultValue="quarter" />;
}`},needs:{parts:[],packages:[]},title:e.withText,of:m}),(0,u.jsx)(i,{id:`disabled`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,zh:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`,en:`import { SearchField } from "./ui/search-field";

export function Disabled() {
  return <SearchField style={{ width: 260 }} disabled />;
}`},needs:{parts:[],packages:[]},title:e.disabled,of:h}),(0,u.jsx)(i,{id:`sizes`,code:{ja:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,zh:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`,en:`import { SearchField } from "./ui/search-field";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SearchField size="large" />
      <SearchField size="regular" />
      <SearchField size="small" />
      <SearchField size="compact" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:g}),(0,u.jsx)(i,{id:`finding-a-person`,code:{ja:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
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
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="メンバーを検索"
        placeholder="名前で検索"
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
        {found.length === 0 && <li>該当するメンバーはいません</li>}
      </ul>
    </div>
  );
}`,zh:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
  const people = ["林 晓雯", "陈 宇", "赵 一帆", "王 思远", "周 可欣", "吴 磊"];
  const [query, setQuery] = useState("");
  const found = people.filter((name) => name.includes(query.trim()));
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="搜索成员"
        placeholder="按姓名搜索"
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
        {found.length === 0 && <li>没有符合的成员</li>}
      </ul>
    </div>
  );
}`,en:`import { useState } from "react";
import { SearchField } from "./ui/search-field";

export function FindingAPerson() {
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
  return (
    <div style={{ width: 360 }}>
      <SearchField
        label="Search members"
        placeholder="Search by name"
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
        {found.length === 0 && <li>No such member</li>}
      </ul>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:_})]})}export{v as default,d as meta};