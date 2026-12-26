import{Gc as e,Kc as t,b as n,ci as r,cr as i,oi as a,sr as o,uc as s}from"./index-xfvUetMA.js";import{t as c}from"./toggle-CUR-RsDi.js";import{t as l}from"./voice-level-DGfuSvmF.js";var u=t(e(),1),d=s(),f={title:{ja:`声の大きさ`,zh:`音量波形`,en:`Voice level`},group:`agents`,order:22},p=a({ja:{basic:`基本`,silent:`無音`,quiet:`小さな声`,loud:`大きな声`,slider:`値を変える`,scene:`声に合わせて動く`,sceneNote:`声は中央から外へ広がります。黙っている間は点のまま動きません。動きを減らす設定では、1本の棒になります。`,speak:`話す`,states:`大きさ`,level:`声の大きさ`},zh:{basic:`基本用法`,silent:`静音时`,quiet:`小声`,loud:`大声`,slider:`改变数值`,scene:`随声音起伏`,sceneNote:`声音从中间向两边传开，没人说话时只是一排静止的点。开启减弱动态效果后，会变成一根横条。`,speak:`说话`,states:`音量`,level:`音量`},en:{basic:`Basic`,silent:`Silence`,quiet:`A quiet voice`,loud:`A loud voice`,slider:`Changing the value`,scene:`Moves with a voice`,sceneNote:`The voice spreads from the middle, and the points stand still while nobody speaks. Under reduced motion it is one plain bar.`,speak:`Speak`,states:`Level`,level:`Level`}});function m(){return(0,d.jsx)(l,{level:.6,style:{width:160}})}function h(){return(0,d.jsx)(l,{level:0,style:{width:160}})}function g(){return(0,d.jsx)(l,{level:.3,style:{width:160}})}function _(){return(0,d.jsx)(l,{level:1,style:{width:160}})}function v(){let e=r(p),[t,i]=(0,u.useState)(.6);return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:320},children:[(0,d.jsx)(l,{level:t,style:{width:160}}),(0,d.jsx)(n,{label:e.level,showValue:!0,min:0,max:1,step:.05,value:t,onValueChange:i,style:{width:`100%`}})]})}function y(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}function b(){let e=r(p),[t,n]=(0,u.useState)(!0);return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`},children:[(0,d.jsx)(l,{level:()=>t?y():0,style:{width:160}}),(0,d.jsx)(c,{pressed:t,onPressedChange:n,children:e.speak})]})}function x(){let e=r(p);return(0,d.jsxs)(i,{children:[(0,d.jsx)(o,{id:`basic`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Basic() {
  return <VoiceLevel level={0.6} style={{ width: 160 }} />;
}`},needs:[],title:e.basic,of:m}),(0,d.jsx)(o,{id:`silent`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return <VoiceLevel level={0} style={{ width: 160 }} />;
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return <VoiceLevel level={0} style={{ width: 160 }} />;
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Silent() {
  return <VoiceLevel level={0} style={{ width: 160 }} />;
}`},needs:[],title:e.silent,of:h}),(0,d.jsx)(o,{id:`quiet`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return <VoiceLevel level={0.3} style={{ width: 160 }} />;
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return <VoiceLevel level={0.3} style={{ width: 160 }} />;
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Quiet() {
  return <VoiceLevel level={0.3} style={{ width: 160 }} />;
}`},needs:[],title:e.quiet,of:g}),(0,d.jsx)(o,{id:`loud`,code:{ja:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return <VoiceLevel level={1} style={{ width: 160 }} />;
}`,zh:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return <VoiceLevel level={1} style={{ width: 160 }} />;
}`,en:`import { VoiceLevel } from "./ui/voice-level";

export function Loud() {
  return <VoiceLevel level={1} style={{ width: 160 }} />;
}`},needs:[],title:e.loud,of:_}),(0,d.jsx)(o,{id:`with-slider`,code:{ja:`import { useState } from "react";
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
}`},needs:[`slider`],title:e.slider,of:v}),(0,d.jsx)(o,{id:`speaking`,code:{ja:`import { useState } from "react";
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
}`},needs:[`toggle`],title:e.scene,note:e.sceneNote,of:b})]})}export{x as default,f as meta};