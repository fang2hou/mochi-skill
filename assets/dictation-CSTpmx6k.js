import{Fn as e,Gc as t,Kc as n,ci as r,mr as i,oi as a,pr as o,uc as s}from"./index-DxttYhgb.js";import{n as c,t as l}from"./dictation-gHoZfUz5.js";import{n as u,t as d}from"./voice-script-Cn3_EjS3.js";var f=n(t(),1),p=s(),m={title:{ja:`音声入力`,zh:`语音输入`,en:`Dictation`},group:`agents`,order:20},h=a({ja:{scene:`話して書く`,sceneNote:`まだ確定していない言葉は薄く表示します。確定した文章は、送る前に直せます。録音はしていません。`,pieces:[[`金曜日の`],[`午後に`,`五号に`],[`空いている`],[`会議室を`],[`探して`,`さがして`],[`ください。`]],states:`状態`,statesNote:`途中で切れても、それまでの言葉は残せます。`,heard:`言葉が届いている`},zh:{scene:`用说话代替打字`,sceneNote:`还没有确定的字词颜色较浅，确定后的文字可以先修改再发送。这里不会录音。`,pieces:[[`请找一间`],[`周五下午`],[`有空的`,`有孔的`],[`会议室`],[`。`]],states:`状态`,statesNote:`即使中途断开，已经识别出来的文字也可以保留。`,heard:`已有文字`},en:{scene:`Speak instead of typing`,sceneNote:`Words that may still change are quieter. What has settled can be edited before you send it. Nothing is recorded here.`,pieces:[[`Find a`],[` meeting room`,` meeting rum`],[` that’s free`],[` on Friday`],[` afternoon.`]],states:`States`,statesNote:`If it breaks off, the words that came until then can be kept.`,heard:`Words have come`}}),g=900,_=520;function v(){let{pieces:t}=r(h),n=(0,f.useRef)(null),[i,a]=(0,f.useState)(``),[o,s]=(0,f.useState)(),[m,v]=(0,f.useState)(0),[y,b]=(0,f.useState)(),x=()=>{s(`asking`),v(0),b(void 0)},S=o===`listening`&&m<=t.length;(0,f.useEffect)(()=>{if(o!==`asking`&&!S)return;let e=window.setTimeout(()=>{o===`asking`?(s(`listening`),b(Date.now())):v(m+1)},o===`asking`?g:_);return()=>window.clearTimeout(e)},[o,S,m]);let C=d(t,m);return(0,p.jsx)(e,{ref:n,className:`pv-dictation`,value:o===void 0?i:i+C.text,onValueChange:a,onSend:()=>a(``),uncertain:C.rest,voice:(0,p.jsx)(c,{onClick:x}),row:o!==void 0&&(0,p.jsx)(l,{phase:o,since:y,level:()=>S&&m>0?u(performance.now()):0,onCancel:()=>s(void 0),onRetry:x,onAccept:()=>{a(i+C.text+C.rest),s(void 0)}})})}var y=[`asking`,`listening`,`refused`,`silent`,`broken`];function b({phase:e,heard:t=!1}){let[n,r]=(0,f.useState)(e),[i]=(0,f.useState)(()=>Date.now()-7e3);return(0,p.jsx)(`div`,{className:`pv-dictation-row`,children:(0,p.jsx)(l,{phase:n,since:n===`listening`?i:void 0,level:.5,heard:t,onAccept:()=>void 0,onCancel:()=>r(e),onRetry:()=>r(`asking`)})})}function x(){let e=r(h);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{title:e.scene,props:[`voice`,`row`,`uncertain`],note:e.sceneNote,code:{ja:`import { useEffect, useRef, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

const askingMs = 900;

const wordMs = 520;

function Speaking() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= pieces.length;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? askingMs : wordMs,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(pieces, count);
  return (
    <Composer
      ref={field}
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
            level={() => (speaks && count > 0 ? murmur(performance.now()) : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
    />
  );
}

<Speaking />`,zh:`import { useEffect, useRef, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

const askingMs = 900;

const wordMs = 520;

function Speaking() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= pieces.length;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? askingMs : wordMs,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(pieces, count);
  return (
    <Composer
      ref={field}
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
            level={() => (speaks && count > 0 ? murmur(performance.now()) : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
    />
  );
}

<Speaking />`,en:`import { useEffect, useRef, useState } from "react";
import { Composer } from "./ui/composer";
import {
  Dictation,
  DictationButton,
  type DictationPhase,
} from "./ui/dictation";

const askingMs = 900;

const wordMs = 520;

function Speaking() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<DictationPhase>();
  const [count, setCount] = useState(0);
  const [since, setSince] = useState<number>();
  const start = () => {
    setPhase("asking");
    setCount(0);
    setSince(undefined);
  };
  const speaks = phase === "listening" && count <= pieces.length;
  useEffect(() => {
    if (phase !== "asking" && !speaks) return undefined;
    const timer = window.setTimeout(
      () => {
        if (phase === "asking") {
          setPhase("listening");
          setSince(Date.now());
        } else setCount(count + 1);
      },
      phase === "asking" ? askingMs : wordMs,
    );
    return () => window.clearTimeout(timer);
  }, [phase, speaks, count]);
  const heard = heardAfter(pieces, count);
  return (
    <Composer
      ref={field}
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
            level={() => (speaks && count > 0 ? murmur(performance.now()) : 0)}
            onCancel={() => setPhase(undefined)}
            onRetry={start}
            onAccept={() => {
              setText(text + heard.text + heard.rest);
              setPhase(undefined);
            }}
          />
        )
      }
    />
  );
}

<Speaking />`},children:(0,p.jsx)(v,{})}),(0,p.jsxs)(i,{title:e.states,props:[`phase`,`heard`],note:e.statesNote,code:{ja:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const phases = ["asking", "listening", "refused", "silent", "broken"] as const;

function State({
  phase,
  heard = false,
}: {
  readonly phase: DictationPhase;
  readonly heard?: boolean;
}) {
  const [now, setNow] = useState(phase);
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div>
      <Dictation
        phase={now}
        since={now === "listening" ? since : undefined}
        level={0.5}
        heard={heard}
        onAccept={() => undefined}
        onCancel={() => setNow(phase)}
        onRetry={() => setNow("asking")}
      />
    </div>
  );
}

{phases.map((phase) => (
  <div key={phase}>
    <State phase={phase} />
  </div>
))}

  <State phase="broken" heard />`,zh:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const phases = ["asking", "listening", "refused", "silent", "broken"] as const;

function State({
  phase,
  heard = false,
}: {
  readonly phase: DictationPhase;
  readonly heard?: boolean;
}) {
  const [now, setNow] = useState(phase);
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div>
      <Dictation
        phase={now}
        since={now === "listening" ? since : undefined}
        level={0.5}
        heard={heard}
        onAccept={() => undefined}
        onCancel={() => setNow(phase)}
        onRetry={() => setNow("asking")}
      />
    </div>
  );
}

{phases.map((phase) => (
  <div key={phase}>
    <State phase={phase} />
  </div>
))}

  <State phase="broken" heard />`,en:`import { useState } from "react";
import { Dictation, type DictationPhase } from "./ui/dictation";

const phases = ["asking", "listening", "refused", "silent", "broken"] as const;

function State({
  phase,
  heard = false,
}: {
  readonly phase: DictationPhase;
  readonly heard?: boolean;
}) {
  const [now, setNow] = useState(phase);
  const [since] = useState(() => Date.now() - 7000);
  return (
    <div>
      <Dictation
        phase={now}
        since={now === "listening" ? since : undefined}
        level={0.5}
        heard={heard}
        onAccept={() => undefined}
        onCancel={() => setNow(phase)}
        onRetry={() => setNow("asking")}
      />
    </div>
  );
}

{phases.map((phase) => (
  <div key={phase}>
    <State phase={phase} />
  </div>
))}

  <State phase="broken" heard />`},children:[y.map(e=>(0,p.jsx)(o,{name:e,children:(0,p.jsx)(b,{phase:e})},e)),(0,p.jsx)(o,{name:[`broken`,`heard`],label:e.heard,children:(0,p.jsx)(b,{phase:`broken`,heard:!0})})]})]})}export{x as default,m as meta};