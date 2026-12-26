import{t as e}from"./book-open-Dyktj30-.js";import{t}from"./calendar-DKJIZr9Y.js";import{t as n}from"./settings-Np54b-Dz.js";import{Is as r,Ps as i,Qc as a,Zc as o,ca as s,ci as c,dr as l,fc as u,fr as d,ui as f,xs as p}from"./index-ifZtnBK4.js";var m=a(o(),1),h=u(),g={title:{ja:`選択の背景`,zh:`滑动底色`,en:`Selection thumb`},group:`motion`,order:20},_=c({ja:{own:`自分で作ったボタンの列`,ownNote:`選ばれたものに data-selected を付けると、背景が自分で見つけて滑ります。`,across:`画面をまたぐ`,acrossNote:`画面ごとに別の列があっても、同じ名前の group どうしで背景を引き継ぎます。`,none:`何も選ばない`,switch:`画面の切り替え`,meetings:`会議`,knowledge:`ナレッジ`,settings:`設定`,clear:`選択を外す`},zh:{own:`自己的一排按钮`,ownNote:`给选中的一项加上 data-selected，底色会自己找到它。`,across:`跨页面`,acrossNote:`每个页面各有一排，同名的 group 会把底色接过去。`,none:`可以什么都不选`,switch:`切换页面`,meetings:`会议`,knowledge:`知识库`,settings:`设置`,clear:`取消选择`},en:{own:`A row of your own buttons`,ownNote:`Give the chosen one data-selected and the ground finds it by itself.`,across:`Across pages`,acrossNote:`Each page has its own row; those with the same group hand the ground over.`,none:`Nothing chosen`,switch:`Switch the page`,meetings:`Meetings`,knowledge:`Knowledge`,settings:`Settings`,clear:`Clear the choice`}}),v={"--holder-height":`40px`,"--holder-radius":`var(--radius-button-group)`,"--segment-radius":`var(--inner-radius)`,position:`relative`,isolation:`isolate`,display:`flex`,flexWrap:`wrap`,gap:`var(--control-gap)`,padding:`var(--space-2)`,borderRadius:`var(--holder-corner)`,cornerShape:`squircle`,background:`var(--color-track)`};function y({icon:e,name:t,selected:n,onSelect:i}){return(0,h.jsxs)(`button`,{type:`button`,className:`ui-hover-fade ${r}`,"data-selected":n||void 0,"aria-current":n?`page`:void 0,onClick:i,style:{position:`relative`,display:`flex`,alignItems:`center`,gap:`var(--space-3)`,height:32,padding:`0 var(--space-7)`,border:0,borderRadius:`var(--inner-radius)`,cornerShape:`squircle`,background:`none`,color:`var(--ground-ink, var(--color-text-2))`,fontWeight:n?700:500,cursor:`pointer`},children:[(0,h.jsx)(p,{icon:e}),(0,h.jsx)(`span`,{className:`ui-bold-room`,"data-text":t,children:t})]})}function b(){let r=f(_),[i,a]=(0,m.useState)(`meetings`);return(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":r.switch,children:[(0,h.jsx)(s,{}),(0,h.jsx)(y,{icon:t,name:r.meetings,selected:i===`meetings`,onSelect:()=>a(`meetings`)}),(0,h.jsx)(y,{icon:e,name:r.knowledge,selected:i===`knowledge`,onSelect:()=>a(`knowledge`)}),(0,h.jsx)(y,{icon:n,name:r.settings,selected:i===`settings`,onSelect:()=>a(`settings`)})]})}function x({place:r,onPlace:i}){let a=f(_);return(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":a.switch,children:[(0,h.jsx)(s,{group:`pages`}),(0,h.jsx)(y,{icon:t,name:a.meetings,selected:r===`meetings`,onSelect:()=>i(`meetings`)}),(0,h.jsx)(y,{icon:e,name:a.knowledge,selected:r===`knowledge`,onSelect:()=>i(`knowledge`)}),(0,h.jsx)(y,{icon:n,name:a.settings,selected:r===`settings`,onSelect:()=>i(`settings`)})]})}function S(){let[e,t]=(0,m.useState)(`meetings`);return(0,h.jsx)(x,{place:e,onPlace:t},e)}function C(){let r=f(_),[a,o]=(0,m.useState)();return(0,h.jsxs)(`div`,{style:{display:`grid`,justifyItems:`start`,gap:`var(--space-5)`},children:[(0,h.jsxs)(`nav`,{className:`ui-holder`,style:v,"aria-label":r.switch,children:[(0,h.jsx)(s,{}),(0,h.jsx)(y,{icon:t,name:r.meetings,selected:a===`meetings`,onSelect:()=>o(`meetings`)}),(0,h.jsx)(y,{icon:e,name:r.knowledge,selected:a===`knowledge`,onSelect:()=>o(`knowledge`)}),(0,h.jsx)(y,{icon:n,name:r.settings,selected:a===`settings`,onSelect:()=>o(`settings`)})]}),(0,h.jsx)(i,{tone:`ghost`,size:`small`,onClick:()=>o(void 0),children:r.clear})]})}function w(){let e=f(_);return(0,h.jsxs)(d,{children:[(0,h.jsx)(l,{id:`own-row`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function OwnRow() {
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label="画面の切り替え">
      <SelectionThumb />
      <Item
        icon={Calendar}
        name="会議"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="ナレッジ"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="設定"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function OwnRow() {
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label="切换页面">
      <SelectionThumb />
      <Item
        icon={Calendar}
        name="会议"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="知识库"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="设置"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function OwnRow() {
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label="Switch the page">
      <SelectionThumb />
      <Item
        icon={Calendar}
        name="Meetings"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="Knowledge"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="Settings"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`},needs:{parts:[`icon`],packages:[]},title:e.own,note:e.ownNote,of:b}),(0,h.jsx)(l,{id:`across-pages`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  return (
    <nav className="ui-holder" style={track} aria-label="画面の切り替え">
      <SelectionThumb group="pages" />
      <Item
        icon={Calendar}
        name="会議"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="ナレッジ"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="設定"
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

export function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  return (
    <nav className="ui-holder" style={track} aria-label="切换页面">
      <SelectionThumb group="pages" />
      <Item
        icon={Calendar}
        name="会议"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="知识库"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="设置"
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

export function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  return (
    <nav className="ui-holder" style={track} aria-label="Switch the page">
      <SelectionThumb group="pages" />
      <Item
        icon={Calendar}
        name="Meetings"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="Knowledge"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="Settings"
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

export function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}`},needs:{parts:[`icon`],packages:[]},title:e.across,note:e.acrossNote,of:S}),(0,h.jsx)(l,{id:`nothing-chosen`,code:{ja:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function NothingChosen() {
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label="画面の切り替え">
        <SelectionThumb />
        <Item
          icon={Calendar}
          name="会議"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="ナレッジ"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="設定"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        選択を外す
      </Button>
    </div>
  );
}`,zh:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function NothingChosen() {
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label="切换页面">
        <SelectionThumb />
        <Item
          icon={Calendar}
          name="会议"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="知识库"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="设置"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        取消选择
      </Button>
    </div>
  );
}`,en:`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionThumb } from "./ui/selection-thumb";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function NothingChosen() {
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label="Switch the page">
        <SelectionThumb />
        <Item
          icon={Calendar}
          name="Meetings"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="Knowledge"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="Settings"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        Clear the choice
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.none,of:C})]})}export{w as default,g as meta};