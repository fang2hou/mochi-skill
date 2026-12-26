import{t as e}from"./book-open-ITaPVi6D.js";import{t}from"./calendar-days-CfGtwkUm.js";import{t as n}from"./settings-BGPZx-lC.js";import{Gc as r,Kc as i,Ms as a,Ps as o,ci as s,mr as c,oa as l,oi as u,uc as d,ys as f}from"./index-D9v0Er-k.js";var p=i(r(),1),m=d(),h={title:{ja:`選択の背景`,zh:`滑动底色`,en:`Selection thumb`},group:`motion`,order:20},g=u({ja:{own:`自分で作ったボタンの列`,ownNote:`選ばれたものに data-selected を付けると、背景が自分で見つけて滑ります。`,across:`画面をまたぐ`,acrossNote:`画面ごとに別の列があっても、同じ名前の group どうしで背景を引き継ぎます。`,none:`何も選ばない`,switch:`画面の切り替え`,meetings:`会議`,knowledge:`ナレッジ`,settings:`設定`,clear:`選択を外す`},zh:{own:`自己的一排按钮`,ownNote:`给选中的一项加上 data-selected，底色会自己找到它。`,across:`跨页面`,acrossNote:`每个页面各有一排，同名的 group 会把底色接过去。`,none:`可以什么都不选`,switch:`切换页面`,meetings:`会议`,knowledge:`知识库`,settings:`设置`,clear:`取消选择`},en:{own:`A row of your own buttons`,ownNote:`Give the chosen one data-selected and the ground finds it by itself.`,across:`Across pages`,acrossNote:`Each page has its own row; those with the same group hand the ground over.`,none:`Nothing chosen`,switch:`Switch the page`,meetings:`Meetings`,knowledge:`Knowledge`,settings:`Settings`,clear:`Clear the choice`}});function _({place:r,onPlace:i,group:a}){let c=s(g),u=[{id:`meetings`,name:c.meetings,icon:t},{id:`knowledge`,name:c.knowledge,icon:e},{id:`settings`,name:c.settings,icon:n}];return(0,m.jsxs)(`nav`,{className:`pv-thumb-nav`,"aria-label":c.switch,children:[(0,m.jsx)(l,{group:a}),u.map(({id:e,name:t,icon:n})=>(0,m.jsxs)(`button`,{type:`button`,className:`pv-thumb-nav__item ui-hover-fade ${o}`,"data-selected":e===r||void 0,"aria-current":e===r?`page`:void 0,onClick:()=>i(e),children:[(0,m.jsx)(f,{icon:n}),(0,m.jsx)(`span`,{className:`ui-bold-room`,"data-text":t,children:t})]},e))]})}function v(){let e=s(g),[t,n]=(0,p.useState)(`meetings`),[r,i]=(0,p.useState)();return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{title:e.own,note:e.ownNote,code:{ja:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会議", icon: CalendarDays },
    { id: "knowledge", name: "ナレッジ", icon: BookOpen },
    { id: "settings", name: "設定", icon: Settings },
  ];
  return (
    <nav aria-label="画面の切り替え">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation place={place} onPlace={setPlace} />`,zh:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会议", icon: CalendarDays },
    { id: "knowledge", name: "知识库", icon: BookOpen },
    { id: "settings", name: "设置", icon: Settings },
  ];
  return (
    <nav aria-label="切换页面">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation place={place} onPlace={setPlace} />`,en:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "Meetings", icon: CalendarDays },
    { id: "knowledge", name: "Knowledge", icon: BookOpen },
    { id: "settings", name: "Settings", icon: Settings },
  ];
  return (
    <nav aria-label="Switch the page">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation place={place} onPlace={setPlace} />`},children:(0,m.jsx)(_,{place:t,onPlace:n})}),(0,m.jsx)(c,{title:e.across,props:[`group`],note:e.acrossNote,code:{ja:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会議", icon: CalendarDays },
    { id: "knowledge", name: "ナレッジ", icon: BookOpen },
    { id: "settings", name: "設定", icon: Settings },
  ];
  return (
    <nav aria-label="画面の切り替え">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation
  key={place}
  group="demo-pages"
  place={place}
  onPlace={setPlace}
/>`,zh:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会议", icon: CalendarDays },
    { id: "knowledge", name: "知识库", icon: BookOpen },
    { id: "settings", name: "设置", icon: Settings },
  ];
  return (
    <nav aria-label="切换页面">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation
  key={place}
  group="demo-pages"
  place={place}
  onPlace={setPlace}
/>`,en:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "Meetings", icon: CalendarDays },
    { id: "knowledge", name: "Knowledge", icon: BookOpen },
    { id: "settings", name: "Settings", icon: Settings },
  ];
  return (
    <nav aria-label="Switch the page">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");

<Navigation
  key={place}
  group="demo-pages"
  place={place}
  onPlace={setPlace}
/>`},children:(0,m.jsx)(_,{group:`demo-pages`,place:t,onPlace:n},t)}),(0,m.jsxs)(c,{title:e.none,code:{ja:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会議", icon: CalendarDays },
    { id: "knowledge", name: "ナレッジ", icon: BookOpen },
    { id: "settings", name: "設定", icon: Settings },
  ];
  return (
    <nav aria-label="画面の切り替え">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");
const [optional, setOptional] = useState<string>();

<Navigation place={optional} onPlace={setOptional} />
<Button
  tone="ghost"
  size="small"
  onClick={() => setOptional(undefined)}
>
  選択を外す
</Button>`,zh:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "会议", icon: CalendarDays },
    { id: "knowledge", name: "知识库", icon: BookOpen },
    { id: "settings", name: "设置", icon: Settings },
  ];
  return (
    <nav aria-label="切换页面">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");
const [optional, setOptional] = useState<string>();

<Navigation place={optional} onPlace={setOptional} />
<Button
  tone="ghost"
  size="small"
  onClick={() => setOptional(undefined)}
>
  取消选择
</Button>`,en:`import { BookOpen, CalendarDays, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

function Navigation({
  place,
  onPlace,
  group,
}: {
  readonly place: string | undefined;
  readonly onPlace: (place: string) => void;
  readonly group?: string;
}) {
  const places = [
    { id: "meetings", name: "Meetings", icon: CalendarDays },
    { id: "knowledge", name: "Knowledge", icon: BookOpen },
    { id: "settings", name: "Settings", icon: Settings },
  ];
  return (
    <nav aria-label="Switch the page">
      <SelectionThumb group={group} />
      {places.map(({ id, name, icon }) => (
        <button
          key={id}
          type="button"
          className={\`pv-thumb-nav__item ui-hover-fade \${pressClass}\`}
          data-selected={id === place || undefined}
          aria-current={id === place ? "page" : undefined}
          onClick={() => onPlace(id)}
        >
          <Icon icon={icon} />
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </nav>
  );
}

const [place, setPlace] = useState("meetings");
const [optional, setOptional] = useState<string>();

<Navigation place={optional} onPlace={setOptional} />
<Button
  tone="ghost"
  size="small"
  onClick={() => setOptional(undefined)}
>
  Clear the choice
</Button>`},children:[(0,m.jsx)(_,{place:r,onPlace:i}),(0,m.jsx)(a,{tone:`ghost`,size:`small`,className:`pv-thumb-clear`,onClick:()=>i(void 0),children:e.clear})]})]})}export{v as default,h as meta};