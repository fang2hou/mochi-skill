import{$c as e,Qc as t,ci as n,dr as r,fr as i,oa as a,pc as o,pr as s,ui as c}from"./index-BEZZwldl.js";import{t as l}from"./voice-face-C1XoCjRs.js";var u=e(t(),1),d=o(),f={title:{ja:`声の顔`,zh:`语音形象`,en:`Voice face`},group:`agents`,order:23},p=n({ja:{basic:`基本`,scene:`聞く、考える、話す`,sceneNote:`白く背を伸ばしているときは聞き、上を見ているときは考え、きなこ色で口があるときは話しています。`,connecting:`接続中`,listening:`聞く`,thinking:`考える`,speaking:`話す`,states:`状態`,muted:`ミュート中`,sizes:`大きさ`},zh:{basic:`基本用法`,scene:`听、想、说`,sceneNote:`洁白挺立时在听，抬眼向上时在想，裹上豆粉、露出嘴巴时在说。`,connecting:`连接`,listening:`听`,thinking:`想`,speaking:`说`,states:`状态`,muted:`已静音`,sizes:`大小`},en:{basic:`Basic`,scene:`It listens, thinks and speaks`,sceneNote:`White and upright, it listens. Looking up, it thinks. Golden, with a mouth, it speaks.`,connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`,states:`States`,muted:`Muted`,sizes:`Sizes`}});function m(){return(0,d.jsx)(l,{state:`listening`,size:96,style:{margin:`20px 28px`}})}function h(){return(0,d.jsxs)(s,{by:`state`,children:[(0,d.jsx)(l,{state:`connecting`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,d.jsx)(l,{state:`listening`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,d.jsx)(l,{state:`thinking`,level:.4,size:96,style:{margin:`20px 28px`}}),(0,d.jsx)(l,{state:`speaking`,level:.4,size:96,style:{margin:`20px 28px`}})]})}function g(){return(0,d.jsx)(l,{state:`listening`,muted:!0,size:96,style:{margin:`20px 28px`}})}function _(){return(0,d.jsxs)(s,{by:`size`,children:[(0,d.jsx)(l,{state:`speaking`,level:.5,size:40,style:{margin:`12px 16px`}}),(0,d.jsx)(l,{state:`speaking`,level:.5,size:72,style:{margin:`20px 28px`}}),(0,d.jsx)(l,{state:`speaking`,level:.5,size:140,style:{margin:`32px 40px`}})]})}function v(){let e=performance.now();return e%3600<2400?.2+.7*Math.abs(Math.sin(e/90)):0}function y(){let e=c(p),[t,n]=(0,u.useState)(`listening`);return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:56,paddingBlockStart:40},children:[(0,d.jsx)(l,{state:t,level:v}),(0,d.jsx)(a,{label:e.states,value:t,onValueChange:n,options:[{value:`connecting`,label:e.connecting},{value:`listening`,label:e.listening},{value:`thinking`,label:e.thinking},{value:`speaking`,label:e.speaking}]})]})}function b(){let e=c(p);return(0,d.jsxs)(i,{children:[(0,d.jsx)(r,{id:`basic`,code:{ja:`import { VoiceFace } from "./ui/voice-face";

export function Basic() {
  return (
    <VoiceFace state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,zh:`import { VoiceFace } from "./ui/voice-face";

export function Basic() {
  return (
    <VoiceFace state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`,en:`import { VoiceFace } from "./ui/voice-face";

export function Basic() {
  return (
    <VoiceFace state="listening" size={96} style={{ margin: "20px 28px" }} />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:m}),(0,d.jsx)(r,{id:`states`,code:{ja:`import { VoiceFace } from "./ui/voice-face";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`,zh:`import { VoiceFace } from "./ui/voice-face";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`,en:`import { VoiceFace } from "./ui/voice-face";

export function States() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="connecting"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="listening"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="thinking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.4}
        size={96}
        style={{ margin: "20px 28px" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.states,of:h}),(0,d.jsx)(r,{id:`muted`,code:{ja:`import { VoiceFace } from "./ui/voice-face";

export function Muted() {
  return (
    <VoiceFace
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,zh:`import { VoiceFace } from "./ui/voice-face";

export function Muted() {
  return (
    <VoiceFace
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`,en:`import { VoiceFace } from "./ui/voice-face";

export function Muted() {
  return (
    <VoiceFace
      state="listening"
      muted
      size={96}
      style={{ margin: "20px 28px" }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.muted,of:g}),(0,d.jsx)(r,{id:`sizes`,code:{ja:`import { VoiceFace } from "./ui/voice-face";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`,zh:`import { VoiceFace } from "./ui/voice-face";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`,en:`import { VoiceFace } from "./ui/voice-face";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <VoiceFace
        state="speaking"
        level={0.5}
        size={40}
        style={{ margin: "12px 16px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={72}
        style={{ margin: "20px 28px" }}
      />
      <VoiceFace
        state="speaking"
        level={0.5}
        size={140}
        style={{ margin: "32px 40px" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:_}),(0,d.jsx)(r,{id:`talking`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceFace state={state} level={voice} />
      <SegmentedControl
        label="状態"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "接続中" },
          { value: "listening", label: "聞く" },
          { value: "thinking", label: "考える" },
          { value: "speaking", label: "話す" },
        ]}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceFace state={state} level={voice} />
      <SegmentedControl
        label="状态"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "连接" },
          { value: "listening", label: "听" },
          { value: "thinking", label: "想" },
          { value: "speaking", label: "说" },
        ]}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceFace, type VoiceState } from "./ui/voice-face";

function voice() {
  const now = performance.now();
  return now % 3600 < 2400 ? 0.2 + 0.7 * Math.abs(Math.sin(now / 90)) : 0;
}

export function Talking() {
  const [state, setState] = useState<VoiceState>("listening");
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: 56,
        paddingBlockStart: 40,
      }}
    >
      <VoiceFace state={state} level={voice} />
      <SegmentedControl
        label="States"
        value={state}
        onValueChange={setState}
        options={[
          { value: "connecting", label: "Connecting" },
          { value: "listening", label: "Listening" },
          { value: "thinking", label: "Thinking" },
          { value: "speaking", label: "Speaking" },
        ]}
      />
    </div>
  );
}`},needs:{parts:[`segmented-control`],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,f as meta};