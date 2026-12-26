import{$c as e,Qc as t,ci as n,dr as r,fr as i,oa as a,pc as o,ui as s}from"./index-BarDOCiV.js";import{t as c}from"./voice-conversation-wrj_eS8B.js";var l=e(t(),1),u=o(),d={title:{ja:`音声での会話`,zh:`语音对话`,en:`Voice conversation`},group:`agents`,order:21},f=n({ja:{basic:`基本`,scene:`話してたずねる`,sceneNote:`話している途中でもさえぎれます。Escapeで終了します。声は録音も再生もしていません。`,states:`状態`,statesNote:`声と言葉はアプリから渡します。`,names:{connecting:`接続中`,listening:`聞く`,thinking:`考える`,speaking:`話す`},question:[[`納品は`],[`いつに`,`五つに`],[`なり`],[`ますか？`,`ます`]],answer:[`1月15日`,`の午前に`,`お届け`,`できます。`]},zh:{basic:`基本用法`,scene:`开口提问`,sceneNote:`说到一半也可以打断，按 Escape 结束。这里不会录音，也不会播放声音。`,states:`状态`,statesNote:`音量和文字都由应用传入。`,names:{connecting:`连接`,listening:`听`,thinking:`想`,speaking:`说`},question:[[`什么时候`],[`可以`,`可一`],[`送货？`]],answer:[`1 月 15 日`,`上午`,`可以`,`送到。`]},en:{basic:`Basic`,scene:`Ask out loud`,sceneNote:`You can break in while it speaks, and Escape ends it. Nothing is recorded or played here.`,states:`States`,statesNote:`The level and the words come from the app.`,names:{connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`},question:[[`When will`],[` the order`,` the older`],[` arrive?`]],answer:[`On the morning`,` of the fifteenth`,` of January.`]}});function p(){let[e,t]=(0,l.useState)(!1);return(0,u.jsx)(c,{state:`listening`,level:.5,muted:e,onMutedChange:t,onInterrupt:()=>console.log(`interrupt`),onEnd:()=>console.log(`end`),style:{flex:`none`,width:`100%`,maxWidth:640,height:460}})}function m(){let e=s(f),[t,n]=(0,l.useState)(`speaking`),[r,i]=(0,l.useState)(!1),o=e.answer;return(0,u.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,width:`100%`,maxWidth:640},children:[(0,u.jsx)(a,{label:e.states,value:t,onValueChange:n,options:[{value:`connecting`,label:e.names.connecting},{value:`listening`,label:e.names.listening},{value:`thinking`,label:e.names.thinking},{value:`speaking`,label:e.names.speaking}]}),(0,u.jsx)(c,{state:t,level:.6,caption:t===`speaking`?{id:`answer`,from:`agent`,text:o.join(``)}:void 0,muted:r,onMutedChange:i,onInterrupt:()=>n(`listening`),onEnd:()=>n(`connecting`),style:{flex:`none`,width:`100%`,height:460}})]})}function h(e,t){let n=e.map(([e=``])=>e);if(t>e.length)return{text:n.join(``),rest:``};let r=Math.max(0,t-2),[i=``,a=i]=e[t-1]??[];return{text:n.slice(0,r).join(``),rest:n.slice(r,Math.max(0,t-1)).join(``)+a}}function g(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}var _={connecting:1e3,listening:460,thinking:1500,speaking:420};function v(){let e=s(f),[t,n]=(0,l.useState)(`connecting`),[r,i]=(0,l.useState)(0),[a,o]=(0,l.useState)(!1),d=e.answer,p=e.question,m=t===`speaking`?d.length:p.length,v=r-(t===`listening`?2:0),y=e=>{n(e),i(0)};(0,l.useEffect)(()=>{if(a&&t===`listening`)return;let e=window.setTimeout(()=>{t===`connecting`?y(`listening`):t===`thinking`?y(`speaking`):v<m+3?i(r+1):y(t===`listening`?`thinking`:`listening`)},_[t]);return()=>window.clearTimeout(e)},[t,r,v,m,a]);let b=h(p,t===`listening`?Math.max(0,v):1/0),x=t===`speaking`?{id:`answer`,from:`agent`,text:d.slice(0,r+1).join(``),rest:d.slice(r+1).join(``)}:t===`thinking`||t===`listening`&&v>0?{id:`question`,from:`user`,...b}:void 0,S=t===`speaking`&&r<m||t===`listening`&&!a&&v>0&&v<=m;return(0,u.jsx)(c,{state:t,level:()=>S?g():0,caption:x,muted:a,onMutedChange:o,onInterrupt:()=>y(`listening`),onEnd:()=>y(`connecting`),style:{flex:`none`,width:`100%`,maxWidth:640,height:460}})}function y(){let e=s(f);return(0,u.jsxs)(i,{children:[(0,u.jsx)(r,{id:`basic`,code:{ja:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,zh:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,en:`import { useState } from "react";
import { VoiceConversation } from "./ui/voice-conversation";

export function Basic() {
  const [muted, setMuted] = useState(false);
  return (
    <VoiceConversation
      state="listening"
      level={0.5}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => console.log("interrupt")}
      onEnd={() => console.log("end")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(r,{id:`states`,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["1月15日", "の午前に", "お届け", "できます。"];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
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
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["1 月 15 日", "上午", "可以", "送到。"];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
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
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import { VoiceConversation, type VoiceState } from "./ui/voice-conversation";

export function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  const answer = ["On the morning", " of the fifteenth", " of January."];
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: 640,
      }}
    >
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
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: answer.join("") }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
        style={{ flex: "none", width: "100%", height: 460 }}
      />
    </div>
  );
}`},needs:{parts:[`segmented-control`],packages:[]},title:e.states,note:e.statesNote,of:m}),(0,u.jsx)(r,{id:`talking`,code:{ja:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["1月15日", "の午前に", "お届け", "できます。"];
  const question = [
    ["納品は"],
    ["いつに", "五つに"],
    ["なり"],
    ["ますか？", "ます"],
  ];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,zh:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["1 月 15 日", "上午", "可以", "送到。"];
  const question = [["什么时候"], ["可以", "可一"], ["送货？"]];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`,en:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

function heardAfter(
  pieces: readonly (readonly string[])[],
  count: number,
): { readonly text: string; readonly rest: string } {
  const words = pieces.map(([word = ""]) => word);
  if (count > pieces.length) return { text: words.join(""), rest: "" };
  const settled = Math.max(0, count - 2);
  const [word = "", guess = word] = pieces[count - 1] ?? [];
  return {
    text: words.slice(0, settled).join(""),
    rest: words.slice(settled, Math.max(0, count - 1)).join("") + guess,
  };
}

function murmur() {
  return 0.2 + 0.7 * Math.abs(Math.sin(performance.now() / 90));
}

const pauseMs = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
} as const;

export function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const answer = ["On the morning", " of the fifteenth", " of January."];
  const question = [["When will"], [" the order", " the older"], [" arrive?"]];
  const words = state === "speaking" ? answer.length : question.length;
  // Two steps pass before the first word of a question, and three after the last word.
  const spoken = step - (state === "listening" ? 2 : 0);
  const go = (next: VoiceState) => {
    setState(next);
    setStep(0);
  };
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + 3) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    question,
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: answer.slice(0, step + 1).join(""),
          rest: answer.slice(step + 1).join(""),
        }
      : state === "thinking" || (state === "listening" && spoken > 0)
        ? { id: "question", from: "user", ...heard }
        : undefined;
  const isHeard =
    (state === "speaking" && step < words) ||
    (state === "listening" && !muted && spoken > 0 && spoken <= words);
  return (
    <VoiceConversation
      state={state}
      level={() => (isHeard ? murmur() : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => go("listening")}
      onEnd={() => go("connecting")}
      style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,d as meta};