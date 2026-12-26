import{Qc as e,Zc as t,ci as n,dr as r,fc as i,fr as a,mc as o,pc as s,ui as c}from"./index-Bz7w2ZOD.js";var l=e(t(),1),u=i(),d={mod:{apple:`⌘`,other:`Ctrl`,appleSpoken:`Command`},shift:{apple:`⇧`,other:`Shift`,appleSpoken:`Shift`},alt:{apple:`⌥`,other:`Alt`,appleSpoken:`Option`},ctrl:{apple:`⌃`,other:`Ctrl`,appleSpoken:`Control`},enter:{apple:`⏎`,other:`Enter`,appleSpoken:`Enter`},backspace:{apple:`⌫`,other:`Backspace`,appleSpoken:`Delete`},escape:{apple:`esc`,other:`Esc`,appleSpoken:`Escape`},tab:{apple:`⇥`,other:`Tab`,appleSpoken:`Tab`},up:{apple:`↑`,other:`↑`},down:{apple:`↓`,other:`↓`},left:{apple:`←`,other:`←`},right:{apple:`→`,other:`→`}},f=()=>()=>void 0,p=()=>/mac|iphone|ipad/i.test(navigator.userAgent);function m({render:e=(0,u.jsx)(`kbd`,{}),...t}){return o(`span`,`ui-kbd ui-word`,{...t,render:e})}function h({keys:e,className:t,...n}){let r=(0,l.useSyncExternalStore)(f,p,()=>!1),i=e.map(e=>{let t=d[e.toLowerCase()];if(t===void 0){let t=e.length===1?e.toUpperCase():e;return{key:e,label:t,spoken:t}}let n=r?t.apple:t.other;return{key:e,label:n,spoken:r&&t.appleSpoken||n}}),a={...n,children:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`span`,{className:`ui-shortcut__spoken ui-chrome`,children:i.map(({spoken:e})=>e).join(` `)}),i.map(({key:e,label:t})=>(0,u.jsx)(m,{"aria-hidden":!0,children:t},e))]})};return o(`span`,s(`ui-shortcut`,t),a)}var g={title:{ja:`キー表記`,zh:`按键`,en:`Keyboard key`},group:`display`,order:8},_=n({ja:{basic:`基本`,combined:`組み合わせ`,one:`キー一つ`,scene:`ショートカット`,sceneNote:`mod は、Apple の機器では ⌘、ほかでは Ctrl になります。`,open:`検索を開く`,undo:`元に戻す`,redo:`やり直す`,up:`段落を上へ移動`,close:`閉じる`},zh:{basic:`基本用法`,combined:`组合键`,one:`单个按键`,scene:`快捷键`,sceneNote:`mod 在 Apple 设备上是 ⌘，在其他系统上是 Ctrl。`,open:`打开搜索`,undo:`撤销`,redo:`重做`,up:`段落上移`,close:`关闭`},en:{basic:`Basic`,combined:`Keys together`,one:`A single key`,scene:`Shortcuts`,sceneNote:`mod is ⌘ on Apple devices and Ctrl everywhere else.`,open:`Open search`,undo:`Undo`,redo:`Redo`,up:`Move paragraph up`,close:`Close`}});function v(){return(0,u.jsx)(m,{children:`Enter`})}function y(){return(0,u.jsxs)(`div`,{style:{display:`flex`,gap:`var(--group-gap)`},children:[(0,u.jsx)(m,{children:`A`}),(0,u.jsx)(m,{children:`7`}),(0,u.jsx)(m,{children:`/`}),(0,u.jsx)(m,{children:`Esc`}),(0,u.jsx)(m,{children:`Enter`}),(0,u.jsx)(m,{children:`Space`})]})}function b(){return(0,u.jsx)(h,{keys:[`mod`,`shift`,`Z`]})}function x({name:e,keys:t}){return(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,height:36},children:[(0,u.jsx)(`dt`,{children:e}),(0,u.jsx)(`dd`,{style:{display:`flex`,margin:0},children:(0,u.jsx)(h,{keys:t})})]})}function S(){let e=c(_);return(0,u.jsxs)(`dl`,{style:{width:320,margin:0},children:[(0,u.jsx)(x,{name:e.open,keys:[`mod`,`K`]}),(0,u.jsx)(x,{name:e.undo,keys:[`mod`,`Z`]}),(0,u.jsx)(x,{name:e.redo,keys:[`mod`,`shift`,`Z`]}),(0,u.jsx)(x,{name:e.up,keys:[`alt`,`up`]}),(0,u.jsx)(x,{name:e.close,keys:[`escape`]})]})}function C(){let e=c(_);return(0,u.jsxs)(a,{children:[(0,u.jsx)(r,{id:`basic`,code:{ja:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,zh:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`,en:`import { Kbd } from "./ui/kbd";

export function Basic() {
  return <Kbd>Enter</Kbd>;
}`},needs:{parts:[],packages:[]},title:e.basic,of:v}),(0,u.jsx)(r,{id:`single-keys`,code:{ja:`import { Kbd } from "./ui/kbd";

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
}`},needs:{parts:[],packages:[]},title:e.one,of:y}),(0,u.jsx)(r,{id:`combined`,code:{ja:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,zh:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`,en:`import { Shortcut } from "./ui/kbd";

export function Combined() {
  return <Shortcut keys={["mod", "shift", "Z"]} />;
}`},needs:{parts:[],packages:[]},title:e.combined,note:e.sceneNote,of:b}),(0,u.jsx)(r,{id:`shortcut-list`,code:{ja:`import { Shortcut } from "./ui/kbd";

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
}`},needs:{parts:[],packages:[]},title:e.scene,of:S})]})}export{C as default,g as meta};