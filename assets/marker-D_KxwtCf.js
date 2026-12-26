import{t as e}from"./bookmark-BJ5JzNOl.js";import{$s as t,Ac as n,Dc as r,Mc as i,N as a,Nc as o,Or as s,Yr as c,Zr as l,bc as u,cs as d,gc as f,in as p,nn as m,s as h,tn as g,xs as _}from"./index-a251xKnj.js";import{t as v}from"./circle-stop-BXJ2EWo2.js";import{t as y}from"./marker-BtUHs_Jz.js";var b={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};b.node;var x=n(b),S=o(i(),1),C=t(),w={title:{ja:`会話の区切り`,zh:`对话标记`,en:`Marker`},group:`agents`,order:19},T=c({ja:{notes:`出来事と状態`,notesNote:`誰の発言でもない一行です。作業中の言葉には光が通り、読み上げでも伝わります。`,read:`ファイルを3つ読みました`,joined:`佐藤さんがこの会話に加わりました`,working:`予定表を確認しています`,condensing:`これまでの会話を要約しています`,stopped:`回答の途中で止めました`,again:`もう一度`,lines:`日付と区切り`,unread:`ここから未読です`,saved:`ここまでを保存しました`,scene:`会話の中で`,question:`会議室を金曜日の14時から取れますか？`,checking:`会議室の空きを確認しています`,checked:`会議室の空きを確認しました`,answer:`大きい会議室は埋まっていますが、2階の会議室が14時から16時まで空いています。`},zh:{notes:`事件与状态`,notesNote:`不属于任何人发言的一行。正在进行的事会有光经过，屏幕朗读也会念出来。`,read:`已阅读 3 个文件`,joined:`林晓雯加入了对话`,working:`正在查看日程表`,condensing:`正在整理之前的对话`,stopped:`回答中途停止了`,again:`重新回答`,lines:`日期与分隔`,unread:`以下是未读内容`,saved:`以上内容已保存`,scene:`在对话里`,question:`周五下午两点有空的会议室吗？`,checking:`正在查看会议室的空闲时间`,checked:`已查看会议室的空闲时间`,answer:`大会议室已被预订，二楼的会议室下午两点到四点有空。`},en:{notes:`Events and states`,notesNote:`A line that nobody has said. Light passes over what is still going on, and a screen reader says it too.`,read:`Read 3 files`,joined:`Emma joined the conversation`,working:`Checking the calendar`,condensing:`Summarising the conversation so far`,stopped:`You stopped this answer`,again:`Try again`,lines:`Dates and divisions`,unread:`New from here`,saved:`Saved up to here`,scene:`In a conversation`,question:`Is there a meeting room free on Friday at 2 pm?`,checking:`Checking the meeting rooms`,checked:`Checked the meeting rooms`,answer:`The large room is taken, but the one on the second floor is free from 2 to 4 pm.`}}),E=new Date(2026,11,24).getTime(),D=4200;function O(){let t=l(T);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(h,{title:t.notes,props:[`icon`,`leading`,`working`,`action`],note:t.notesNote,code:{ja:`import { CircleStop, FileText, RotateCcw, UserRound } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

<div>
  <Marker icon={FileText}>ファイルを3つ読みました</Marker>
  <Marker icon={UserRound}>佐藤さんがこの会話に加わりました</Marker>
  <Marker working>予定表を確認しています</Marker>
  <Marker leading={<Spinner />} role="status">
    これまでの会話を要約しています
  </Marker>
  <Marker
    icon={CircleStop}
    action={
      <Button
        tone="quiet"
        size="tiny"
        leading={<Icon icon={RotateCcw} size={14} />}
      >
        もう一度
      </Button>
    }
  >
    回答の途中で止めました
  </Marker>
</div>`,zh:`import { CircleStop, FileText, RotateCcw, UserRound } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

<div>
  <Marker icon={FileText}>已阅读 3 个文件</Marker>
  <Marker icon={UserRound}>林晓雯加入了对话</Marker>
  <Marker working>正在查看日程表</Marker>
  <Marker leading={<Spinner />} role="status">
    正在整理之前的对话
  </Marker>
  <Marker
    icon={CircleStop}
    action={
      <Button
        tone="quiet"
        size="tiny"
        leading={<Icon icon={RotateCcw} size={14} />}
      >
        重新回答
      </Button>
    }
  >
    回答中途停止了
  </Marker>
</div>`,en:`import { CircleStop, FileText, RotateCcw, UserRound } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

<div>
  <Marker icon={FileText}>Read 3 files</Marker>
  <Marker icon={UserRound}>Emma joined the conversation</Marker>
  <Marker working>Checking the calendar</Marker>
  <Marker leading={<Spinner />} role="status">
    Summarising the conversation so far
  </Marker>
  <Marker
    icon={CircleStop}
    action={
      <Button
        tone="quiet"
        size="tiny"
        leading={<Icon icon={RotateCcw} size={14} />}
      >
        Try again
      </Button>
    }
  >
    You stopped this answer
  </Marker>
</div>`},children:(0,C.jsxs)(`div`,{className:`pv-marker`,children:[(0,C.jsx)(y,{icon:u,children:t.read}),(0,C.jsx)(y,{icon:x,children:t.joined}),(0,C.jsx)(y,{working:!0,children:t.working}),(0,C.jsx)(y,{leading:(0,C.jsx)(s,{}),role:`status`,children:t.condensing}),(0,C.jsx)(y,{icon:v,action:(0,C.jsx)(_,{tone:`quiet`,size:`tiny`,leading:(0,C.jsx)(d,{icon:f,size:14}),children:t.again}),children:t.stopped})]})}),(0,C.jsx)(h,{title:t.lines,props:[`line`],code:{ja:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

const day = new Date(2026, 11, 24).getTime();

<div>
  <Marker line>
    <DayLabel at={day} size="small" />
  </Marker>
  <Marker line>ここから未読です</Marker>
  <Marker line icon={Bookmark}>
    ここまでを保存しました
  </Marker>
</div>`,zh:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

const day = new Date(2026, 11, 24).getTime();

<div>
  <Marker line>
    <DayLabel at={day} size="small" />
  </Marker>
  <Marker line>以下是未读内容</Marker>
  <Marker line icon={Bookmark}>
    以上内容已保存
  </Marker>
</div>`,en:`import { Bookmark } from "lucide-react";
import { DayLabel } from "./ui/day-label";
import { Marker } from "./ui/marker";

const day = new Date(2026, 11, 24).getTime();

<div>
  <Marker line>
    <DayLabel at={day} size="small" />
  </Marker>
  <Marker line>New from here</Marker>
  <Marker line icon={Bookmark}>
    Saved up to here
  </Marker>
</div>`},children:(0,C.jsxs)(`div`,{className:`pv-marker`,children:[(0,C.jsx)(y,{line:!0,children:(0,C.jsx)(a,{at:E,size:`small`})}),(0,C.jsx)(y,{line:!0,children:t.unread}),(0,C.jsx)(y,{line:!0,icon:e,children:t.saved})]})}),(0,C.jsx)(h,{title:t.scene,code:{ja:`import { Check, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

const day = new Date(2026, 11, 24).getTime();

const checksMs = 4200;

function Scene() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), checksMs);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation>
      <Marker line>
        <DayLabel at={day} size="small" />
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
              leading={<Icon icon={RotateCcw} size={14} />}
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
        {checking ? "会議室の空きを確認しています" : "会議室の空きを確認しました"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>大きい会議室は埋まっていますが、2階の会議室が14時から16時まで空いています。</MessageContent>
        </Message>
      )}
    </Conversation>
  );
}

<Scene />`,zh:`import { Check, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

const day = new Date(2026, 11, 24).getTime();

const checksMs = 4200;

function Scene() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), checksMs);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation>
      <Marker line>
        <DayLabel at={day} size="small" />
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
              leading={<Icon icon={RotateCcw} size={14} />}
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
          <MessageContent>大会议室已被预订，二楼的会议室下午两点到四点有空。</MessageContent>
        </Message>
      )}
    </Conversation>
  );
}

<Scene />`,en:`import { Check, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

const day = new Date(2026, 11, 24).getTime();

const checksMs = 4200;

function Scene() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), checksMs);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation>
      <Marker line>
        <DayLabel at={day} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>Is there a meeting room free on Friday at 2 pm?</MessageContent>
      </Message>
      <Marker
        working={checking}
        icon={checking ? undefined : Check}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCcw} size={14} />}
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
          <MessageContent>The large room is taken, but the one on the second floor is free from 2 to 4 pm.</MessageContent>
        </Message>
      )}
    </Conversation>
  );
}

<Scene />`},children:(0,C.jsx)(k,{})})]})}function k(){let e=l(T),[t,n]=(0,S.useState)(0),[i,o]=(0,S.useState)(!0);return(0,S.useEffect)(()=>{let e=window.setTimeout(()=>o(!1),D);return()=>window.clearTimeout(e)},[t]),(0,C.jsxs)(g,{className:`pv-marker`,children:[(0,C.jsx)(y,{line:!0,children:(0,C.jsx)(a,{at:E,size:`small`})}),(0,C.jsx)(m,{from:`user`,children:(0,C.jsx)(p,{children:e.question})}),(0,C.jsx)(y,{working:i,icon:i?void 0:r,action:i?void 0:(0,C.jsx)(_,{tone:`quiet`,size:`tiny`,leading:(0,C.jsx)(d,{icon:f,size:14}),onClick:()=>{o(!0),n(t+1)},children:e.again}),children:i?e.checking:e.checked}),!i&&(0,C.jsx)(m,{from:`agent`,children:(0,C.jsx)(p,{children:e.answer})})]})}export{O as default,w as meta};