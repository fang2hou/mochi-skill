import{Fn as e,Gc as t,Kc as n,ci as r,mr as i,oi as a,uc as o}from"./index-DxttYhgb.js";import{t as s}from"./message-queue-yFdOa65f.js";var c=n(t(),1),l=o(),u={title:{ja:`送信待ち`,zh:`待发消息`,en:`Message queue`},group:`agents`,order:25},d=a({ja:{scene:`回答を待つ間に書く`,sceneNote:`作業中に送った文章は、入力欄の上で順番を待ちます。編集、取り消し、すぐ送ることができます。`,first:`表の単位は万円にそろえてください。`,second:`終わったら、田村さんに送る短い説明も書いてください。`,draft:`去年の数字も並べてください。`,sent:`送信しました：`},zh:{scene:`等待回答时继续写`,sceneNote:`处理期间发出的内容会在输入框上方排队，可以编辑、移除，也可以立即发送。`,first:`表格的单位请统一用万元。`,second:`做完以后，再写一段发给陈立群的简短说明。`,draft:`请把去年的数字也列出来。`,sent:`已发送：`},en:{scene:`Write on while it answers`,sceneNote:`What you send while it works waits its turn above the box. You can edit it, remove it or send it at once.`,first:`Please show all amounts in thousands.`,second:`Then add a short note I can send to James.`,draft:`Put last year’s figures next to them.`,sent:`Sent: `}});function f(){let t=r(d),n=(0,c.useRef)(2),[a,o]=(0,c.useState)([{id:`0`,text:t.first},{id:`1`,text:t.second}]),[u,f]=(0,c.useState)(),p=e=>o(t=>t.filter(t=>t.id!==e)),m=e=>o(t=>[...t,{id:String(n.current++),text:e}]);return(0,l.jsx)(i,{title:t.scene,props:[`messages`,`onEdit`,`onRemove`,`onSendNow`],note:t.sceneNote,code:{ja:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue, type QueuedMessage } from "./ui/message-queue";

const nextId = useRef(2);
const [queue, setQueue] = useState<readonly QueuedMessage[]>([
  { id: "0", text: "表の単位は万円にそろえてください。" },
  { id: "1", text: "終わったら、田村さんに送る短い説明も書いてください。" },
]);
const [sent, setSent] = useState<string>();
const remove = (id: string) =>
  setQueue((all) => all.filter((each) => each.id !== id));
const add = (text: string) =>
  setQueue((all) => [...all, { id: String(nextId.current++), text }]);

<div>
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
    onStop={() => undefined}
  />
  <p aria-live="polite">
    {sent !== undefined && "送信しました：" + sent}
  </p>
</div>`,zh:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue, type QueuedMessage } from "./ui/message-queue";

const nextId = useRef(2);
const [queue, setQueue] = useState<readonly QueuedMessage[]>([
  { id: "0", text: "表格的单位请统一用万元。" },
  { id: "1", text: "做完以后，再写一段发给陈立群的简短说明。" },
]);
const [sent, setSent] = useState<string>();
const remove = (id: string) =>
  setQueue((all) => all.filter((each) => each.id !== id));
const add = (text: string) =>
  setQueue((all) => [...all, { id: String(nextId.current++), text }]);

<div>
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
    onStop={() => undefined}
  />
  <p aria-live="polite">
    {sent !== undefined && "已发送：" + sent}
  </p>
</div>`,en:`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue, type QueuedMessage } from "./ui/message-queue";

const nextId = useRef(2);
const [queue, setQueue] = useState<readonly QueuedMessage[]>([
  { id: "0", text: "Please show all amounts in thousands." },
  { id: "1", text: "Then add a short note I can send to James." },
]);
const [sent, setSent] = useState<string>();
const remove = (id: string) =>
  setQueue((all) => all.filter((each) => each.id !== id));
const add = (text: string) =>
  setQueue((all) => [...all, { id: String(nextId.current++), text }]);

<div>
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
    onStop={() => undefined}
  />
  <p aria-live="polite">
    {sent !== undefined && "Sent: " + sent}
  </p>
</div>`},children:(0,l.jsxs)(`div`,{className:`pv-message-queue`,children:[(0,l.jsx)(s,{messages:a,onEdit:(e,t)=>o(n=>n.map(n=>n.id===e?{id:e,text:t}:n)),onRemove:p,onSendNow:e=>{f(a.find(t=>t.id===e)?.text),p(e)}}),(0,l.jsx)(e,{working:!0,defaultValue:t.draft,onSend:m,onQueue:m,onStop:()=>void 0}),(0,l.jsx)(`p`,{className:`pv-message-queue__sent`,"aria-live":`polite`,children:u!==void 0&&t.sent+u})]})})}export{f as default,u as meta};