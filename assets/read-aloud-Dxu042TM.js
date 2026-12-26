import{Hc as e,Vc as t,an as n,cn as r,ii as i,ni as a,o,oc as s,on as c,s as l,sn as u}from"./index-DhEqkKWZ.js";import{t as d}from"./read-aloud-DFVlQXnw.js";var f=e(t(),1),p=s(),m={title:{ja:`読み上げ`,zh:`朗读`,en:`Read aloud`},group:`agents`,order:24},h=a({ja:{scene:`回答を聞く`,sceneNote:`停止ボタンは最後に現れるので、ほかのボタンは動きません。声は流れず、6秒で読み終わります。`,answer:`会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。`,states:`状態`,disabled:`無効`},zh:{scene:`听回答`,sceneNote:`停止按钮出现在最后，其他按钮都不会移动。这里没有声音，六秒后读完。`,answer:`会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。`,states:`状态`,disabled:`禁用`},en:{scene:`Listen to an answer`,sceneNote:`Stop comes last in the row, so the other buttons stay where they are. There is no sound here; it ends after six seconds.`,answer:`The meeting room is free on Friday from three. If you’d like to book it, tell me how many of you there will be.`,states:`States`,disabled:`Disabled`}}),g=6e3,_=100;function v(){let e=i(h),[t,a]=(0,f.useState)(`stopped`),[o,s]=(0,f.useState)(0);return(0,f.useEffect)(()=>{if(t!==`playing`)return;let e=window.setTimeout(()=>{o+_>=g&&a(`stopped`),s(o+_>=g?0:o+_)},_);return()=>window.clearTimeout(e)},[t,o]),(0,p.jsxs)(n,{from:`agent`,children:[(0,p.jsx)(u,{children:e.answer}),(0,p.jsxs)(c,{children:[(0,p.jsx)(r,{}),(0,p.jsx)(d,{state:t,onStateChange:e=>{a(e),e===`stopped`&&s(0)}})]})]})}function y({initial:e}){let[t,n]=(0,f.useState)(e);return(0,p.jsx)(d,{state:t,onStateChange:n})}function b(){let e=i(h);return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(l,{title:e.scene,props:[`state`,`onStateChange`],note:e.sceneNote,code:{ja:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

const wholeMs = 6000;

const tickMs = 100;

function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    const timer = window.setTimeout(() => {
      if (read + tickMs >= wholeMs) setState("stopped");
      setRead(read + tickMs >= wholeMs ? 0 : read + tickMs);
    }, tickMs);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。</MessageContent>
      <MessageActions>
        <MessageCopy />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}

<Answer />`,zh:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

const wholeMs = 6000;

const tickMs = 100;

function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    const timer = window.setTimeout(() => {
      if (read + tickMs >= wholeMs) setState("stopped");
      setRead(read + tickMs >= wholeMs ? 0 : read + tickMs);
    }, tickMs);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。</MessageContent>
      <MessageActions>
        <MessageCopy />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}

<Answer />`,en:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

const wholeMs = 6000;

const tickMs = 100;

function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    const timer = window.setTimeout(() => {
      if (read + tickMs >= wholeMs) setState("stopped");
      setRead(read + tickMs >= wholeMs ? 0 : read + tickMs);
    }, tickMs);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>The meeting room is free on Friday from three. If you’d like to book it, tell me how many of you there will be.</MessageContent>
      <MessageActions>
        <MessageCopy />
        <ReadAloud
          state={state}
          onStateChange={(next) => {
            setState(next);
            if (next === "stopped") setRead(0);
          }}
        />
      </MessageActions>
    </Message>
  );
}

<Answer />`},children:(0,p.jsx)(v,{})}),(0,p.jsxs)(l,{title:e.states,props:[`disabled`],code:{ja:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

function State({ initial }: { readonly initial: Reading }) {
  const [state, setState] = useState(initial);
  return <ReadAloud state={state} onStateChange={setState} />;
}

{(["stopped", "playing", "paused"] as const).map((state) => (
  <div key={state}>
    <State initial={state} />
  </div>
))}

  <ReadAloud state="stopped" onStateChange={() => undefined} disabled />`,zh:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

function State({ initial }: { readonly initial: Reading }) {
  const [state, setState] = useState(initial);
  return <ReadAloud state={state} onStateChange={setState} />;
}

{(["stopped", "playing", "paused"] as const).map((state) => (
  <div key={state}>
    <State initial={state} />
  </div>
))}

  <ReadAloud state="stopped" onStateChange={() => undefined} disabled />`,en:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

function State({ initial }: { readonly initial: Reading }) {
  const [state, setState] = useState(initial);
  return <ReadAloud state={state} onStateChange={setState} />;
}

{(["stopped", "playing", "paused"] as const).map((state) => (
  <div key={state}>
    <State initial={state} />
  </div>
))}

  <ReadAloud state="stopped" onStateChange={() => undefined} disabled />`},children:[[`stopped`,`playing`,`paused`].map(e=>(0,p.jsx)(o,{name:e,children:(0,p.jsx)(y,{initial:e})},e)),(0,p.jsx)(o,{label:e.disabled,name:`disabled`,children:(0,p.jsx)(d,{state:`stopped`,onStateChange:()=>void 0,disabled:!0})})]})]})}export{b as default,m as meta};