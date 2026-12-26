import{Ln as e,Qc as t,Zc as n,ci as r,dr as i,fc as a,fr as o,ui as s}from"./index-C4WDyg1P.js";import{t as c}from"./message-queue-Cg5GgrZY.js";var l=t(n(),1),u=a(),d={title:{ja:`送信待ち`,zh:`待发消息`,en:`Message queue`},group:`agents`,order:25},f=r({ja:{basic:`基本`,basicNote:`順番を待つ文章は、直すことも、取り消すことも、すぐ送ることもできます。`,scene:`回答を待つ間に書く`,sceneNote:`作業中に送った文章は、入力欄の上で順番を待ちます。編集、取り消し、すぐ送ることができます。`,first:`表の単位は万円にそろえてください。`,second:`終わったら、田村さんに送る短い説明も書いてください。`,draft:`去年の数字も並べてください。`,sent:`送信しました：`},zh:{basic:`基本用法`,basicNote:`排队中的内容可以修改、移除，也可以马上发送。`,scene:`等待回答时继续写`,sceneNote:`处理期间发出的内容会在输入框上方排队，可以编辑、移除，也可以立即发送。`,first:`表格的单位请统一用万元。`,second:`做完以后，再写一段发给陈立群的简短说明。`,draft:`请把去年的数字也列出来。`,sent:`已发送：`},en:{basic:`Basic`,basicNote:`What waits its turn can be edited, removed or sent at once.`,scene:`Write on while it answers`,sceneNote:`What you send while it works waits its turn above the box. You can edit it, remove it or send it at once.`,first:`Please show all amounts in thousands.`,second:`Then add a short note I can send to James.`,draft:`Put last year’s figures next to them.`,sent:`Sent: `}});function p(){let e=s(f),[t,n]=(0,l.useState)([{id:`1`,text:e.first},{id:`2`,text:e.second}]),r=e=>n(t=>t.filter(t=>t.id!==e));return(0,u.jsx)(c,{messages:t,onEdit:(e,t)=>n(n=>n.map(n=>n.id===e?{id:e,text:t}:n)),onRemove:r,onSendNow:r,style:{width:640}})}function m(){let t=s(f),n=(0,l.useRef)(2),[r,i]=(0,l.useState)([{id:`0`,text:t.first},{id:`1`,text:t.second}]),[a,o]=(0,l.useState)(),d=e=>i(t=>t.filter(t=>t.id!==e)),p=e=>i(t=>[...t,{id:String(n.current++),text:e}]);return(0,u.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,width:640,minHeight:254},children:[(0,u.jsx)(c,{messages:r,onEdit:(e,t)=>i(n=>n.map(n=>n.id===e?{id:e,text:t}:n)),onRemove:d,onSendNow:e=>{o(r.find(t=>t.id===e)?.text),d(e)}}),(0,u.jsx)(e,{working:!0,defaultValue:t.draft,onSend:p,onQueue:p,onStop:()=>console.log(`stop`)}),(0,u.jsx)(`p`,{"aria-live":`polite`,style:{minHeight:20,margin:`var(--space-6) 0 0`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`,lineHeight:`20px`},children:a!==void 0&&t.sent+a})]})}function h(){let e=s(f);return(0,u.jsxs)(o,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "表の単位は万円にそろえてください。" },
    { id: "2", text: "終わったら、田村さんに送る短い説明も書いてください。" },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,zh:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "表格的单位请统一用万元。" },
    { id: "2", text: "做完以后，再写一段发给陈立群的简短说明。" },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`,en:`import { useState } from "react";
import { MessageQueue } from "./ui/message-queue";

export function Basic() {
  const [queue, setQueue] = useState([
    { id: "1", text: "Please show all amounts in thousands." },
    { id: "2", text: "Then add a short note I can send to James." },
  ]);
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  return (
    <MessageQueue
      messages={queue}
      onEdit={(id, text) =>
        setQueue((all) =>
          all.map((each) => (each.id === id ? { id, text } : each)),
        )
      }
      onRemove={remove}
      onSendNow={remove}
      style={{ width: 640 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(i,{id:`with-composer`,code:{ja:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "表の単位は万円にそろえてください。" },
    { id: "1", text: "終わったら、田村さんに送る短い説明も書いてください。" },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="去年の数字も並べてください。"
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          lineHeight: "20px",
        }}
      >
        {sent !== undefined && "送信しました：" + sent}
      </p>
    </div>
  );
}`,zh:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "表格的单位请统一用万元。" },
    { id: "1", text: "做完以后，再写一段发给陈立群的简短说明。" },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="请把去年的数字也列出来。"
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          lineHeight: "20px",
        }}
      >
        {sent !== undefined && "已发送：" + sent}
      </p>
    </div>
  );
}`,en:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithComposer() {
  const nextId = useRef(2);
  const [queue, setQueue] = useState([
    { id: "0", text: "Please show all amounts in thousands." },
    { id: "1", text: "Then add a short note I can send to James." },
  ]);
  const [sent, setSent] = useState<string>();
  const remove = (id: string) =>
    setQueue((all) => all.filter((each) => each.id !== id));
  const add = (text: string) =>
    setQueue((all) => [...all, { id: String(nextId.current++), text }]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 254,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue((all) =>
            all.map((each) => (each.id === id ? { id, text } : each)),
          )
        }
        onRemove={remove}
        onSendNow={(id) => {
          setSent(queue.find((each) => each.id === id)?.text);
          remove(id);
        }}
      />
      <Composer
        working
        defaultValue="Put last year’s figures next to them."
        onSend={add}
        onQueue={add}
        onStop={() => console.log("stop")}
      />
      <p
        aria-live="polite"
        style={{
          minHeight: 20,
          margin: "var(--space-6) 0 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          lineHeight: "20px",
        }}
      >
        {sent !== undefined && "Sent: " + sent}
      </p>
    </div>
  );
}`},needs:{parts:[`composer`],packages:[]},title:e.scene,note:e.sceneNote,of:m})]})}export{h as default,d as meta};