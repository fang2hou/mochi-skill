import{t as e}from"./letter-b-CTxPbIdf.js";import{t}from"./building-complex--7mHQLG7.js";import{t as n}from"./italic-F_1S1xYt.js";import{Bs as r,ai as i,g as a,gl as o,h as s,jc as c,si as l,vl as u,yl as d}from"./index-Cam3-4Um.js";import{t as f}from"./strikethrough-CVAoCk3z.js";import{t as p}from"./underline-DmziPbSF.js";import{t as m}from"./user-round-Bf1qwkYj.js";import{t as h}from"./toggle-IUVYl2Bd.js";import{t as g}from"./toggle-group-DrgtbbN0.js";var _={name:`package`,size:24,node:[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]};_.node;var v=o(_),y=d(u(),1),b=c(),x={title:{ja:`トグルグループ`,zh:`切换组`,en:`Toggle group`},group:`inputs`,order:17},S=i({ja:{basic:`基本`,basicNote:`選べるのは一つだけ。もう一度押すと解除されます。`,several:`いくつも選ぶ`,withCount:`件数付き`,withIcon:`アイコン付き`,joined:`一つの地に並べる`,joinedNote:`joined で、ボタンを一つの地の上に置きます。`,scene:`文字の書式を選ぶ`,kind:`種類`,customer:`お客様`,product:`製品`,person:`人物`,term:`用語`,format:`文字の書式`,bold:`太字`,italic:`斜体`,underline:`下線`,strike:`取り消し線`,sentence:`選んだ書式がこの文に付きます。`,disabled:`無効`},zh:{basic:`基本用法`,basicNote:`只能选一个，再点一次就取消。`,several:`多选`,withCount:`带数量`,withIcon:`带图标`,joined:`连成一组`,joinedNote:`加上 joined，几个按钮放在同一块底上。`,scene:`设置文字格式`,kind:`种类`,customer:`客户`,product:`产品`,person:`人物`,term:`术语`,format:`文字格式`,bold:`粗体`,italic:`斜体`,underline:`下划线`,strike:`删除线`,sentence:`选中的格式会用在这句话上。`,disabled:`禁用`},en:{basic:`Basic`,basicNote:`One at a time; press it again to clear it.`,several:`Several at once`,withCount:`With counts`,withIcon:`With icons`,joined:`On one ground`,joinedNote:`With joined the buttons share one ground.`,scene:`Styling a sentence`,kind:`Kind`,customer:`Customers`,product:`Products`,person:`People`,term:`Terms`,format:`Text style`,bold:`Bold`,italic:`Italic`,underline:`Underline`,strike:`Strikethrough`,sentence:`This sentence takes the styles you choose.`,disabled:`Disabled`}});function C(){let e=l(S);return(0,b.jsxs)(g,{label:e.kind,defaultValue:[`customer`],children:[(0,b.jsx)(h,{value:`customer`,children:e.customer}),(0,b.jsx)(h,{value:`product`,children:e.product}),(0,b.jsx)(h,{value:`person`,children:e.person})]})}function w(){let e=l(S),[t,n]=(0,y.useState)([`customer`,`person`]);return(0,b.jsxs)(g,{label:e.kind,multiple:!0,value:t,onValueChange:n,children:[(0,b.jsx)(h,{value:`customer`,children:e.customer}),(0,b.jsx)(h,{value:`product`,children:e.product}),(0,b.jsx)(h,{value:`person`,children:e.person}),(0,b.jsx)(h,{value:`term`,children:e.term})]})}function T(){let e=l(S);return(0,b.jsxs)(g,{label:e.kind,defaultValue:[`product`],children:[(0,b.jsx)(h,{value:`customer`,leading:(0,b.jsx)(r,{icon:t}),children:e.customer}),(0,b.jsx)(h,{value:`product`,leading:(0,b.jsx)(r,{icon:v}),children:e.product}),(0,b.jsx)(h,{value:`person`,leading:(0,b.jsx)(r,{icon:m}),children:e.person})]})}function E(){let e=l(S);return(0,b.jsxs)(g,{label:e.kind,multiple:!0,defaultValue:[`customer`],children:[(0,b.jsx)(h,{value:`customer`,size:`small`,count:12,children:e.customer}),(0,b.jsx)(h,{value:`product`,size:`small`,count:8,children:e.product}),(0,b.jsx)(h,{value:`person`,size:`small`,count:21,children:e.person})]})}function D(){let t=l(S);return(0,b.jsxs)(g,{label:t.format,joined:!0,multiple:!0,defaultValue:[`bold`],children:[(0,b.jsx)(h,{value:`bold`,label:t.bold,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:e})}),(0,b.jsx)(h,{value:`italic`,label:t.italic,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:n})}),(0,b.jsx)(h,{value:`underline`,label:t.underline,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:p})})]})}function O(){let e=l(S);return(0,b.jsxs)(g,{label:e.kind,disabled:!0,defaultValue:[`product`],children:[(0,b.jsx)(h,{value:`customer`,children:e.customer}),(0,b.jsx)(h,{value:`product`,children:e.product}),(0,b.jsx)(h,{value:`person`,children:e.person})]})}function k(){let t=l(S),[i,a]=(0,y.useState)([`bold`]),o=[i.includes(`underline`)&&`underline`,i.includes(`strike`)&&`line-through`].filter(Boolean);return(0,b.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,justifyItems:`center`},children:[(0,b.jsxs)(g,{label:t.format,joined:!0,multiple:!0,value:i,onValueChange:a,children:[(0,b.jsx)(h,{value:`bold`,label:t.bold,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:e})}),(0,b.jsx)(h,{value:`italic`,label:t.italic,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:n})}),(0,b.jsx)(h,{value:`underline`,label:t.underline,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:p})}),(0,b.jsx)(h,{value:`strike`,label:t.strike,tone:`plain`,size:`compact`,children:(0,b.jsx)(r,{icon:f})})]}),(0,b.jsx)(`p`,{style:{margin:0,fontWeight:i.includes(`bold`)?700:void 0,fontStyle:i.includes(`italic`)?`italic`:void 0,textDecoration:o.join(` `)||void 0},children:t.sentence})]})}function A(){let e=l(S);return(0,b.jsxs)(a,{children:[(0,b.jsx)(s,{id:`basic`,code:{ja:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Basic() {
  return (
    <ToggleGroup label="種類" defaultValue={["customer"]}>
      <Toggle value="customer">お客様</Toggle>
      <Toggle value="product">製品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Basic() {
  return (
    <ToggleGroup label="种类" defaultValue={["customer"]}>
      <Toggle value="customer">客户</Toggle>
      <Toggle value="product">产品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,en:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Basic() {
  return (
    <ToggleGroup label="Kind" defaultValue={["customer"]}>
      <Toggle value="customer">Customers</Toggle>
      <Toggle value="product">Products</Toggle>
      <Toggle value="person">People</Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`toggle`],packages:[]},title:e.basic,note:e.basicNote,of:C}),(0,b.jsx)(s,{id:`several`,code:{ja:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="種類" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">お客様</Toggle>
      <Toggle value="product">製品</Toggle>
      <Toggle value="person">人物</Toggle>
      <Toggle value="term">用語</Toggle>
    </ToggleGroup>
  );
}`,zh:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="种类" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">客户</Toggle>
      <Toggle value="product">产品</Toggle>
      <Toggle value="person">人物</Toggle>
      <Toggle value="term">术语</Toggle>
    </ToggleGroup>
  );
}`,en:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="Kind" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">Customers</Toggle>
      <Toggle value="product">Products</Toggle>
      <Toggle value="person">People</Toggle>
      <Toggle value="term">Terms</Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`toggle`],packages:[]},title:e.several,of:w}),(0,b.jsx)(s,{id:`with-icon`,code:{ja:`import { Building2, Package, UserRound } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithIcon() {
  return (
    <ToggleGroup label="種類" defaultValue={["product"]}>
      <Toggle value="customer" leading={<Icon icon={Building2} />}>
        お客様
      </Toggle>
      <Toggle value="product" leading={<Icon icon={Package} />}>
        製品
      </Toggle>
      <Toggle value="person" leading={<Icon icon={UserRound} />}>
        人物
      </Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Building2, Package, UserRound } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithIcon() {
  return (
    <ToggleGroup label="种类" defaultValue={["product"]}>
      <Toggle value="customer" leading={<Icon icon={Building2} />}>
        客户
      </Toggle>
      <Toggle value="product" leading={<Icon icon={Package} />}>
        产品
      </Toggle>
      <Toggle value="person" leading={<Icon icon={UserRound} />}>
        人物
      </Toggle>
    </ToggleGroup>
  );
}`,en:`import { Building2, Package, UserRound } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithIcon() {
  return (
    <ToggleGroup label="Kind" defaultValue={["product"]}>
      <Toggle value="customer" leading={<Icon icon={Building2} />}>
        Customers
      </Toggle>
      <Toggle value="product" leading={<Icon icon={Package} />}>
        Products
      </Toggle>
      <Toggle value="person" leading={<Icon icon={UserRound} />}>
        People
      </Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`icon`,`toggle`],packages:[]},title:e.withIcon,of:T}),(0,b.jsx)(s,{id:`with-count`,code:{ja:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithCount() {
  return (
    <ToggleGroup label="種類" multiple defaultValue={["customer"]}>
      <Toggle value="customer" size="small" count={12}>
        お客様
      </Toggle>
      <Toggle value="product" size="small" count={8}>
        製品
      </Toggle>
      <Toggle value="person" size="small" count={21}>
        人物
      </Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithCount() {
  return (
    <ToggleGroup label="种类" multiple defaultValue={["customer"]}>
      <Toggle value="customer" size="small" count={12}>
        客户
      </Toggle>
      <Toggle value="product" size="small" count={8}>
        产品
      </Toggle>
      <Toggle value="person" size="small" count={21}>
        人物
      </Toggle>
    </ToggleGroup>
  );
}`,en:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function WithCount() {
  return (
    <ToggleGroup label="Kind" multiple defaultValue={["customer"]}>
      <Toggle value="customer" size="small" count={12}>
        Customers
      </Toggle>
      <Toggle value="product" size="small" count={8}>
        Products
      </Toggle>
      <Toggle value="person" size="small" count={21}>
        People
      </Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`toggle`],packages:[]},title:e.withCount,of:E}),(0,b.jsx)(s,{id:`joined`,code:{ja:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Joined() {
  return (
    <ToggleGroup label="文字の書式" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="太字" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="斜体" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="下線" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Joined() {
  return (
    <ToggleGroup label="文字格式" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="粗体" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="斜体" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="下划线" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,en:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Joined() {
  return (
    <ToggleGroup label="Text style" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="Bold" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="Italic" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="Underline" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`icon`,`toggle`],packages:[]},title:e.joined,note:e.joinedNote,of:D}),(0,b.jsx)(s,{id:`disabled`,code:{ja:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Disabled() {
  return (
    <ToggleGroup label="種類" disabled defaultValue={["product"]}>
      <Toggle value="customer">お客様</Toggle>
      <Toggle value="product">製品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,zh:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Disabled() {
  return (
    <ToggleGroup label="种类" disabled defaultValue={["product"]}>
      <Toggle value="customer">客户</Toggle>
      <Toggle value="product">产品</Toggle>
      <Toggle value="person">人物</Toggle>
    </ToggleGroup>
  );
}`,en:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function Disabled() {
  return (
    <ToggleGroup label="Kind" disabled defaultValue={["product"]}>
      <Toggle value="customer">Customers</Toggle>
      <Toggle value="product">Products</Toggle>
      <Toggle value="person">People</Toggle>
    </ToggleGroup>
  );
}`},needs:{parts:[`toggle`],packages:[]},title:e.disabled,of:O}),(0,b.jsx)(s,{id:`styled-sentence`,code:{ja:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="文字の書式"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="太字" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="斜体" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="下線" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="取り消し線" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        選んだ書式がこの文に付きます。
      </p>
    </div>
  );
}`,zh:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="文字格式"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="粗体" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="斜体" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="下划线" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="删除线" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        选中的格式会用在这句话上。
      </p>
    </div>
  );
}`,en:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="Text style"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="Bold" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="Italic" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="Underline" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle
          value="strike"
          label="Strikethrough"
          tone="plain"
          size="compact"
        >
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        This sentence takes the styles you choose.
      </p>
    </div>
  );
}`},needs:{parts:[`icon`,`toggle`],packages:[]},title:e.scene,of:k})]})}export{A as default,x as meta};