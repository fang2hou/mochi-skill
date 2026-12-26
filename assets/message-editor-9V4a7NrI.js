import{$c as e,Ht as t,Qc as n,Vt as r,Wt as i,ci as a,dr as o,fr as s,pc as c,ui as l}from"./index-DdVsLJx9.js";import{r as u,t as d}from"./message-editor-Cye6Fs8b.js";var f=e(n(),1),p=c(),m={title:{ja:`メッセージの編集`,zh:`编辑消息`,en:`Message editor`},group:`agents`,order:26},h=a({ja:{basic:`その場で直す`,basicNote:`鉛筆を押すと直せます。Enterで送り、Escapeで取りやめます。`,versions:`版を行き来する`,scene:`直して送り直す`,sceneNote:`前の版と、そのときの回答にも戻れます。`,first:`出張の費用を教えてください。`,firstAnswer:`交通費と宿泊費は、実費を支給します。`,second:`出張の宿泊費に上限はありますか？`,secondAnswer:`はい。1泊につき12,000円までです。`,other:`書き直した内容への回答が、ここに表示されます。`},zh:{basic:`原处修改`,basicNote:`点铅笔即可修改，按 Enter 发送，按 Escape 取消。`,versions:`切换版本`,scene:`修改后重新发送`,sceneNote:`可以回到之前的版本和当时的回答。`,first:`请说一下出差的费用。`,firstAnswer:`交通费和住宿费按实际金额报销。`,second:`出差住宿有金额上限吗？`,secondAnswer:`有，每晚最多 500 元。`,other:`对修改后内容的回答会显示在这里。`},en:{basic:`Edit in place`,basicNote:`Press the pencil; Enter sends, Escape leaves it as it was.`,versions:`Between versions`,scene:`Change it and send it again`,sceneNote:`Earlier versions stay within reach, with the answers they had.`,first:`Are travel costs paid back?`,firstAnswer:`Yes, travel and hotels, at cost.`,second:`Is there a limit for hotels?`,secondAnswer:`Yes, £110 a night.`,other:`The answer to what you have changed appears here.`}});function g(){let e=l(h),[n,i]=(0,f.useState)(e.first);return(0,p.jsx)(r,{style:{width:640},children:(0,p.jsx)(t,{from:`user`,children:(0,p.jsx)(d,{text:n,onSend:i})})})}function _(){let[e,t]=(0,f.useState)(2);return(0,p.jsx)(u,{current:e,count:3,onCurrentChange:t})}function v(){let e=l(h),[n,a]=(0,f.useState)([{question:e.first,answer:e.firstAnswer},{question:e.second,answer:e.secondAnswer}]),[o,s]=(0,f.useState)(2),c=n[o-1];return(0,p.jsxs)(r,{style:{width:640},children:[(0,p.jsxs)(t,{from:`user`,children:[(0,p.jsx)(d,{text:c?.question??``,onSend:t=>{a([...n,{question:t,answer:e.other}]),s(n.length+1)}}),(0,p.jsx)(u,{current:o,count:n.length,onCurrentChange:s})]}),(0,p.jsx)(t,{from:`agent`,children:(0,p.jsx)(i,{children:c?.answer})})]})}function y(){let e=l(h);return(0,p.jsxs)(s,{children:[(0,p.jsx)(o,{id:`basic`,code:{ja:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("出張の費用を教えてください。");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("请说一下出差的费用。");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message } from "./ui/message";
import { EditableContent } from "./ui/message-editor";

export function Basic() {
  const [text, setText] = useState("Are travel costs paid back?");
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent text={text} onSend={setText} />
      </Message>
    </Conversation>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(o,{id:`versions`,code:{ja:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,zh:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`,en:`import { useState } from "react";
import { MessageVersions } from "./ui/message-editor";

export function Versions() {
  const [current, setCurrent] = useState(2);
  return (
    <MessageVersions current={current} count={3} onCurrentChange={setCurrent} />
  );
}`},needs:{parts:[],packages:[]},title:e.versions,of:_}),(0,p.jsx)(o,{id:`send-again`,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "出張の費用を教えてください。",
      answer: "交通費と宿泊費は、実費を支給します。",
    },
    {
      question: "出張の宿泊費に上限はありますか？",
      answer: "はい。1泊につき12,000円までです。",
    },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              {
                question,
                answer: "書き直した内容への回答が、ここに表示されます。",
              },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "请说一下出差的费用。",
      answer: "交通费和住宿费按实际金额报销。",
    },
    { question: "出差住宿有金额上限吗？", answer: "有，每晚最多 500 元。" },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              { question, answer: "对修改后内容的回答会显示在这里。" },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

export function SendAgain() {
  const [versions, setVersions] = useState([
    {
      question: "Are travel costs paid back?",
      answer: "Yes, travel and hotels, at cost.",
    },
    { question: "Is there a limit for hotels?", answer: "Yes, £110 a night." },
  ]);
  const [current, setCurrent] = useState(2);
  const shown = versions[current - 1];
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <EditableContent
          text={shown?.question ?? ""}
          onSend={(question) => {
            setVersions([
              ...versions,
              {
                question,
                answer: "The answer to what you have changed appears here.",
              },
            ]);
            setCurrent(versions.length + 1);
          }}
        />
        <MessageVersions
          current={current}
          count={versions.length}
          onCurrentChange={setCurrent}
        />
      </Message>
      <Message from="agent">
        <MessageContent>{shown?.answer}</MessageContent>
      </Message>
    </Conversation>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,m as meta};