import{t as e}from"./letter-b-NyBrLuEH.js";import{n as t,t as n}from"./strikethrough-BBHx13ac.js";import{$s as r,Ac as i,Mc as a,Nc as o,Yr as s,Zr as c,_a as l,cs as u,ec as d,ha as f,oc as p,qa as m,qs as h,rc as g,s as _}from"./index-C9-qxVSJ.js";import{n as v,t as y}from"./toggle-D-y-g7Cp.js";import{n as b}from"./ToolbarGroupContext-Bo-hD6sX.js";var x={name:`underline`,size:24,node:[[`path`,{d:`M6 4v6a6 6 0 0 0 12 0V4`,key:`9kb039`}],[`line`,{x1:`4`,x2:`20`,y1:`20`,y2:`20`,key:`nun2al`}]]};x.node;var S=i(x),C=o(a(),1),w=r(),T=C.forwardRef(function(e,t){let{defaultValue:n,disabled:r=!1,loopFocus:i=!0,onValueChange:a,orientation:o=`horizontal`,multiple:s=!1,value:c,className:u,render:d,style:_,...y}=e,x=m(!0),S=b(),T=c!==void 0||n!==void 0,E=x?.disabled||S?.disabled||r,[D,O]=l({controlled:c,default:n??p,name:`ToggleGroup`,state:`value`}),k=h((e,t,n)=>{let r;s?(r=D.slice(),t?r.push(e):r.splice(D.indexOf(e),1)):r=t?[e]:[],a?.(r,n),n.isCanceled||O(r)}),A={disabled:E,multiple:s,orientation:o},j=C.useMemo(()=>({disabled:E,setGroupValue:k,value:D,isValueInitialized:T}),[E,k,D,T]),M={role:`group`},N=g(`div`,e,{enabled:!!x,state:A,ref:t,props:[M,y]});return(0,w.jsx)(v.Provider,{value:j,children:x?N:(0,w.jsx)(f,{render:d,className:u,style:_,state:A,refs:[t],props:[M,y],loopFocus:i,enableHomeAndEndKeys:!0,orientation:o})})});function E({label:e,joined:t=!1,className:n,...r}){return(0,w.jsx)(T,{"aria-label":e,className:d(`ui-toggle-group`,t&&`ui-toggle-group--joined`,n),...r})}var D={title:{ja:`トグルグループ`,zh:`切换组`,en:`Toggle group`},group:`inputs`,order:17},O=s({ja:{kinds:`種類で絞り込む`,kindsNote:`いくつでも同時に選べます。`,kind:`種類`,customer:`お客様`,product:`製品`,person:`人物`,term:`用語`,count:e=>`${e}件`,bar:`文字の書式`,barNote:`並んだボタンを一つの地の上に置きます。`,format:`文字の書式`,bold:`太字`,italic:`斜体`,underline:`下線`,strike:`取り消し線`,sentence:`選んだ書式がこの文に付きます。`,disabled:`無効`},zh:{kinds:`按种类筛选`,kindsNote:`可以同时选几个。`,kind:`种类`,customer:`客户`,product:`产品`,person:`人物`,term:`术语`,count:e=>`${e} 条`,bar:`文字格式`,barNote:`把几个按钮放在同一块底上。`,format:`文字格式`,bold:`粗体`,italic:`斜体`,underline:`下划线`,strike:`删除线`,sentence:`选中的格式会用在这句话上。`,disabled:`禁用`},en:{kinds:`Filtering by kind`,kindsNote:`Choose as many as you like.`,kind:`Kind`,customer:`Customers`,product:`Products`,person:`People`,term:`Terms`,count:e=>`${e} entries`,bar:`Text style`,barNote:`Puts the buttons on one shared ground.`,format:`Text style`,bold:`Bold`,italic:`Italic`,underline:`Underline`,strike:`Strikethrough`,sentence:`This sentence takes the styles you choose.`,disabled:`Disabled`}});function k(){let r=c(O),i=[{value:`customer`,label:r.customer,count:12},{value:`product`,label:r.product,count:8},{value:`person`,label:r.person,count:21},{value:`term`,label:r.term,count:46}],a=[{value:`bold`,label:r.bold,icon:e},{value:`italic`,label:r.italic,icon:t},{value:`underline`,label:r.underline,icon:S},{value:`strike`,label:r.strike,icon:n}],[o,s]=(0,C.useState)([`customer`]),[l,d]=(0,C.useState)([`bold`]),f=i.filter(({value:e})=>o.length===0||o.includes(e)).reduce((e,{count:t})=>e+t,0);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(_,{title:r.kinds,note:r.kindsNote,code:{ja:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "お客様", count: 12 },
  { value: "product", label: "製品", count: 8 },
  { value: "person", label: "人物", count: 21 },
  { value: "term", label: "用語", count: 46 },
];
const [chosen, setChosen] = useState<string[]>(["customer"]);
const total = kinds
  .filter(({ value }) => chosen.length === 0 || chosen.includes(value))
  .reduce((sum, { count }) => sum + count, 0);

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
<p>{(count) => \`\${count}\\u4EF6\`(total)}</p>`,zh:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "客户", count: 12 },
  { value: "product", label: "产品", count: 8 },
  { value: "person", label: "人物", count: 21 },
  { value: "term", label: "术语", count: 46 },
];
const [chosen, setChosen] = useState<string[]>(["customer"]);
const total = kinds
  .filter(({ value }) => chosen.length === 0 || chosen.includes(value))
  .reduce((sum, { count }) => sum + count, 0);

<ToggleGroup
  label="种类"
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
<p>{(count) => \`\${count} \\u6761\`(total)}</p>`,en:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "Customers", count: 12 },
  { value: "product", label: "Products", count: 8 },
  { value: "person", label: "People", count: 21 },
  { value: "term", label: "Terms", count: 46 },
];
const [chosen, setChosen] = useState<string[]>(["customer"]);
const total = kinds
  .filter(({ value }) => chosen.length === 0 || chosen.includes(value))
  .reduce((sum, { count }) => sum + count, 0);

<ToggleGroup
  label="Kind"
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
<p>{(count) => \`\${count} entries\`(total)}</p>`},children:[(0,w.jsx)(E,{label:r.kind,multiple:!0,value:o,onValueChange:s,children:i.map(({value:e,label:t,count:n})=>(0,w.jsx)(y,{value:e,size:`small`,count:n,children:t},e))}),(0,w.jsx)(`p`,{className:`pv-toggle-group__sum ui-tabular`,children:r.count(f)})]}),(0,w.jsxs)(_,{title:r.bar,props:[`joined`],note:r.barNote,code:{ja:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const marks = [
  { value: "bold", label: "太字", icon: Bold },
  { value: "italic", label: "斜体", icon: Italic },
  { value: "underline", label: "下線", icon: Underline },
  { value: "strike", label: "取り消し線", icon: Strikethrough },
];
const [style, setStyle] = useState<string[]>(["bold"]);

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
  data-bold={style.includes("bold") || undefined}
  data-italic={style.includes("italic") || undefined}
  data-underline={style.includes("underline") || undefined}
  data-strike={style.includes("strike") || undefined}
>
  選んだ書式がこの文に付きます。
</p>`,zh:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const marks = [
  { value: "bold", label: "粗体", icon: Bold },
  { value: "italic", label: "斜体", icon: Italic },
  { value: "underline", label: "下划线", icon: Underline },
  { value: "strike", label: "删除线", icon: Strikethrough },
];
const [style, setStyle] = useState<string[]>(["bold"]);

<ToggleGroup
  label="文字格式"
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
  data-bold={style.includes("bold") || undefined}
  data-italic={style.includes("italic") || undefined}
  data-underline={style.includes("underline") || undefined}
  data-strike={style.includes("strike") || undefined}
>
  选中的格式会用在这句话上。
</p>`,en:`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const marks = [
  { value: "bold", label: "Bold", icon: Bold },
  { value: "italic", label: "Italic", icon: Italic },
  { value: "underline", label: "Underline", icon: Underline },
  { value: "strike", label: "Strikethrough", icon: Strikethrough },
];
const [style, setStyle] = useState<string[]>(["bold"]);

<ToggleGroup
  label="Text style"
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
  data-bold={style.includes("bold") || undefined}
  data-italic={style.includes("italic") || undefined}
  data-underline={style.includes("underline") || undefined}
  data-strike={style.includes("strike") || undefined}
>
  This sentence takes the styles you choose.
</p>`},children:[(0,w.jsx)(E,{label:r.format,joined:!0,multiple:!0,value:l,onValueChange:d,children:a.map(({value:e,label:t,icon:n})=>(0,w.jsx)(y,{value:e,label:t,tone:`plain`,size:`compact`,children:(0,w.jsx)(u,{icon:n})},e))}),(0,w.jsx)(`p`,{className:`pv-toggle-group__text`,"data-bold":l.includes(`bold`)||void 0,"data-italic":l.includes(`italic`)||void 0,"data-underline":l.includes(`underline`)||void 0,"data-strike":l.includes(`strike`)||void 0,children:r.sentence})]}),(0,w.jsx)(_,{title:r.disabled,code:{ja:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "お客様", count: 12 },
  { value: "product", label: "製品", count: 8 },
  { value: "person", label: "人物", count: 21 },
  { value: "term", label: "用語", count: 46 },
];

<ToggleGroup label="種類" disabled defaultValue={["product"]}>
  {kinds.map(({ value, label }) => (
    <Toggle key={value} value={value} size="small">
      {label}
    </Toggle>
  ))}
</ToggleGroup>`,zh:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "客户", count: 12 },
  { value: "product", label: "产品", count: 8 },
  { value: "person", label: "人物", count: 21 },
  { value: "term", label: "术语", count: 46 },
];

<ToggleGroup label="种类" disabled defaultValue={["product"]}>
  {kinds.map(({ value, label }) => (
    <Toggle key={value} value={value} size="small">
      {label}
    </Toggle>
  ))}
</ToggleGroup>`,en:`import { Toggle } from "./ui/toggle";
import { ToggleGroup } from "./ui/toggle-group";

const kinds = [
  { value: "customer", label: "Customers", count: 12 },
  { value: "product", label: "Products", count: 8 },
  { value: "person", label: "People", count: 21 },
  { value: "term", label: "Terms", count: 46 },
];

<ToggleGroup label="Kind" disabled defaultValue={["product"]}>
  {kinds.map(({ value, label }) => (
    <Toggle key={value} value={value} size="small">
      {label}
    </Toggle>
  ))}
</ToggleGroup>`},children:(0,w.jsx)(E,{label:r.kind,disabled:!0,defaultValue:[`product`],children:i.map(({value:e,label:t})=>(0,w.jsx)(y,{value:e,size:`small`,children:t},e))})})]})}export{k as default,D as meta};