import{$c as e,Gt as t,Ht as n,Qc as r,Ut as i,Wt as a,ci as o,dr as s,fr as c,pc as l,pr as u,ui as d}from"./index-BarDOCiV.js";import{t as f}from"./read-aloud-DHrpqdon.js";var p=e(r(),1),m=l(),h={title:{ja:`読み上げ`,zh:`朗读`,en:`Read aloud`},group:`agents`,order:24},g=o({ja:{basic:`基本`,scene:`回答を聞く`,sceneNote:`停止ボタンは最後に現れるので、ほかのボタンは動きません。声は流れず、6秒で読み終わります。`,answer:`会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。`,states:`状態`,disabled:`無効`},zh:{basic:`基本用法`,scene:`听回答`,sceneNote:`停止按钮出现在最后，其他按钮都不会移动。这里没有声音，六秒后读完。`,answer:`会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。`,states:`状态`,disabled:`禁用`},en:{basic:`Basic`,scene:`Listen to an answer`,sceneNote:`Stop comes last in the row, so the other buttons stay where they are. There is no sound here; it ends after six seconds.`,answer:`The meeting room is free on Friday from three. If you’d like to book it, tell me how many of you there will be.`,states:`States`,disabled:`Disabled`}});function _(){let[e,t]=(0,p.useState)(`stopped`);return(0,m.jsx)(f,{state:e,onStateChange:t})}function v(){let[e,t]=(0,p.useState)(`stopped`),[n,r]=(0,p.useState)(`playing`),[i,a]=(0,p.useState)(`paused`);return(0,m.jsxs)(u,{by:`state`,children:[(0,m.jsx)(f,{state:e,onStateChange:t}),(0,m.jsx)(f,{state:n,onStateChange:r}),(0,m.jsx)(f,{state:i,onStateChange:a})]})}function y(){return(0,m.jsx)(f,{state:`stopped`,onStateChange:()=>void 0,disabled:!0})}function b(){let e=d(g),[r,o]=(0,p.useState)(`stopped`),[s,c]=(0,p.useState)(0);return(0,p.useEffect)(()=>{if(r!==`playing`)return;let e=window.setTimeout(()=>{s<59?c(s+1):(o(`stopped`),c(0))},100);return()=>window.clearTimeout(e)},[r,s]),(0,m.jsxs)(n,{from:`agent`,children:[(0,m.jsx)(a,{children:e.answer}),(0,m.jsxs)(i,{children:[(0,m.jsx)(t,{}),(0,m.jsx)(f,{state:r,onStateChange:e=>{o(e),e===`stopped`&&c(0)}})]})]})}function x(){let e=d(g);return(0,m.jsxs)(c,{children:[(0,m.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} />;
}`,zh:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} />;
}`,en:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Basic() {
  const [state, setState] = useState<Reading>("stopped");
  return <ReadAloud state={state} onStateChange={setState} />;
}`},needs:{parts:[],packages:[]},title:e.basic,of:_}),(0,m.jsx)(s,{id:`states`,code:{ja:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} />
      <ReadAloud state={second} onStateChange={setSecond} />
      <ReadAloud state={third} onStateChange={setThird} />
    </div>
  );
}`,zh:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} />
      <ReadAloud state={second} onStateChange={setSecond} />
      <ReadAloud state={third} onStateChange={setThird} />
    </div>
  );
}`,en:`import { useState } from "react";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function States() {
  const [first, setFirst] = useState<Reading>("stopped");
  const [second, setSecond] = useState<Reading>("playing");
  const [third, setThird] = useState<Reading>("paused");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <ReadAloud state={first} onStateChange={setFirst} />
      <ReadAloud state={second} onStateChange={setSecond} />
      <ReadAloud state={third} onStateChange={setThird} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.states,of:v}),(0,m.jsx)(s,{id:`disabled`,code:{ja:`import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return <ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
}`,zh:`import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return <ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
}`,en:`import { ReadAloud } from "./ui/read-aloud";

export function Disabled() {
  return <ReadAloud state="stopped" onStateChange={() => undefined} disabled />;
}`},needs:{parts:[],packages:[]},title:e.disabled,of:y}),(0,m.jsx)(s,{id:`answer`,code:{ja:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        会議室は金曜日の15時から空いています。予約する場合は、参加する人数を教えてください。
      </MessageContent>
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
}`,zh:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        会议室周五下午三点以后有空。需要预订的话，请告诉我参加的人数。
      </MessageContent>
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
}`,en:`import { useEffect, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ReadAloud, type Reading } from "./ui/read-aloud";

export function Answer() {
  const [state, setState] = useState<Reading>("stopped");
  const [read, setRead] = useState(0);
  useEffect(() => {
    if (state !== "playing") return undefined;
    // There is no sound here: a reading takes six seconds.
    const timer = window.setTimeout(() => {
      if (read < 59) setRead(read + 1);
      else {
        setState("stopped");
        setRead(0);
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [state, read]);
  return (
    <Message from="agent">
      <MessageContent>
        The meeting room is free on Friday from three. If you’d like to book it,
        tell me how many of you there will be.
      </MessageContent>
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
}`},needs:{parts:[`message`],packages:[]},title:e.scene,note:e.sceneNote,of:b})]})}export{x as default,h as meta};