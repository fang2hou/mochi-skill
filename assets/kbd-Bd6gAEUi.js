import{n as e,t}from"./kbd-Br-huZ7r.js";import{fi as n,g as r,gc as i,h as a,ui as o}from"./index-C6A6cMvc.js";var s=i(),c={title:{ja:`キー表記`,zh:`按键`,en:`Keyboard key`},group:`display`,order:8},l=o({ja:{basic:`基本`,combined:`組み合わせ`,one:`キー一つ`,scene:`ショートカット`,sceneNote:`mod は、Apple の機器では ⌘、ほかでは Ctrl になります。`,open:`検索を開く`,undo:`元に戻す`,redo:`やり直す`,up:`段落を上へ移動`,close:`閉じる`},zh:{basic:`基本用法`,combined:`组合键`,one:`单个按键`,scene:`快捷键`,sceneNote:`mod 在 Apple 设备上是 ⌘，在其他系统上是 Ctrl。`,open:`打开搜索`,undo:`撤销`,redo:`重做`,up:`段落上移`,close:`关闭`},en:{basic:`Basic`,combined:`Keys together`,one:`A single key`,scene:`Shortcuts`,sceneNote:`mod is ⌘ on Apple devices and Ctrl everywhere else.`,open:`Open search`,undo:`Undo`,redo:`Redo`,up:`Move paragraph up`,close:`Close`}});function u(){return(0,s.jsx)(t,{children:`Enter`})}function d(){return(0,s.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,s.jsx)(t,{children:`A`}),(0,s.jsx)(t,{children:`7`}),(0,s.jsx)(t,{children:`/`}),(0,s.jsx)(t,{children:`Esc`}),(0,s.jsx)(t,{children:`Enter`}),(0,s.jsx)(t,{children:`Space`})]})}function f(){return(0,s.jsx)(e,{keys:[`mod`,`shift`,`Z`]})}function p({name:t,keys:n}){return(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,height:36},children:[(0,s.jsx)(`dt`,{children:t}),(0,s.jsx)(`dd`,{style:{display:`flex`,margin:0},children:(0,s.jsx)(e,{keys:n})})]})}function m(){let e=n(l);return(0,s.jsxs)(`dl`,{style:{width:320,margin:0},children:[(0,s.jsx)(p,{name:e.open,keys:[`mod`,`K`]}),(0,s.jsx)(p,{name:e.undo,keys:[`mod`,`Z`]}),(0,s.jsx)(p,{name:e.redo,keys:[`mod`,`shift`,`Z`]}),(0,s.jsx)(p,{name:e.up,keys:[`alt`,`up`]}),(0,s.jsx)(p,{name:e.close,keys:[`escape`]})]})}function h(){let e=n(l);return(0,s.jsxs)(r,{children:[(0,s.jsx)(a,{id:`basic`,code:{ja:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,zh:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,en:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`},needs:{parts:[],packages:[]},title:e.basic,of:u}),(0,s.jsx)(a,{id:`single-keys`,code:{ja:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,zh:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`,en:`import { Kbd } from "./ui/kbd";

export function SingleKeys() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Kbd>A</Kbd>
      <Kbd>7</Kbd>
      <Kbd>/</Kbd>
      <Kbd>Esc</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Space</Kbd>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.one,of:d}),(0,s.jsx)(a,{id:`combined`,code:{ja:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,zh:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,en:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`},needs:{parts:[],packages:[]},title:e.combined,note:e.sceneNote,of:f}),(0,s.jsx)(a,{id:`shortcut-list`,code:{ja:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="検索を開く" keys={["mod", "K"]} />
      <Row name="元に戻す" keys={["mod", "Z"]} />
      <Row name="やり直す" keys={["mod", "shift", "Z"]} />
      <Row name="段落を上へ移動" keys={["alt", "up"]} />
      <Row name="閉じる" keys={["escape"]} />
    </dl>
  );
}`,zh:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="打开搜索" keys={["mod", "K"]} />
      <Row name="撤销" keys={["mod", "Z"]} />
      <Row name="重做" keys={["mod", "shift", "Z"]} />
      <Row name="段落上移" keys={["alt", "up"]} />
      <Row name="关闭" keys={["escape"]} />
    </dl>
  );
}`,en:`import { Shortcut } from "./ui/kbd";

function Row({
  name,
  keys,
}: {
  readonly name: string;
  readonly keys: readonly string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 36,
      }}
    >
      <dt>{name}</dt>
      <dd style={{ display: "flex", margin: 0 }}>
        <Shortcut keys={keys} />
      </dd>
    </div>
  );
}

export function ShortcutList() {
  return (
    <dl style={{ width: 320, margin: 0 }}>
      <Row name="Open search" keys={["mod", "K"]} />
      <Row name="Undo" keys={["mod", "Z"]} />
      <Row name="Redo" keys={["mod", "shift", "Z"]} />
      <Row name="Move paragraph up" keys={["alt", "up"]} />
      <Row name="Close" keys={["escape"]} />
    </dl>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:m})]})}export{h as default,c as meta};