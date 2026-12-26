import{Ln as e,Qc as t,Zc as n,ci as r,dr as i,fc as a,fr as o,ui as s}from"./index-BwN-Vteh.js";import{n as c,t as l}from"./dictation-3cnlhWDC.js";var u=t(n(),1),d=a(),f={title:{ja:`音声入力`,zh:`语音输入`,en:`Dictation`},group:`agents`,order:20},p=r({ja:{basic:`基本`,asking:`マイクの許可を待つ`,listening:`聞き取り中`,refused:`許可されなかった`,silent:`何も聞こえない`,broken:`途中で切れた`,sample:`会議室を予約してください。`,scene:`話して書く`,sceneNote:`まだ確定していない言葉は薄く表示します。確定した文章は、送る前に直せます。録音はしていません。`,pieces:[[`金曜日の`],[`午後に`,`五号に`],[`空いている`],[`会議室を`],[`探して`,`さがして`],[`ください。`]],states:`状態`,statesNote:`途中で切れても、それまでの言葉は残せます。`,heard:`言葉が届いている`},zh:{basic:`基本用法`,asking:`等待麦克风许可`,listening:`正在聆听`,refused:`没有获得许可`,silent:`什么都没听到`,broken:`中途断开`,sample:`请帮我预订会议室。`,scene:`用说话代替打字`,sceneNote:`还没有确定的字词颜色较浅，确定后的文字可以先修改再发送。这里不会录音。`,pieces:[[`请找一间`],[`周五下午`],[`有空的`,`有孔的`],[`会议室`],[`。`]],states:`状态`,statesNote:`即使中途断开，已经识别出来的文字也可以保留。`,heard:`已有文字`},en:{basic:`Basic`,asking:`Asking for the microphone`,listening:`Listening`,refused:`Refused`,silent:`Nothing heard`,broken:`Broken off`,sample:`Please book a meeting room.`,scene:`Speak instead of typing`,sceneNote:`Words that may still change are quieter. What has settled can be edited before you send it. Nothing is recorded here.`,pieces:[[`Find a`],[` meeting room`,` meeting rum`],[` that’s free`],[` on Friday`],[` afternoon.`]],states:`States`,statesNote:`If it breaks off, the words that came until then can be kept.`,heard:`Words have come`}}),m={display:`flex`,width:`100%`,maxWidth:420};function h(){let t=s(p),[n,r]=(0,u.useState)(``),[i,a]=(0,u.useState)(!1);return(0,d.jsx)(e,{value:n,onValueChange:r,onSend:()=>r(``),voice:(0,d.jsx)(c,{onClick:()=>a(!0)}),row:i&&(0,d.jsx)(l,{phase:`listening`,level:.5,onCancel:()=>a(!1),onRetry:()=>a(!0),onAccept:()=>{r(n+t.sample),a(!1)}}),style:{width:640}})}function g(){return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:`asking`,onAccept:()=>console.log(`accept`),onCancel:()=>console.log(`cancel`),onRetry:()=>console.log(`retry`)})})}function _(){let[e]=(0,u.useState)(()=>Date.now()-7e3);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:`listening`,since:e,level:.5,onAccept:()=>console.log(`accept`),onCancel:()=>console.log(`cancel`),onRetry:()=>console.log(`retry`)})})}function v(){let[e,t]=(0,u.useState)(`refused`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`refused`),onRetry:()=>t(`asking`)})})}function y(){let[e,t]=(0,u.useState)(`silent`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`silent`),onRetry:()=>t(`asking`)})})}function b(){let[e,t]=(0,u.useState)(`broken`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,onAccept:()=>console.log(`accept`),onCancel:()=>t(`broken`),onRetry:()=>t(`asking`)})})}function x(){let[e,t]=(0,u.useState)(`broken`);return(0,d.jsx)(`div`,{style:m,children:(0,d.jsx)(l,{phase:e,heard:!0,onAccept:()=>console.log(`accept`),onCancel:()=>t(`broken`),onRetry:()=>t(`asking`)})})}function S(e,t){let n=e.map(([e=``])=>e);if(t>e.length)return{text:n.join(``),rest:``};let r=Math.max(0,t-2),[i=``,a=i]=e[t-1]??[];return{text:n.slice(0,r).join(``),rest:n.slice(r,Math.max(0,t-1)).join(``)+a}}function C(){return .2+.7*Math.abs(Math.sin(performance.now()/90))}function w(){let t=s(p),[n,r]=(0,u.useState)(``),[i,a]=(0,u.useState)(),[o,f]=(0,u.useState)(0),[m,h]=(0,u.useState)(),g=()=>{a(`asking`),f(0),h(void 0)},_=i===`listening`&&o<=t.pieces.length;(0,u.useEffect)(()=>{if(i!==`asking`&&!_)return;let e=window.setTimeout(()=>{i===`asking`?(a(`listening`),h(Date.now())):f(o+1)},i===`asking`?900:520);return()=>window.clearTimeout(e)},[i,_,o]);let v=S(t.pieces,o);return(0,d.jsx)(e,{value:i===void 0?n:n+v.text,onValueChange:r,onSend:()=>r(``),uncertain:v.rest,voice:(0,d.jsx)(c,{onClick:g}),row:i!==void 0&&(0,d.jsx)(l,{phase:i,since:m,level:()=>_&&o>0?C():0,onCancel:()=>a(void 0),onRetry:g,onAccept:()=>{r(n+v.text+v.rest),a(void 0)}}),style:{width:640}})}function T(){let e=s(p);return(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "会議室を予約してください。");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "请帮我预订会议室。");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,en:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function Basic() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      voice={<DictationButton onClick={() => setOpen(true)} />}
      row={
        open && (
          <Dictation
            phase="listening"
            level={0.5}
            onCancel={() => setOpen(false)}
            onRetry={() => setOpen(true)}
            onAccept={() => {
              setText(text + "Please book a meeting room.");
              setOpen(false);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`},needs:{parts:[`composer`],packages:[]},title:e.basic,of:h}),(0,d.jsx)(i,{id:`asking`,code:{ja:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,zh:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,en:`import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Asking() {
  return (
    <div style={room}>
      <Dictation
        phase="asking"
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.asking,of:g}),(0,d.jsx)(i,{id:`listening`,code:{ja:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Listening() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div style={room}>
      <Dictation
        phase="listening"
        since={since}
        level={0.5}
        onAccept={() => console.log("accept")}
        onCancel={() => console.log("cancel")}
        onRetry={() => console.log("retry")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.listening,of:_}),(0,d.jsx)(i,{id:`refused`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Refused() {
  const [phase, setPhase] = useState<DictationPhase>("refused");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("refused")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.refused,of:v}),(0,d.jsx)(i,{id:`silent`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Silent() {
  const [phase, setPhase] = useState<DictationPhase>("silent");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("silent")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.silent,of:y}),(0,d.jsx)(i,{id:`broken`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function Broken() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.broken,of:b}),(0,d.jsx)(i,{id:`broken-with-words`,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        heard
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        heard
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const room = { display: "flex", width: "100%", maxWidth: 420 } as const;

export function BrokenWithWords() {
  const [phase, setPhase] = useState<DictationPhase>("broken");
  return (
    <div style={room}>
      <Dictation
        phase={phase}
        heard
        onAccept={() => console.log("accept")}
        onCancel={() => setPhase("broken")}
        onRetry={() => setPhase("asking")}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.heard,note:e.statesNote,of:x}),(0,d.jsx)(i,{id:`speaking`,code:{ja:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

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

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 6;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [
      ["金曜日の"],
      ["午後に", "五号に"],
      ["空いている"],
      ["会議室を"],
      ["探して", "さがして"],
      ["ください。"],
    ],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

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

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [["请找一间"], ["周五下午"], ["有空的", "有孔的"], ["会议室"], ["。"]],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`,en:`import { useEffect, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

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

export function Speaking() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= 5;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? 900 : 520,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(
    [
      ["Find a"],
      [" meeting room", " meeting rum"],
      [" that’s free"],
      [" on Friday"],
      [" afternoon."],
    ],
    count,
  );
  return (
    <Composer
      value={phase === undefined ? text : text + heard.text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={heard.rest}
      voice={<DictationButton onClick={start} />}
      row={
        phase !== undefined && (
          <Dictation
            phase={phase}
            since={since}
            level={() => (speaks && count > 0 ? murmur() : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}`},needs:{parts:[`composer`],packages:[]},title:e.scene,note:e.sceneNote,of:w})]})}export{T as default,f as meta};