import{Gc as e,Kc as t,ci as n,ia as r,mr as i,oi as a,pr as o,uc as s}from"./index-D9v0Er-k.js";import{t as c}from"./voice-face-DEw6oGMQ.js";import{n as l}from"./voice-script-Cn3_EjS3.js";var u=t(e(),1),d=s(),f={title:{ja:`声の顔`,zh:`语音形象`,en:`Voice face`},group:`agents`,order:23},p=a({ja:{scene:`聞く、考える、話す`,sceneNote:`白く背を伸ばしているときは聞き、上を見ているときは考え、きなこ色で口があるときは話しています。`,connecting:`接続中`,listening:`聞く`,thinking:`考える`,speaking:`話す`,states:`状態`,muted:`ミュート中`,sizes:`大きさ`},zh:{scene:`听、想、说`,sceneNote:`洁白挺立时在听，抬眼向上时在想，裹上豆粉、露出嘴巴时在说。`,connecting:`连接`,listening:`听`,thinking:`想`,speaking:`说`,states:`状态`,muted:`已静音`,sizes:`大小`},en:{scene:`It listens, thinks and speaks`,sceneNote:`White and upright, it listens. Looking up, it thinks. Golden, with a mouth, it speaks.`,connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`,states:`States`,muted:`Muted`,sizes:`Sizes`}}),m=[`connecting`,`listening`,`thinking`,`speaking`],h=()=>{let e=performance.now();return e%3600<2400?l(e):0};function g(){let e=n(p),[t,a]=(0,u.useState)(`listening`);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{title:e.scene,props:[`state`,`level`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const voice = () => {
  const now = performance.now();
  return now % 3600 < 2400 ? murmur(now) : 0;
};

const [state, setState] = useState<VoiceState>("listening");

<div>
  <VoiceFace state={state} level={voice} />
  <SegmentedControl
    label="状態"
    value={state}
    onValueChange={setState}
    options={states.map((value) => ({ value, label: t[value] }))}
  />
</div>`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const voice = () => {
  const now = performance.now();
  return now % 3600 < 2400 ? murmur(now) : 0;
};

const [state, setState] = useState<VoiceState>("listening");

<div>
  <VoiceFace state={state} level={voice} />
  <SegmentedControl
    label="状态"
    value={state}
    onValueChange={setState}
    options={states.map((value) => ({ value, label: t[value] }))}
  />
</div>`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const voice = () => {
  const now = performance.now();
  return now % 3600 < 2400 ? murmur(now) : 0;
};

const [state, setState] = useState<VoiceState>("listening");

<div>
  <VoiceFace state={state} level={voice} />
  <SegmentedControl
    label="States"
    value={state}
    onValueChange={setState}
    options={states.map((value) => ({ value, label: t[value] }))}
  />
</div>`},children:(0,d.jsxs)(`div`,{className:`pv-voice-face`,children:[(0,d.jsx)(c,{state:t,level:h}),(0,d.jsx)(r,{label:e.states,value:t,onValueChange:a,options:m.map(t=>({value:t,label:e[t]}))})]})}),(0,d.jsxs)(i,{title:e.states,props:[`muted`],code:{ja:`import { VoiceFace } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

{states.map((each) => (
  <div key={each}>
    <span>
      <VoiceFace state={each} level={0.4} size={96} />
    </span>
  </div>
))}

  <span>
    <VoiceFace state="listening" muted size={96} />
  </span>`,zh:`import { VoiceFace } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

{states.map((each) => (
  <div key={each}>
    <span>
      <VoiceFace state={each} level={0.4} size={96} />
    </span>
  </div>
))}

  <span>
    <VoiceFace state="listening" muted size={96} />
  </span>`,en:`import { VoiceFace } from "./ui/voice-face";

const states = ["connecting", "listening", "thinking", "speaking"] as const;

{states.map((each) => (
  <div key={each}>
    <span>
      <VoiceFace state={each} level={0.4} size={96} />
    </span>
  </div>
))}

  <span>
    <VoiceFace state="listening" muted size={96} />
  </span>`},children:[m.map(e=>(0,d.jsx)(o,{name:e,children:(0,d.jsx)(`span`,{className:`pv-voice-face-room`,children:(0,d.jsx)(c,{state:e,level:.4,size:96})})},e)),(0,d.jsx)(o,{name:`muted`,label:e.muted,children:(0,d.jsx)(`span`,{className:`pv-voice-face-room`,children:(0,d.jsx)(c,{state:`listening`,muted:!0,size:96})})})]}),(0,d.jsx)(i,{title:e.sizes,props:[`size`],code:{ja:`import { VoiceFace } from "./ui/voice-face";

{[40, 72, 140].map((size) => (
  <div key={size}>
    <span>
      <VoiceFace state="speaking" level={0.5} size={size} />
    </span>
  </div>
))}`,zh:`import { VoiceFace } from "./ui/voice-face";

{[40, 72, 140].map((size) => (
  <div key={size}>
    <span>
      <VoiceFace state="speaking" level={0.5} size={size} />
    </span>
  </div>
))}`,en:`import { VoiceFace } from "./ui/voice-face";

{[40, 72, 140].map((size) => (
  <div key={size}>
    <span>
      <VoiceFace state="speaking" level={0.5} size={size} />
    </span>
  </div>
))}`},children:[40,72,140].map(e=>(0,d.jsx)(o,{measure:`${e}px`,children:(0,d.jsx)(`span`,{className:`pv-voice-face-room`,children:(0,d.jsx)(c,{state:`speaking`,level:.5,size:e})})},e))})]})}export{g as default,f as meta};