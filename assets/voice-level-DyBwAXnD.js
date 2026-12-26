import{$c as e,Qc as t,b as n,ci as r,dr as i,fr as a,pc as o,pr as s,ui as c}from"./index-BarDOCiV.js";import{t as l}from"./toggle-pAostxUf.js";import{t as u}from"./voice-level-D_fu-qPG.js";var d=e(t(),1),f=o(),p={title:{ja:`声の大きさ`,zh:`音量波形`,en:`Voice level`},group:`agents`,order:22},m=r({ja:{basic:`基本`,silent:`無音`,quiet:`小さな声`,loud:`大きな声`,slider:`値を変える`,scene:`声に合わせて動く`,sceneNote:`声は中央から外へ広がります。黙っている間は点のまま動きません。動きを減らす設定では、1本の棒になります。`,speak:`話す`,states:`大きさ`,level:`声の大きさ`},zh:{basic:`基本用法`,silent:`静音时`,quiet:`小声`,loud:`大声`,slider:`改变数值`,scene:`随声音起伏`,sceneNote:`声音从中间向两边传开，没人说话时只是一排静止的点。开启减弱动态效果后，会变成一根横条。`,speak:`说话`,states:`音量`,level:`音量`},en:{basic:`Basic`,silent:`Silence`,quiet:`A quiet voice`,loud:`A loud voice`,slider:`Changing the value`,scene:`Moves with a voice`,sceneNote:`The voice spreads from the middle, and the points stand still while nobody speaks. Under reduced motion it is one plain bar.`,speak:`Speak`,states:`Level`,level:`Level`}});function h(){return(0,f.jsx)(u,{level:.6,style:{width:160}})}function g(){return(0,f.jsx)(s,{by:`level`,children:(0,f.jsx)(u,{level:0,style:{width:160}})})}function _(){return(0,f.jsx)(s,{by:`level`,children:(0,f.jsx)(u,{level:.3,style:{width:160}})})}function v(){return(0,f.jsx)(s,{by:`level`,children:(0,f.jsx)(u,{level:1,style:{width:160}})})}function y(){let e=c(m),[t,r]=(0,d.useState)(.6);return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:320},children:[(0,f.jsx)(u,{level:t,style:{width:160}}),(0,f.jsx)(n,{label:e.level,showValue:!0,min:0,max:1,step:.05,value:t,onValueChange:r,style:{width:`100%`}})]})}function b(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}function x(){let e=c(m),[t,n]=(0,d.useState)(!0);return(0,f.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,f.jsx)(u,{level:()=>t?b():0,style:{width:160}}),(0,f.jsx)(l,{pressed:t,onPressedChange:n,children:e.speak})]})}function S(){let e=c(m);return(0,f.jsxs)(a,{children:[(0,f.jsx)(i,{id:`basic`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:h}),(0,f.jsx)(i,{id:`silent`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0} style={{ width: 160 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.silent,of:g}),(0,f.jsx)(i,{id:`quiet`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0.3} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={0.3} style={{ width: 160 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.quiet,of:_}),(0,f.jsx)(i,{id:`loud`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={1} style={{ width: 160 }} />
    </div>
  );
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={1} style={{ width: 160 }} />
    </div>
  );
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceLevel level={1} style={{ width: 160 }} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.loud,of:v}),(0,f.jsx)(i,{id:`with-slider`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <VoiceLevel level={level} style={{ width: 160 }} />
      <Slider
        label="声の大きさ"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <VoiceLevel level={level} style={{ width: 160 }} />
      <Slider
        label="音量"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

export function WithSlider() {
  const [level, setLevel] = useState(0.6);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <VoiceLevel level={level} style={{ width: 160 }} />
      <Slider
        label="Level"
        showValue
        min={0}
        max={1}
        step={0.05}
        value={level}
        onValueChange={setLevel}
        style={{ width: "100%" }}
      />
    </div>
  );
}`},needs:{parts:[`slider`],packages:[]},title:e.slider,of:y}),(0,f.jsx)(i,{id:`speaking`,code:{ja:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <VoiceLevel
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        話す
      </Toggle>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <VoiceLevel
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        说话
      </Toggle>
    </div>
  );
}`,en:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

export function Speaking() {
  const [speaks, setSpeaks] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <VoiceLevel
        level={() => (speaks ? murmur() : 0)}
        style={{ width: 160 }}
      />
      <Toggle pressed={speaks} onPressedChange={setSpeaks}>
        Speak
      </Toggle>
    </div>
  );
}`},needs:{parts:[`toggle`],packages:[]},title:e.scene,note:e.sceneNote,of:x})]})}export{S as default,p as meta};