import{t as e}from"./calendar-days-gvQwED_A.js";import{Ht as t,Kc as n,Ns as r,Vt as i,Wc as a,Wt as o,dc as s,dr as c,li as l,qc as u,si as d,ur as f,zc as p}from"./index-7LfY1whc.js";import{i as m,n as h,r as g,t as _}from"./suggestion-oyM-m61g.js";import{t as v}from"./marker-z--FLrCI.js";var y={name:`wallet`,size:24,node:[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]};y.node;var b=a(y),x=u(n(),1),S=s(),C={title:{ja:`質問の候補`,zh:`提问建议`,en:`Suggestion`},group:`agents`,order:18},w=d({ja:{basic:`基本`,prompt:`長い文を送る`,short:`経費の締め日`,promptNote:`ボタンには短く書き、prompt の文を送れます。`,grid:`会話のはじめに`,gridNote:`同じ幅で並び、押すとそのまま送られます。`,minutes:`今週の会議で決まったことをまとめてください`,trip:`来週の出張の費用を見積もってください`,mails:`返事がまだのお客さまを教えてください`,expenses:`経費の締め日はいつですか？`,sent:`送りました`,back:`候補に戻る`,follow:`回答のあとに`,followNote:`送ると候補は消え、質問として会話に残ります。`,answer:`経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。`,late:`締め日を過ぎたらどうなりますか？`,who:`誰が承認しますか？`,remind:`前の日に知らせてください`,disabled:`作業中`},zh:{basic:`基本用法`,prompt:`发送更长的话`,short:`报销截止日`,promptNote:`按钮上写得简短，发送的是 prompt 里的话。`,grid:`对话开始时`,gridNote:`宽度一致，点一下就直接发送。`,minutes:`请整理本周会议的决定事项`,trip:`请估算下周出差的费用`,mails:`哪些客户的邮件还没有回复？`,expenses:`报销的截止日是哪天？`,sent:`已发送`,back:`返回建议`,follow:`回答之后`,followNote:`发送后建议消失，问题留在对话里。`,answer:`报销的截止日是每月 25 日。这个月正好是星期五，请在当天下午五点之前提交。`,late:`过了截止日怎么办？`,who:`由谁审批？`,remind:`请提前一天提醒我`,disabled:`处理中`},en:{basic:`Basic`,prompt:`Sending more than it says`,short:`Expense deadline`,promptNote:`The button can be short and send the words in prompt.`,grid:`At the start of a conversation`,gridNote:`Equally wide, and one press sends the words.`,minutes:`Summarise what this week’s meetings decided`,trip:`Estimate the cost of next week’s trip`,mails:`Which customers are still waiting for a reply?`,expenses:`When is the deadline for expenses?`,sent:`Sent`,back:`Back to the suggestions`,follow:`After an answer`,followNote:`Once one is sent the suggestions go, and it stays in the conversation as a question.`,answer:`Expenses are due on the 25th of each month. That is a Friday this month, so please hand yours in by 5 pm that day.`,late:`What if I miss the deadline?`,who:`Who approves them?`,remind:`Remind me the day before`,disabled:`While it works`}});function T(){let e=l(w),[t,n]=(0,x.useState)();return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,S.jsxs)(h,{onSend:n,children:[(0,S.jsx)(_,{children:e.late}),(0,S.jsx)(_,{children:e.who}),(0,S.jsx)(_,{children:e.remind})]}),(0,S.jsx)(`p`,{style:{margin:0},"aria-live":`polite`,children:t})]})}function E(){let e=l(w),[t,n]=(0,x.useState)();return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,S.jsx)(h,{onSend:n,children:(0,S.jsx)(_,{prompt:e.expenses,children:e.short})}),(0,S.jsx)(`p`,{style:{margin:0},"aria-live":`polite`,children:t})]})}function D(){let e=l(w);return(0,S.jsxs)(h,{disabled:!0,children:[(0,S.jsx)(_,{children:e.late}),(0,S.jsx)(_,{children:e.who})]})}function O(){let n=l(w),[a,s]=(0,x.useState)();return(0,S.jsx)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:a===void 0?(0,S.jsxs)(h,{layout:`grid`,onSend:s,children:[(0,S.jsx)(_,{icon:m,children:n.minutes}),(0,S.jsx)(_,{icon:e,children:n.trip}),(0,S.jsx)(_,{icon:g,children:n.mails}),(0,S.jsx)(_,{icon:b,children:n.expenses})]}):(0,S.jsxs)(i,{children:[(0,S.jsx)(t,{from:`user`,children:(0,S.jsx)(o,{children:a})}),(0,S.jsx)(v,{icon:p,action:(0,S.jsx)(r,{tone:`quiet`,size:`tiny`,onClick:()=>s(void 0),children:n.back}),children:n.sent})]})})}function k(){let e=l(w),[n,r]=(0,x.useState)();return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640},children:[(0,S.jsxs)(i,{children:[(0,S.jsx)(t,{from:`user`,children:(0,S.jsx)(o,{children:e.expenses})}),(0,S.jsx)(t,{from:`agent`,children:(0,S.jsx)(o,{children:e.answer})}),n!==void 0&&(0,S.jsx)(t,{from:`user`,children:(0,S.jsx)(o,{children:n})})]}),n===void 0&&(0,S.jsxs)(h,{onSend:r,children:[(0,S.jsx)(_,{children:e.late}),(0,S.jsx)(_,{children:e.who}),(0,S.jsx)(_,{children:e.remind})]})]})}function A(){let e=l(w);return(0,S.jsxs)(c,{children:[(0,S.jsx)(f,{id:`basic`,code:{ja:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
        <Suggestion>誰が承認しますか？</Suggestion>
        <Suggestion>前の日に知らせてください</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>过了截止日怎么办？</Suggestion>
        <Suggestion>由谁审批？</Suggestion>
        <Suggestion>请提前一天提醒我</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>What if I miss the deadline?</Suggestion>
        <Suggestion>Who approves them?</Suggestion>
        <Suggestion>Remind me the day before</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`},needs:[],title:e.basic,of:T}),(0,S.jsx)(f,{id:`longer-prompt`,code:{ja:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="経費の締め日はいつですか？">
          経費の締め日
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="报销的截止日是哪天？">报销截止日</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="When is the deadline for expenses?">
          Expense deadline
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`},needs:[],title:e.prompt,note:e.promptNote,of:E}),(0,S.jsx)(f,{id:`disabled`,code:{ja:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
      <Suggestion>誰が承認しますか？</Suggestion>
    </SuggestionList>
  );
}`,zh:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>过了截止日怎么办？</Suggestion>
      <Suggestion>由谁审批？</Suggestion>
    </SuggestionList>
  );
}`,en:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>What if I miss the deadline?</Suggestion>
      <Suggestion>Who approves them?</Suggestion>
    </SuggestionList>
  );
}`},needs:[],title:e.disabled,of:D}),(0,S.jsx)(f,{id:`to-start`,code:{ja:`import {
  CalendarDays,
  Check,
  ListChecks,
  MailQuestion,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            今週の会議で決まったことをまとめてください
          </Suggestion>
          <Suggestion icon={CalendarDays}>
            来週の出張の費用を見積もってください
          </Suggestion>
          <Suggestion icon={MailQuestion}>
            返事がまだのお客さまを教えてください
          </Suggestion>
          <Suggestion icon={Wallet}>経費の締め日はいつですか？</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            icon={Check}
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                候補に戻る
              </Button>
            }
          >
            送りました
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,zh:`import {
  CalendarDays,
  Check,
  ListChecks,
  MailQuestion,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>请整理本周会议的决定事项</Suggestion>
          <Suggestion icon={CalendarDays}>请估算下周出差的费用</Suggestion>
          <Suggestion icon={MailQuestion}>
            哪些客户的邮件还没有回复？
          </Suggestion>
          <Suggestion icon={Wallet}>报销的截止日是哪天？</Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            icon={Check}
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                返回建议
              </Button>
            }
          >
            已发送
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,en:`import {
  CalendarDays,
  Check,
  ListChecks,
  MailQuestion,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            Summarise what this week’s meetings decided
          </Suggestion>
          <Suggestion icon={CalendarDays}>
            Estimate the cost of next week’s trip
          </Suggestion>
          <Suggestion icon={MailQuestion}>
            Which customers are still waiting for a reply?
          </Suggestion>
          <Suggestion icon={Wallet}>
            When is the deadline for expenses?
          </Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            icon={Check}
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                Back to the suggestions
              </Button>
            }
          >
            Sent
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`},needs:[`marker`,`message`],title:e.grid,note:e.gridNote,of:O}),(0,S.jsx)(f,{id:`follow-up`,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>経費の締め日はいつですか？</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
          <Suggestion>誰が承認しますか？</Suggestion>
          <Suggestion>前の日に知らせてください</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>报销的截止日是哪天？</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            报销的截止日是每月 25
            日。这个月正好是星期五，请在当天下午五点之前提交。
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>过了截止日怎么办？</Suggestion>
          <Suggestion>由谁审批？</Suggestion>
          <Suggestion>请提前一天提醒我</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>When is the deadline for expenses?</MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            Expenses are due on the 25th of each month. That is a Friday this
            month, so please hand yours in by 5 pm that day.
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>What if I miss the deadline?</Suggestion>
          <Suggestion>Who approves them?</Suggestion>
          <Suggestion>Remind me the day before</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`},needs:[`message`],title:e.follow,note:e.followNote,of:k})]})}export{A as default,C as meta};