import{Gc as e,Ht as t,Kc as n,Vt as r,Wt as i,ci as a,mr as o,oi as s,uc as c}from"./index-DISv5XuY.js";import{r as l,t as u}from"./message-editor-cSXjvSdb.js";var d=n(e(),1),f=c(),p={title:{ja:`メッセージの編集`,zh:`编辑消息`,en:`Message editor`},group:`agents`,order:26},m=s({ja:{scene:`直して送り直す`,sceneNote:`鉛筆を押すとその場で直せます。Enterで送り、Escapeで取りやめます。前の版と、そのときの回答にも戻れます。`,versions:[[`出張の費用を教えてください。`,`交通費と宿泊費は、実費を支給します。`],[`出張の宿泊費に上限はありますか？`,`はい。1泊につき12,000円までです。`]],other:`書き直した内容への回答が、ここに表示されます。`},zh:{scene:`修改后重新发送`,sceneNote:`点一下铅笔就能在原处修改，按 Enter 发送，按 Escape 取消。也可以回到之前的版本和当时的回答。`,versions:[[`请说一下出差的费用。`,`交通费和住宿费按实际金额报销。`],[`出差住宿有金额上限吗？`,`有，每晚最多 500 元。`]],other:`对修改后内容的回答会显示在这里。`},en:{scene:`Change it and send it again`,sceneNote:`The pencil lets you edit in place: Enter sends, Escape leaves it as it was. Earlier versions stay within reach, with the answers they had.`,versions:[[`What are the rules for travel costs?`,`Travel and hotels are paid back at cost.`],[`Is there a limit for hotels?`,`Yes, £110 a night.`]],other:`The answer to what you have changed appears here.`}});function h(){let e=a(m),[n,o]=(0,d.useState)(e.versions),[s,c]=(0,d.useState)(n.length),[p=``,h]=n[s-1]??[];return(0,f.jsxs)(r,{className:`pv-message-editor`,children:[(0,f.jsxs)(t,{from:`user`,children:[(0,f.jsx)(u,{text:p,onSend:t=>{o([...n,[t,e.other]]),c(n.length+1)}}),(0,f.jsx)(l,{current:s,count:n.length,onCurrentChange:c})]}),(0,f.jsx)(t,{from:`agent`,children:(0,f.jsx)(i,{children:h})})]})}function g(){let e=a(m);return(0,f.jsx)(o,{title:e.scene,props:[`EditableContent`,`MessageVersions`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

function Changed() {
  const [versions, setVersions] = useState([
  ["出張の費用を教えてください。", "交通費と宿泊費は、実費を支給します。"],
  ["出張の宿泊費に上限はありますか？", "はい。1泊につき12,000円までです。"],
]);
  const [current, setCurrent] = useState(versions.length);
  const [question = "", answer] = versions[current - 1] ?? [];
  return (
    <Conversation>
      <Message from="user">
        <EditableContent
          text={question}
          onSend={(text) => {
            setVersions([...versions, [text, "書き直した内容への回答が、ここに表示されます。"]]);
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
        <MessageContent>{answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

<Changed />`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

function Changed() {
  const [versions, setVersions] = useState([["请说一下出差的费用。", "交通费和住宿费按实际金额报销。"], ["出差住宿有金额上限吗？", "有，每晚最多 500 元。"]]);
  const [current, setCurrent] = useState(versions.length);
  const [question = "", answer] = versions[current - 1] ?? [];
  return (
    <Conversation>
      <Message from="user">
        <EditableContent
          text={question}
          onSend={(text) => {
            setVersions([...versions, [text, "对修改后内容的回答会显示在这里。"]]);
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
        <MessageContent>{answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

<Changed />`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { EditableContent, MessageVersions } from "./ui/message-editor";

function Changed() {
  const [versions, setVersions] = useState([
  [
    "What are the rules for travel costs?",
    "Travel and hotels are paid back at cost.",
  ],
  ["Is there a limit for hotels?", "Yes, £110 a night."],
]);
  const [current, setCurrent] = useState(versions.length);
  const [question = "", answer] = versions[current - 1] ?? [];
  return (
    <Conversation>
      <Message from="user">
        <EditableContent
          text={question}
          onSend={(text) => {
            setVersions([...versions, [text, "The answer to what you have changed appears here."]]);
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
        <MessageContent>{answer}</MessageContent>
      </Message>
    </Conversation>
  );
}

<Changed />`},children:(0,f.jsx)(h,{})})}export{g as default,p as meta};