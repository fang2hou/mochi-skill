import{Gc as e,Gt as t,Ht as n,In as r,Kc as i,Ms as a,T as o,Uc as s,Ut as c,Wt as l,ci as u,cr as d,oi as f,sr as p,uc as m,ys as h,zr as g}from"./index-Bj-FjBIv.js";import{n as _,t as v}from"./chat-thread-CiHOyb7M.js";import{t as y}from"./marker-DaPrLriR.js";var b={name:`corner-left-up`,size:24,node:[[`path`,{d:`M14 9 9 4 4 9`,key:`1af5af`}],[`path`,{d:`M20 20h-7a4 4 0 0 1-4-4V4`,key:`1blwi3`}]]};b.node;var x=s(b),S=i(e(),1),C=m(),w={title:{ja:`会話のスレッド`,zh:`对话流`,en:`Chat thread`},group:`agents`,order:0},T=f({ja:{basic:`基本`,live:`質問から回答まで`,liveNote:`送った質問は上へ移り、回答はその下に伸びます。最後まで見ている間は文章を追い、少しでも上へ戻すと、その場にとどまります。`,thinking:`考えています`,question:`新しい取引先を登録するには、何が必要ですか？`,answer:`取引先の正式な名称、住所、振込先の口座、担当者の連絡先が必要です。口座は、通帳の写しか請求書で確かめてください。`,draft:`登録が終わるまでの流れも教えてください。`,reply:[`登録は、申請、確認、承認の順に進み、早ければ3営業日で終わります。`,`まず、申請書に取引先の情報を書き、口座を確かめた書類を付けて経理部へ出します。名称は登記のとおりに書いてください。略した名称で出すと、ほとんどの場合は差し戻しになります。`,`次に、経理部が口座の名義と、同じ取引先がすでに登録されていないかを確かめます。ここまでに1日から2日かかります。月末の3日間は請求書の処理が重なるため、もう1日見ておくと安心です。`,`最後に、部長が承認すると登録が終わり、申請した方へ通知が届きます。通知が届いた日から、発注書と請求書にその取引先を選べるようになります。`,`急ぐ場合は、申請書の備考に希望日と理由を書いてください。初回の取引額が100万円を超えるときは、契約書の写しも一緒に出すと、確認が一度で済みます。`],long:`長い会話`,longNote:`上へ近づくと、以前のやり取りが読み込まれます。読んでいる行は動きません。`,first:`読み込んだ最初の質問へ`,lastWeek:`先週の木曜日へ`,ask:`昨日の受注は何件でしたか？`,report:(e,t)=>t>=0?`昨日の受注は${e}件で、前の営業日より${t}件増えました。`:`昨日の受注は${e}件で、前の営業日より${-t}件減りました。`,remarks:[`出荷は予定どおり進んでいます。`,`在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。`,`数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。`,`急ぎの注文はありませんでした。`]},zh:{basic:`基本用法`,live:`从提问到回答`,liveNote:`发出的问题会移到上方，回答在它下面展开。停在末尾时，画面跟着文字走；只要往上翻一点，画面就停在原处。`,thinking:`正在思考`,question:`登记新客户需要准备什么？`,answer:`需要客户的正式名称、地址、收款账户和联系人的联系方式。账户信息请对照开户证明或发票确认。`,draft:`请再说明一下登记的流程。`,reply:[`登记依次经过申请、核对和审批，最快三个工作日完成。`,`先填写申请表，附上能证明账户的材料，提交给财务部。名称要与营业执照一致，写简称的申请多半会被退回。`,`接着由财务部核对账户名称，并确认系统里没有重复的客户。这一步需要一到两天。月底的三天要集中处理发票，最好再多留一天。`,`最后由部门经理审批。通过后申请人会收到通知，从当天起就可以在订单和发票里选择这位客户。`,`如果时间紧，请在备注里写明希望完成的日期和原因。首次交易金额超过十万元时，把合同副本一起提交，核对一次就能通过。`],long:`很长的对话`,longNote:`接近顶部时会载入更早的对话，正在读的那一行不会移动。`,first:`跳到已载入的第一个问题`,lastWeek:`跳到上周四`,ask:`昨天有多少订单？`,report:(e,t)=>t>=0?`昨天共有 ${e} 笔订单，比前一个工作日多 ${t} 笔。`:`昨天共有 ${e} 笔订单，比前一个工作日少 ${-t} 笔。`,remarks:[`发货按计划进行。`,`有一件商品库存不足，正在向仓库确认到货日期。`,`有两位客户希望修改数量，上午联系的话还赶得上今天发货。`,`没有加急订单。`]},en:{basic:`Basic`,live:`From question to answer`,liveNote:`The question you send moves to the top and the answer grows below it. The view follows while you are at the end, and stays where it is as soon as you scroll up.`,thinking:`Thinking`,question:`What do I need to register a new supplier?`,answer:`You need the supplier’s registered name, address, bank details and a contact person. Please check the bank details against a statement or an invoice.`,draft:`How does the registration work, step by step?`,reply:[`A registration is requested, checked and approved. It takes three working days at best.`,`First, fill in the request form, attach the document that confirms the bank details, and send both to accounting. Use the name exactly as it is registered; requests with a shortened name usually come back.`,`Next, accounting checks the name on the account and makes sure the supplier is not in the system already. Allow one or two days for this, and one more during the last three days of the month, when the invoices are processed.`,`Finally, the head of department approves the request and you get a message. From that day you can choose the supplier in orders and invoices.`,`If it is urgent, write the date you need and the reason in the notes. When the first order is above £10,000, send a copy of the contract as well, so that one check is enough.`],long:`A long conversation`,longNote:`Earlier messages load as you come near the top, and the line you are reading stays where it is.`,first:`To the first question loaded`,lastWeek:`To last Thursday`,ask:`How many orders came in yesterday?`,report:(e,t)=>t>=0?`There were ${e} orders yesterday, ${t} more than on the working day before.`:`There were ${e} orders yesterday, ${-t} fewer than on the working day before.`,remarks:[`Shipping is on schedule.`,`One product is short in stock; the warehouse is checking when more arrives.`,`Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.`,`There were no urgent orders.`]}}),E={display:`flex`,flexDirection:`column`,width:`100%`,height:520};function D(){let e=u(T);return(0,C.jsx)(`div`,{style:{...E,height:280},children:(0,C.jsxs)(v,{children:[(0,C.jsx)(_,{message:`question`,startsTurn:!0,children:(0,C.jsx)(n,{from:`user`,children:(0,C.jsx)(l,{children:e.question})})}),(0,C.jsx)(_,{message:`answer`,children:(0,C.jsx)(n,{from:`agent`,children:(0,C.jsx)(l,{children:e.answer})})})]})})}function O(){let e=u(T),[i,a]=(0,S.useState)(e.draft),[o,s]=(0,S.useState)([]),[d,f]=(0,S.useState)(0),[p,m]=(0,S.useState)(!1),h=e.reply.join(`
`);return(0,S.useEffect)(()=>{if(!p)return;let e=window.setTimeout(()=>{f(d+3),d+3>=h.length&&m(!1)},d===0?1200:40);return()=>window.clearTimeout(e)},[p,d,h]),(0,C.jsx)(`div`,{style:E,children:(0,C.jsxs)(v,{writing:p,foot:(0,C.jsx)(r,{value:i,onValueChange:a,onSend:e=>{s([...o,e]),a(``),f(0),m(!0)},working:p,onStop:()=>m(!1),maxRows:3}),children:[(0,C.jsx)(_,{message:`question`,startsTurn:!0,children:(0,C.jsx)(n,{from:`user`,children:(0,C.jsx)(l,{children:e.question})})}),(0,C.jsx)(_,{message:`answer`,children:(0,C.jsx)(n,{from:`agent`,children:(0,C.jsx)(l,{children:e.answer})})}),o.flatMap((r,i)=>{let a=i===o.length-1,s=a?h.slice(0,d):h;return[(0,C.jsx)(_,{message:`q${i}`,startsTurn:!0,children:(0,C.jsx)(n,{from:`user`,children:(0,C.jsx)(l,{children:r})})},`q${i}`),(0,C.jsx)(_,{message:`a${i}`,children:(0,C.jsxs)(n,{from:`agent`,writing:a&&p,children:[(0,C.jsx)(l,{children:s===``?(0,C.jsx)(g,{active:a&&p,children:e.thinking}):s.split(`
`).map((e,t)=>(0,C.jsx)(`p`,{children:e},t))}),(0,C.jsx)(c,{children:(0,C.jsx)(t,{})})]})},`a${i}`)]})]})})}var k=Array.from({length:280},(e,t)=>new Date(2026,11,24-t)).filter(e=>e.getDay()%6!=0).map(e=>e.getTime()),A=e=>18+e*37%23,j=(0,S.memo)(function({day:e}){let t=u(T),r=A(e);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(_,{message:`date-${e}`,children:(0,C.jsx)(y,{line:!0,children:(0,C.jsx)(o,{at:k[e]??0,size:`small`})})}),(0,C.jsx)(_,{message:`ask-${e}`,startsTurn:!0,children:(0,C.jsx)(n,{from:`user`,children:(0,C.jsx)(l,{children:t.ask})})}),(0,C.jsx)(_,{message:`report-${e}`,children:(0,C.jsx)(n,{from:`agent`,children:(0,C.jsxs)(l,{children:[(0,C.jsx)(`p`,{children:t.report(r,r-A(e+1))}),(0,C.jsx)(`p`,{children:t.remarks[e%t.remarks.length]})]})})})]})});function M(){let e=u(T),[t,n]=(0,S.useState)(14),[r,i]=(0,S.useState)(!1),o=(0,S.useRef)(void 0),s=(0,S.useRef)(null);(0,S.useEffect)(()=>()=>window.clearTimeout(o.current),[]);let c=()=>{i(!0),o.current=window.setTimeout(()=>{n(e=>Math.min(k.length,e+14)),i(!1)},700)};return(0,C.jsxs)(`div`,{style:{...E,height:560},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--group-gap)`,padding:`var(--space-4)`},children:[(0,C.jsx)(a,{tone:`quiet`,size:`small`,leading:(0,C.jsx)(h,{icon:x}),onClick:()=>s.current?.toMessage(`ask-5`),children:e.lastWeek}),(0,C.jsx)(a,{tone:`quiet`,size:`small`,leading:(0,C.jsx)(h,{icon:x}),onClick:()=>s.current?.toMessage(`ask-${t-1}`),children:e.first})]}),(0,C.jsx)(v,{actionsRef:s,loadingEarlier:r,onLoadEarlier:t<k.length?c:void 0,children:Array.from({length:t},(e,n)=>t-1-n).map(e=>(0,C.jsx)(j,{day:e},e))})]})}function N(){let e=u(T);return(0,C.jsxs)(d,{children:[(0,C.jsx)(p,{id:`basic`,code:{ja:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              新しい取引先を登録するには、何が必要ですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              取引先の正式な名称、住所、振込先の口座、担当者の連絡先が必要です。口座は、通帳の写しか請求書で確かめてください。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,zh:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>登记新客户需要准备什么？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要客户的正式名称、地址、收款账户和联系人的联系方式。账户信息请对照开户证明或发票确认。
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,en:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              What do I need to register a new supplier?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              You need the supplier’s registered name, address, bank details and
              a contact person. Please check the bank details against a
              statement or an invoice.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`},needs:[`message`],title:e.basic,flush:!0,of:D}),(0,C.jsx)(p,{id:`from-question-to-answer`,code:{ja:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState(
    "登録が終わるまでの流れも教えてください。",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "登録は、申請、確認、承認の順に進み、早ければ3営業日で終わります。",
    "まず、申請書に取引先の情報を書き、口座を確かめた書類を付けて経理部へ出します。名称は登記のとおりに書いてください。略した名称で出すと、ほとんどの場合は差し戻しになります。",
    "次に、経理部が口座の名義と、同じ取引先がすでに登録されていないかを確かめます。ここまでに1日から2日かかります。月末の3日間は請求書の処理が重なるため、もう1日見ておくと安心です。",
    "最後に、部長が承認すると登録が終わり、申請した方へ通知が届きます。通知が届いた日から、発注書と請求書にその取引先を選べるようになります。",
    "急ぐ場合は、申請書の備考に希望日と理由を書いてください。初回の取引額が100万円を超えるときは、契約書の写しも一緒に出すと、確認が一度で済みます。",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        writing={writing}
        foot={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              新しい取引先を登録するには、何が必要ですか？
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              取引先の正式な名称、住所、振込先の口座、担当者の連絡先が必要です。口座は、通帳の写しか請求書で確かめてください。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" writing={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      考えています
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopy />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState("请再说明一下登记的流程。");
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "登记依次经过申请、核对和审批，最快三个工作日完成。",
    "先填写申请表，附上能证明账户的材料，提交给财务部。名称要与营业执照一致，写简称的申请多半会被退回。",
    "接着由财务部核对账户名称，并确认系统里没有重复的客户。这一步需要一到两天。月底的三天要集中处理发票，最好再多留一天。",
    "最后由部门经理审批。通过后申请人会收到通知，从当天起就可以在订单和发票里选择这位客户。",
    "如果时间紧，请在备注里写明希望完成的日期和原因。首次交易金额超过十万元时，把合同副本一起提交，核对一次就能通过。",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        writing={writing}
        foot={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>登记新客户需要准备什么？</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              需要客户的正式名称、地址、收款账户和联系人的联系方式。账户信息请对照开户证明或发票确认。
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" writing={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      正在思考
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopy />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopy,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState(
    "How does the registration work, step by step?",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "A registration is requested, checked and approved. It takes three working days at best.",
    "First, fill in the request form, attach the document that confirms the bank details, and send both to accounting. Use the name exactly as it is registered; requests with a shortened name usually come back.",
    "Next, accounting checks the name on the account and makes sure the supplier is not in the system already. Allow one or two days for this, and one more during the last three days of the month, when the invoices are processed.",
    "Finally, the head of department approves the request and you get a message. From that day you can choose the supplier in orders and invoices.",
    "If it is urgent, write the date you need and the reason in the notes. When the first order is above £10,000, send a copy of the contract as well, so that one check is enough.",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        writing={writing}
        foot={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              What do I need to register a new supplier?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              You need the supplier’s registered name, address, bank details and
              a contact person. Please check the bank details against a
              statement or an invoice.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" writing={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      Thinking
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopy />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`},needs:[`composer`,`message`,`shimmer-text`],title:e.live,note:e.liveNote,flush:!0,of:O}),(0,C.jsx)(p,{id:`long-conversation`,code:{ja:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DayLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>昨日の受注は何件でしたか？</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`\\u6628\\u65E5\\u306E\\u53D7\\u6CE8\\u306F\${orders}\\u4EF6\\u3067\\u3001\\u524D\\u306E\\u55B6\\u696D\\u65E5\\u3088\\u308A\${orders - ordersOf(day + 1)}\\u4EF6\\u5897\\u3048\\u307E\\u3057\\u305F\\u3002\`
                : \`\\u6628\\u65E5\\u306E\\u53D7\\u6CE8\\u306F\${orders}\\u4EF6\\u3067\\u3001\\u524D\\u306E\\u55B6\\u696D\\u65E5\\u3088\\u308A\${-(orders - ordersOf(day + 1))}\\u4EF6\\u6E1B\\u308A\\u307E\\u3057\\u305F\\u3002\`}
            </p>
            <p>
              {
                [
                  "出荷は予定どおり進んでいます。",
                  "在庫が足りない商品が1点あり、倉庫に入荷日を確認しています。",
                  "数量の変更を希望されたお客さまが2名いらっしゃいます。午前中に担当者から連絡すれば、本日の出荷に間に合います。",
                  "急ぎの注文はありませんでした。",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage("ask-5")}
        >
          先週の木曜日へ
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage(\`ask-\${days - 1}\`)}
        >
          読み込んだ最初の質問へ
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,zh:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DayLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>昨天有多少订单？</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`\\u6628\\u5929\\u5171\\u6709 \${orders} \\u7B14\\u8BA2\\u5355\\uFF0C\\u6BD4\\u524D\\u4E00\\u4E2A\\u5DE5\\u4F5C\\u65E5\\u591A \${orders - ordersOf(day + 1)} \\u7B14\\u3002\`
                : \`\\u6628\\u5929\\u5171\\u6709 \${orders} \\u7B14\\u8BA2\\u5355\\uFF0C\\u6BD4\\u524D\\u4E00\\u4E2A\\u5DE5\\u4F5C\\u65E5\\u5C11 \${-(orders - ordersOf(day + 1))} \\u7B14\\u3002\`}
            </p>
            <p>
              {
                [
                  "发货按计划进行。",
                  "有一件商品库存不足，正在向仓库确认到货日期。",
                  "有两位客户希望修改数量，上午联系的话还赶得上今天发货。",
                  "没有加急订单。",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage("ask-5")}
        >
          跳到上周四
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage(\`ask-\${days - 1}\`)}
        >
          跳到已载入的第一个问题
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,en:`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DayLabel } from "./ui/day-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DayLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>How many orders came in yesterday?</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`There were \${orders} orders yesterday, \${orders - ordersOf(day + 1)} more than on the working day before.\`
                : \`There were \${orders} orders yesterday, \${-(orders - ordersOf(day + 1))} fewer than on the working day before.\`}
            </p>
            <p>
              {
                [
                  "Shipping is on schedule.",
                  "One product is short in stock; the warehouse is checking when more arrives.",
                  "Two customers would like to change their quantities. If someone calls them this morning, today’s shipment can still be adjusted.",
                  "There were no urgent orders.",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage("ask-5")}
        >
          To last Thursday
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.toMessage(\`ask-\${days - 1}\`)}
        >
          To the first question loaded
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`},needs:[`day-label`,`marker`,`message`],title:e.long,note:e.longNote,flush:!0,of:M})]})}export{N as default,w as meta};