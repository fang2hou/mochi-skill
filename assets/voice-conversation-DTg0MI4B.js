import{Gc as e,Kc as t,ci as n,ia as r,mr as i,oi as a,uc as o}from"./index-D9v0Er-k.js";import{t as s}from"./voice-conversation-CZrq9yaV.js";import{n as c,t as l}from"./voice-script-Cn3_EjS3.js";var u=t(e(),1),d=o(),f={title:{ja:`音声での会話`,zh:`语音对话`,en:`Voice conversation`},group:`agents`,order:21},p=a({ja:{scene:`話してたずねる`,sceneNote:`話している途中でもさえぎれます。Escapeで終了します。声は録音も再生もしていません。`,states:`状態`,statesNote:`声と言葉はアプリから渡します。`,names:{connecting:`接続中`,listening:`聞く`,thinking:`考える`,speaking:`話す`},question:[[`納品は`],[`いつに`,`五つに`],[`なり`],[`ますか？`,`ます`]],answer:[`1月15日`,`の午前に`,`お届け`,`できます。`]},zh:{scene:`开口提问`,sceneNote:`说到一半也可以打断，按 Escape 结束。这里不会录音，也不会播放声音。`,states:`状态`,statesNote:`音量和文字都由应用传入。`,names:{connecting:`连接`,listening:`听`,thinking:`想`,speaking:`说`},question:[[`什么时候`],[`可以`,`可一`],[`送货？`]],answer:[`1 月 15 日`,`上午`,`可以`,`送到。`]},en:{scene:`Ask out loud`,sceneNote:`You can break in while it speaks, and Escape ends it. Nothing is recorded or played here.`,states:`States`,statesNote:`The level and the words come from the app.`,names:{connecting:`Connecting`,listening:`Listening`,thinking:`Thinking`,speaking:`Speaking`},question:[[`When will`],[` the order`,` the older`],[` arrive?`]],answer:[`On the morning`,` of the fifteenth`,` of January.`]}}),m={connecting:1e3,listening:460,thinking:1500,speaking:420},h=2,g=3;function _(){let e=n(p),[t,r]=(0,u.useState)(`connecting`),[i,a]=(0,u.useState)(0),[o,f]=(0,u.useState)(!1),_=t===`speaking`?e.answer.length:e.question.length,v=i-(t===`listening`?h:0);(0,u.useEffect)(()=>{if(o&&t===`listening`)return;let e=e=>{r(e),a(0)},n=window.setTimeout(()=>{t===`connecting`?e(`listening`):t===`thinking`?e(`speaking`):v<_+g?a(i+1):e(t===`listening`?`thinking`:`listening`)},m[t]);return()=>window.clearTimeout(n)},[t,i,v,_,o]);let y=l(e.question,t===`listening`?Math.max(0,v):1/0),b=t===`speaking`?{id:`answer`,from:`agent`,text:e.answer.slice(0,i+1).join(``),rest:e.answer.slice(i+1).join(``)}:t===`thinking`||t===`listening`&&v>0?{id:`question`,from:`user`,...y}:void 0,x=t===`speaking`&&i<_||t===`listening`&&!o&&v>0&&v<=_;return(0,d.jsx)(s,{className:`pv-voice-conversation`,state:t,level:()=>x?c(performance.now()):0,caption:b,muted:o,onMutedChange:f,onInterrupt:()=>{r(`listening`),a(0)},onEnd:()=>{r(`connecting`),a(0)}})}var v=[`connecting`,`listening`,`thinking`,`speaking`],y=e=>e.join(``);function b(){let e=n(p),[t,i]=(0,u.useState)(`speaking`),[a,o]=(0,u.useState)(!1);return(0,d.jsxs)(`div`,{className:`pv-voice-conversation-states`,children:[(0,d.jsx)(r,{label:e.states,value:t,onValueChange:i,options:v.map(t=>({value:t,label:e.names[t]}))}),(0,d.jsx)(s,{className:`pv-voice-conversation`,state:t,level:.6,caption:t===`speaking`?{id:`answer`,from:`agent`,text:y(e.answer)}:void 0,muted:a,onMutedChange:o,onInterrupt:()=>i(`listening`),onEnd:()=>i(`connecting`)})]})}function x(){let e=n(p);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{title:e.scene,props:[`state`,`caption`,`onInterrupt`],note:e.sceneNote,code:{ja:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const before = 2;

const after = 3;

function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const words = state === "speaking" ? 4 : 4;
  const spoken = step - (state === "listening" ? before : 0);
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const go = (next: VoiceState) => {
      setState(next);
      setStep(0);
    };
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + after) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    [["納品は"], ["いつに", "五つに"], ["なり"], ["ますか？", "ます"]],
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: function slice() { [native code] }(0, step + 1).join(""),
          rest: function slice() { [native code] }(step + 1).join(""),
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
      level={() => (isHeard ? murmur(performance.now()) : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => {
        setState("listening");
        setStep(0);
      }}
      onEnd={() => {
        setState("connecting");
        setStep(0);
      }}
    />
  );
}

<Talking />`,zh:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const before = 2;

const after = 3;

function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const words = state === "speaking" ? 4 : 3;
  const spoken = step - (state === "listening" ? before : 0);
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const go = (next: VoiceState) => {
      setState(next);
      setStep(0);
    };
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + after) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    [["什么时候"], ["可以", "可一"], ["送货？"]],
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: function slice() { [native code] }(0, step + 1).join(""),
          rest: function slice() { [native code] }(step + 1).join(""),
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
      level={() => (isHeard ? murmur(performance.now()) : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => {
        setState("listening");
        setStep(0);
      }}
      onEnd={() => {
        setState("connecting");
        setStep(0);
      }}
    />
  );
}

<Talking />`,en:`import { useEffect, useState } from "react";
import {
  type VoiceCaption,
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const before = 2;

const after = 3;

function Talking() {
  const [state, setState] = useState<VoiceState>("connecting");
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const words = state === "speaking" ? 3 : 3;
  const spoken = step - (state === "listening" ? before : 0);
  useEffect(() => {
    if (muted && state === "listening") return undefined;
    const go = (next: VoiceState) => {
      setState(next);
      setStep(0);
    };
    const timer = window.setTimeout(() => {
      if (state === "connecting") go("listening");
      else if (state === "thinking") go("speaking");
      else if (spoken < words + after) setStep(step + 1);
      else go(state === "listening" ? "thinking" : "listening");
    }, pauseMs[state]);
    return () => window.clearTimeout(timer);
  }, [state, step, spoken, words, muted]);
  const heard = heardAfter(
    [["When will"], [" the order", " the older"], [" arrive?"]],
    state === "listening" ? Math.max(0, spoken) : Infinity,
  );
  const caption: VoiceCaption | undefined =
    state === "speaking"
      ? {
          id: "answer",
          from: "agent",
          text: function slice() { [native code] }(0, step + 1).join(""),
          rest: function slice() { [native code] }(step + 1).join(""),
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
      level={() => (isHeard ? murmur(performance.now()) : 0)}
      caption={caption}
      muted={muted}
      onMutedChange={setMuted}
      onInterrupt={() => {
        setState("listening");
        setStep(0);
      }}
      onEnd={() => {
        setState("connecting");
        setStep(0);
      }}
    />
  );
}

<Talking />`},children:(0,d.jsx)(_,{})}),(0,d.jsx)(i,{title:e.states,props:[`level`,`muted`],note:e.statesNote,code:{ja:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import {
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const sentence = (words: readonly string[]) => words.join("");

function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  return (
    <div>
      <SegmentedControl
        label="状態"
        value={state}
        onValueChange={setState}
        options={states.map((value) => ({ value, label: { connecting: "接続中", listening: "聞く", thinking: "考える", speaking: "話す" }[value] }))}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: sentence(["1月15日", "の午前に", "お届け", "できます。"]) }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
      />
    </div>
  );
}

<States />`,zh:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import {
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const sentence = (words: readonly string[]) => words.join("");

function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  return (
    <div>
      <SegmentedControl
        label="状态"
        value={state}
        onValueChange={setState}
        options={states.map((value) => ({ value, label: { connecting: "连接", listening: "听", thinking: "想", speaking: "说" }[value] }))}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: sentence(["1 月 15 日", "上午", "可以", "送到。"]) }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
      />
    </div>
  );
}

<States />`,en:`import { useState } from "react";
import { SegmentedControl } from "./ui/segmented-control";
import {
  VoiceConversation,
  type VoiceState,
} from "./ui/voice-conversation";

const pauseMs: Readonly<Record<VoiceState, number>> = {
  connecting: 1000,
  listening: 460,
  thinking: 1500,
  speaking: 420,
};

const states = ["connecting", "listening", "thinking", "speaking"] as const;

const sentence = (words: readonly string[]) => words.join("");

function States() {
  const [state, setState] = useState<VoiceState>("speaking");
  const [muted, setMuted] = useState(false);
  return (
    <div>
      <SegmentedControl
        label="States"
        value={state}
        onValueChange={setState}
        options={states.map((value) => ({ value, label: {
  connecting: "Connecting",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking",
}[value] }))}
      />
      <VoiceConversation
        state={state}
        level={0.6}
        caption={
          state === "speaking"
            ? { id: "answer", from: "agent", text: sentence(["On the morning", " of the fifteenth", " of January."]) }
            : undefined
        }
        muted={muted}
        onMutedChange={setMuted}
        onInterrupt={() => setState("listening")}
        onEnd={() => setState("connecting")}
      />
    </div>
  );
}

<States />`},children:(0,d.jsx)(b,{})})]})}export{x as default,f as meta};