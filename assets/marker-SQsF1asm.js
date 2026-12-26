import{t as e}from"./bookmark-BOna2hdu.js";import{$c as t,Fs as n,Ht as r,Kc as i,Pc as a,Qc as o,Ss as s,T as c,Vt as l,Wt as u,ci as d,dr as f,fr as p,pc as m,ui as h,zc as g,zr as _}from"./index-BarDOCiV.js";import{t as v}from"./circle-stop-CRXyFQfc.js";import{t as y}from"./user-round-Bfk1Mcx5.js";import{t as b}from"./marker-C63h0Rz6.js";var x=t(o(),1),S=m(),C={title:{ja:`会話の区切り`,zh:`对话标记`,en:`Marker`},group:`agents`,order:19},w=d({ja:{basic:`基本`,busy:`作業中`,action:`ボタン付き`,notes:`アイコンと回る印`,notesNote:`誰の発言でもない一行です。`,busyNote:`作業中の言葉には光が通り、読み上げでも伝わります。`,read:`ファイルを3つ読みました`,joined:`佐藤さんがこの会話に加わりました`,working:`予定表を確認しています`,condensing:`これまでの会話を要約しています`,stopped:`回答の途中で止めました`,again:`もう一度`,lines:`日付と区切り`,unread:`ここから未読です`,saved:`ここまでを保存しました`,scene:`会話の中で`,question:`会議室を金曜日の14時から取れますか？`,checking:`会議室の空きを確認しています`,checked:`会議室の空きを確認しました`,answer:`大きい会議室は埋まっていますが、2階の会議室が14時から16時まで空いています。`},zh:{basic:`基本用法`,busy:`进行中`,action:`带按钮`,notes:`图标与转圈`,notesNote:`不属于任何人发言的一行。`,busyNote:`正在进行的事会有光经过，屏幕朗读也会念出来。`,read:`已阅读 3 个文件`,joined:`林晓雯加入了对话`,working:`正在查看日程表`,condensing:`正在整理之前的对话`,stopped:`回答中途停止了`,again:`重新回答`,lines:`日期与分隔`,unread:`以下是未读内容`,saved:`以上内容已保存`,scene:`在对话里`,question:`周五下午两点有空的会议室吗？`,checking:`正在查看会议室的空闲时间`,checked:`已查看会议室的空闲时间`,answer:`大会议室已被预订，二楼的会议室下午两点到四点有空。`},en:{basic:`Basic`,busy:`Still going on`,action:`With a button`,notes:`Icon or spinner`,notesNote:`A line that nobody has said.`,busyNote:`Light passes over what is still going on, and a screen reader says it too.`,read:`Read 3 files`,joined:`Emma joined the conversation`,working:`Checking the calendar`,condensing:`Summarising the conversation so far`,stopped:`You stopped this answer`,again:`Try again`,lines:`Dates and divisions`,unread:`New from here`,saved:`Saved up to here`,scene:`In a conversation`,question:`Is there a meeting room free on Friday at 2 pm?`,checking:`Checking the meeting rooms`,checked:`Checked the meeting rooms`,answer:`The large room is taken, but the one on the second floor is free from 2 to 4 pm.`}});function T(){let e=h(w);return(0,S.jsx)(b,{icon:g,children:e.read})}function E(){let e=h(w);return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`},children:[(0,S.jsx)(b,{icon:y,children:e.joined}),(0,S.jsx)(b,{leading:(0,S.jsx)(_,{}),role:`status`,children:e.condensing})]})}function D(){let e=h(w);return(0,S.jsx)(b,{working:!0,children:e.working})}function O(){let e=h(w);return(0,S.jsx)(b,{icon:v,action:(0,S.jsx)(n,{tone:`quiet`,size:`tiny`,leading:(0,S.jsx)(s,{icon:a,size:14}),children:e.again}),children:e.stopped})}function k(){let t=h(w);return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:560},children:[(0,S.jsx)(b,{line:!0,children:(0,S.jsx)(c,{at:new Date(2026,11,24).getTime(),size:`small`})}),(0,S.jsx)(b,{line:!0,children:t.unread}),(0,S.jsx)(b,{line:!0,icon:e,children:t.saved})]})}function A(){let e=h(w),[t,o]=(0,x.useState)(0),[d,f]=(0,x.useState)(!0);return(0,x.useEffect)(()=>{let e=window.setTimeout(()=>f(!1),4200);return()=>window.clearTimeout(e)},[t]),(0,S.jsxs)(l,{style:{width:560},children:[(0,S.jsx)(b,{line:!0,children:(0,S.jsx)(c,{at:new Date(2026,11,24).getTime(),size:`small`})}),(0,S.jsx)(r,{from:`user`,children:(0,S.jsx)(u,{children:e.question})}),(0,S.jsx)(b,{working:d,icon:d?void 0:i,action:d?void 0:(0,S.jsx)(n,{tone:`quiet`,size:`tiny`,leading:(0,S.jsx)(s,{icon:a,size:14}),onClick:()=>{f(!0),o(t+1)},children:e.again}),children:d?e.checking:e.checked}),!d&&(0,S.jsx)(r,{from:`agent`,children:(0,S.jsx)(u,{children:e.answer})})]})}function j(){let e=h(w);return(0,S.jsxs)(p,{children:[(0,S.jsx)(f,{id:`basic`,code:{ja:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>ファイルを3つ読みました</Marker>;
}`,zh:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>已阅读 3 个文件</Marker>;
}`,en:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>Read 3 files</Marker>;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.notesNote,of:T}),(0,S.jsx)(f,{id:`with-icon`,code:{ja:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>佐藤さんがこの会話に加わりました</Marker>
      <Marker leading={<Spinner />} role="status">
        これまでの会話を要約しています
      </Marker>
    </div>
  );
}`,zh:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>林晓雯加入了对话</Marker>
      <Marker leading={<Spinner />} role="status">
        正在整理之前的对话
      </Marker>
    </div>
  );
}`,en:`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>Emma joined the conversation</Marker>
      <Marker leading={<Spinner />} role="status">
        Summarising the conversation so far
      </Marker>
    </div>
  );
}`},needs:{parts:[`spinner`],packages:[]},title:e.notes,of:E}),(0,S.jsx)(f,{id:`working`,code:{ja:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>予定表を確認しています</Marker>;
}`,zh:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>正在查看日程表</Marker>;
}`,en:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>Checking the calendar</Marker>;
}`},needs:{parts:[],packages:[]},title:e.busy,note:e.busyNote,of:D}),(0,S.jsx)(f,{id:`with-action`,code:{ja:`import { CircleStop, RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      icon={CircleStop}
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          もう一度
        </Button>
      }
    >
      回答の途中で止めました
    </Marker>
  );
}`,zh:`import { CircleStop, RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      icon={CircleStop}
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          重新回答
        </Button>
      }
    >
      回答中途停止了
    </Marker>
  );
}`,en:`import { CircleStop, RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      icon={CircleStop}
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          Try again
        </Button>
      }
    >
      You stopped this answer
    </Marker>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.action,of:O}),(0,S.jsx)(f,{id:`lines`,code:{ja:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>ここから未読です</Marker>
      <Marker line icon={Bookmark}>
        ここまでを保存しました
      </Marker>
    </div>
  );
}`,zh:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>以下是未读内容</Marker>
      <Marker line icon={Bookmark}>
        以上内容已保存
      </Marker>
    </div>
  );
}`,en:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>New from here</Marker>
      <Marker line icon={Bookmark}>
        Saved up to here
      </Marker>
    </div>
  );
}`},needs:{parts:[`day-label`],packages:[]},title:e.lines,of:k}),(0,S.jsx)(f,{id:`in-a-conversation`,code:{ja:`import { Check, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>会議室を金曜日の14時から取れますか？</MessageContent>
      </Message>
      <Marker
        working={checking}
        icon={checking ? undefined : Check}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              もう一度
            </Button>
          )
        }
      >
        {checking
          ? "会議室の空きを確認しています"
          : "会議室の空きを確認しました"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            大きい会議室は埋まっていますが、2階の会議室が14時から16時まで空いています。
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,zh:`import { Check, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>周五下午两点有空的会议室吗？</MessageContent>
      </Message>
      <Marker
        working={checking}
        icon={checking ? undefined : Check}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              重新回答
            </Button>
          )
        }
      >
        {checking ? "正在查看会议室的空闲时间" : "已查看会议室的空闲时间"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            大会议室已被预订，二楼的会议室下午两点到四点有空。
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,en:`import { Check, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DayLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>
          Is there a meeting room free on Friday at 2 pm?
        </MessageContent>
      </Message>
      <Marker
        working={checking}
        icon={checking ? undefined : Check}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              Try again
            </Button>
          )
        }
      >
        {checking ? "Checking the meeting rooms" : "Checked the meeting rooms"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            The large room is taken, but the one on the second floor is free
            from 2 to 4 pm.
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`},needs:{parts:[`button`,`day-label`,`message`],packages:[]},title:e.scene,of:A})]})}export{j as default,C as meta};