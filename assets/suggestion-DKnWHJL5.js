import{t as e}from"./calendar-days-R3nS8yWO.js";import{Gc as t,Ht as n,Kc as r,Ms as i,Rc as a,Uc as o,Vt as s,Wt as c,ci as l,mr as u,oi as d,uc as f}from"./index-xfvUetMA.js";import{i as p,n as m,r as h,t as g}from"./suggestion-CkroBzSe.js";import{t as _}from"./marker-CBwWDXZP.js";var v={name:`wallet`,size:24,node:[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]};v.node;var y=o(v),b=r(t(),1),x=f(),S={title:{ja:`質問の候補`,zh:`提问建议`,en:`Suggestion`},group:`agents`,order:18},C=d({ja:{grid:`会話のはじめに`,gridNote:`同じ幅で並び、押すとそのまま送られます。`,minutes:`今週の会議で決まったことをまとめてください`,trip:`来週の出張の費用を見積もってください`,mails:`返事がまだのお客さまを教えてください`,expenses:`経費の締め日はいつですか？`,sent:`送りました`,back:`候補に戻る`,follow:`回答のあとに`,followNote:`送ると候補は消え、質問として会話に残ります。`,answer:`経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。`,late:`締め日を過ぎたらどうなりますか？`,who:`誰が承認しますか？`,remind:`前の日に知らせてください`,disabled:`作業中`},zh:{grid:`对话开始时`,gridNote:`宽度一致，点一下就直接发送。`,minutes:`请整理本周会议的决定事项`,trip:`请估算下周出差的费用`,mails:`哪些客户的邮件还没有回复？`,expenses:`报销的截止日是哪天？`,sent:`已发送`,back:`返回建议`,follow:`回答之后`,followNote:`发送后建议消失，问题留在对话里。`,answer:`报销的截止日是每月 25 日。这个月正好是星期五，请在当天下午五点之前提交。`,late:`过了截止日怎么办？`,who:`由谁审批？`,remind:`请提前一天提醒我`,disabled:`处理中`},en:{grid:`At the start of a conversation`,gridNote:`Equally wide, and one press sends the words.`,minutes:`Summarise what this week’s meetings decided`,trip:`Estimate the cost of next week’s trip`,mails:`Which customers are still waiting for a reply?`,expenses:`When is the deadline for expenses?`,sent:`Sent`,back:`Back to the suggestions`,follow:`After an answer`,followNote:`Once one is sent the suggestions go, and it stays in the conversation as a question.`,answer:`Expenses are due on the 25th of each month. That is a Friday this month, so please hand yours in by 5 pm that day.`,late:`What if I miss the deadline?`,who:`Who approves them?`,remind:`Remind me the day before`,disabled:`While it works`}});function w(){let t=l(C),[r,o]=(0,b.useState)(),[d,f]=(0,b.useState)();return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(u,{title:t.grid,props:[`layout`,`icon`,`onSend`],note:t.gridNote,code:{ja:`import {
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

const [first, setFirst] = useState<string>();

<div>
  {first === undefined ? (
    <SuggestionList layout="grid" onSend={setFirst}>
      <Suggestion icon={ListChecks}>今週の会議で決まったことをまとめてください</Suggestion>
      <Suggestion icon={CalendarDays}>来週の出張の費用を見積もってください</Suggestion>
      <Suggestion icon={MailQuestion}>返事がまだのお客さまを教えてください</Suggestion>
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
</div>`,zh:`import {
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

const [first, setFirst] = useState<string>();

<div>
  {first === undefined ? (
    <SuggestionList layout="grid" onSend={setFirst}>
      <Suggestion icon={ListChecks}>请整理本周会议的决定事项</Suggestion>
      <Suggestion icon={CalendarDays}>请估算下周出差的费用</Suggestion>
      <Suggestion icon={MailQuestion}>哪些客户的邮件还没有回复？</Suggestion>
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
</div>`,en:`import {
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

const [first, setFirst] = useState<string>();

<div>
  {first === undefined ? (
    <SuggestionList layout="grid" onSend={setFirst}>
      <Suggestion icon={ListChecks}>Summarise what this week’s meetings decided</Suggestion>
      <Suggestion icon={CalendarDays}>Estimate the cost of next week’s trip</Suggestion>
      <Suggestion icon={MailQuestion}>Which customers are still waiting for a reply?</Suggestion>
      <Suggestion icon={Wallet}>When is the deadline for expenses?</Suggestion>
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
</div>`},children:(0,x.jsx)(`div`,{className:`pv-suggestion`,children:r===void 0?(0,x.jsxs)(m,{layout:`grid`,onSend:o,children:[(0,x.jsx)(g,{icon:p,children:t.minutes}),(0,x.jsx)(g,{icon:e,children:t.trip}),(0,x.jsx)(g,{icon:h,children:t.mails}),(0,x.jsx)(g,{icon:y,children:t.expenses})]}):(0,x.jsxs)(s,{children:[(0,x.jsx)(n,{from:`user`,children:(0,x.jsx)(c,{children:r})}),(0,x.jsx)(_,{icon:a,action:(0,x.jsx)(i,{tone:`quiet`,size:`tiny`,onClick:()=>o(void 0),children:t.back}),children:t.sent})]})})}),(0,x.jsx)(u,{title:t.follow,note:t.followNote,code:{ja:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

const [asked, setAsked] = useState<string>();

<div>
  <Conversation>
    <Message from="user">
      <MessageContent>経費の締め日はいつですか？</MessageContent>
    </Message>
    <Message from="agent">
      <MessageContent>経費の締め日は毎月25日です。今月は金曜日にあたるので、当日の17時までに申請してください。</MessageContent>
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
</div>`,zh:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

const [asked, setAsked] = useState<string>();

<div>
  <Conversation>
    <Message from="user">
      <MessageContent>报销的截止日是哪天？</MessageContent>
    </Message>
    <Message from="agent">
      <MessageContent>报销的截止日是每月 25 日。这个月正好是星期五，请在当天下午五点之前提交。</MessageContent>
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
</div>`,en:`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

const [asked, setAsked] = useState<string>();

<div>
  <Conversation>
    <Message from="user">
      <MessageContent>When is the deadline for expenses?</MessageContent>
    </Message>
    <Message from="agent">
      <MessageContent>Expenses are due on the 25th of each month. That is a Friday this month, so please hand yours in by 5 pm that day.</MessageContent>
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
</div>`},children:(0,x.jsxs)(`div`,{className:`pv-suggestion`,children:[(0,x.jsxs)(s,{children:[(0,x.jsx)(n,{from:`user`,children:(0,x.jsx)(c,{children:t.expenses})}),(0,x.jsx)(n,{from:`agent`,children:(0,x.jsx)(c,{children:t.answer})}),d!==void 0&&(0,x.jsx)(n,{from:`user`,children:(0,x.jsx)(c,{children:d})})]}),d===void 0&&(0,x.jsxs)(m,{onSend:f,children:[(0,x.jsx)(g,{children:t.late}),(0,x.jsx)(g,{children:t.who}),(0,x.jsx)(g,{children:t.remind})]})]})}),(0,x.jsx)(u,{title:t.disabled,props:[`disabled`],code:{ja:`import { Suggestion, SuggestionList } from "./ui/suggestion";

<SuggestionList disabled>
  <Suggestion>締め日を過ぎたらどうなりますか？</Suggestion>
  <Suggestion>誰が承認しますか？</Suggestion>
</SuggestionList>`,zh:`import { Suggestion, SuggestionList } from "./ui/suggestion";

<SuggestionList disabled>
  <Suggestion>过了截止日怎么办？</Suggestion>
  <Suggestion>由谁审批？</Suggestion>
</SuggestionList>`,en:`import { Suggestion, SuggestionList } from "./ui/suggestion";

<SuggestionList disabled>
  <Suggestion>What if I miss the deadline?</Suggestion>
  <Suggestion>Who approves them?</Suggestion>
</SuggestionList>`},children:(0,x.jsxs)(m,{disabled:!0,children:[(0,x.jsx)(g,{children:t.late}),(0,x.jsx)(g,{children:t.who})]})})]})}export{w as default,S as meta};