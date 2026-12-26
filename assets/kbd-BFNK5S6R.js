import{Gc as e,Kc as t,ci as n,dc as r,fc as i,mr as a,oi as o,pr as s,uc as c}from"./index-D9v0Er-k.js";var l=t(e(),1),u=c(),d={mod:{apple:`⌘`,other:`Ctrl`,appleSpoken:`Command`},shift:{apple:`⇧`,other:`Shift`,appleSpoken:`Shift`},alt:{apple:`⌥`,other:`Alt`,appleSpoken:`Option`},ctrl:{apple:`⌃`,other:`Ctrl`,appleSpoken:`Control`},enter:{apple:`⏎`,other:`Enter`,appleSpoken:`Enter`},backspace:{apple:`⌫`,other:`Backspace`,appleSpoken:`Delete`},escape:{apple:`esc`,other:`Esc`,appleSpoken:`Escape`},tab:{apple:`⇥`,other:`Tab`,appleSpoken:`Tab`},up:{apple:`↑`,other:`↑`},down:{apple:`↓`,other:`↓`},left:{apple:`←`,other:`←`},right:{apple:`→`,other:`→`}},f=()=>()=>void 0,p=()=>/mac|iphone|ipad/i.test(navigator.userAgent);function m({render:e=(0,u.jsx)(`kbd`,{}),...t}){return i(`span`,`ui-kbd`,{...t,render:e})}function h({keys:e,className:t,...n}){let a=(0,l.useSyncExternalStore)(f,p,()=>!1),o=e.map(e=>{let t=d[e.toLowerCase()];if(t===void 0){let t=e.length===1?e.toUpperCase():e;return{key:e,label:t,spoken:t}}let n=a?t.apple:t.other;return{key:e,label:n,spoken:a&&t.appleSpoken||n}}),s={...n,children:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`span`,{className:`ui-shortcut__spoken`,children:o.map(({spoken:e})=>e).join(` `)}),o.map(({key:e,label:t})=>(0,u.jsx)(m,{"aria-hidden":!0,children:t},e))]})};return i(`span`,r(`ui-shortcut`,t),s)}var g={title:{ja:`キー表記`,zh:`按键`,en:`Keyboard key`},group:`display`,order:8},_=o({ja:{one:`キー一つ`,scene:`ショートカット`,sceneNote:`mod は、Apple の機器では ⌘、ほかでは Ctrl になります。`,open:`検索を開く`,undo:`元に戻す`,redo:`やり直す`,up:`段落を上へ移動`,close:`閉じる`},zh:{one:`单个按键`,scene:`快捷键`,sceneNote:`mod 在 Apple 设备上是 ⌘，在其他系统上是 Ctrl。`,open:`打开搜索`,undo:`撤销`,redo:`重做`,up:`段落上移`,close:`关闭`},en:{one:`A single key`,scene:`Shortcuts`,sceneNote:`mod is ⌘ on Apple devices and Ctrl everywhere else.`,open:`Open search`,undo:`Undo`,redo:`Redo`,up:`Move paragraph up`,close:`Close`}});function v(){let e=n(_),t=[[e.open,[`mod`,`K`]],[e.undo,[`mod`,`Z`]],[e.redo,[`mod`,`shift`,`Z`]],[e.up,[`alt`,`up`]],[e.close,[`escape`]]];return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(a,{title:e.one,props:[`Kbd`],code:{ja:`import { Kbd } from "./ui/kbd";

{["A", "7", "/", "Esc", "Enter", "Space"].map((key) => (
  <Kbd key={key}>{key}</Kbd>
))}`,zh:`import { Kbd } from "./ui/kbd";

{["A", "7", "/", "Esc", "Enter", "Space"].map((key) => (
  <Kbd key={key}>{key}</Kbd>
))}`,en:`import { Kbd } from "./ui/kbd";

{["A", "7", "/", "Esc", "Enter", "Space"].map((key) => (
  <Kbd key={key}>{key}</Kbd>
))}`},children:(0,u.jsx)(s,{children:[`A`,`7`,`/`,`Esc`,`Enter`,`Space`].map(e=>(0,u.jsx)(m,{children:e},e))})}),(0,u.jsx)(a,{title:e.scene,props:[`Shortcut`],note:e.sceneNote,code:{ja:`import { Shortcut } from "./ui/kbd";

const actions: readonly (readonly [string, readonly string[]])[] = [
  ["検索を開く", ["mod", "K"]],
  ["元に戻す", ["mod", "Z"]],
  ["やり直す", ["mod", "shift", "Z"]],
  ["段落を上へ移動", ["alt", "up"]],
  ["閉じる", ["escape"]],
];

<dl>
  {actions.map(([name, keys]) => (
    <div key={name}>
      <dt>{name}</dt>
      <dd>
        <Shortcut keys={keys} />
      </dd>
    </div>
  ))}
</dl>`,zh:`import { Shortcut } from "./ui/kbd";

const actions: readonly (readonly [string, readonly string[]])[] = [
  ["打开搜索", ["mod", "K"]],
  ["撤销", ["mod", "Z"]],
  ["重做", ["mod", "shift", "Z"]],
  ["段落上移", ["alt", "up"]],
  ["关闭", ["escape"]],
];

<dl>
  {actions.map(([name, keys]) => (
    <div key={name}>
      <dt>{name}</dt>
      <dd>
        <Shortcut keys={keys} />
      </dd>
    </div>
  ))}
</dl>`,en:`import { Shortcut } from "./ui/kbd";

const actions: readonly (readonly [string, readonly string[]])[] = [
  ["Open search", ["mod", "K"]],
  ["Undo", ["mod", "Z"]],
  ["Redo", ["mod", "shift", "Z"]],
  ["Move paragraph up", ["alt", "up"]],
  ["Close", ["escape"]],
];

<dl>
  {actions.map(([name, keys]) => (
    <div key={name}>
      <dt>{name}</dt>
      <dd>
        <Shortcut keys={keys} />
      </dd>
    </div>
  ))}
</dl>`},children:(0,u.jsx)(`dl`,{className:`pv-kbd-list`,children:t.map(([e,t])=>(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`dt`,{children:e}),(0,u.jsx)(`dd`,{children:(0,u.jsx)(h,{keys:t})})]},e))})})]})}export{v as default,g as meta};