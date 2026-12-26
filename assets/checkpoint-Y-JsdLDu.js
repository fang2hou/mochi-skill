import{Ht as e,Qc as t,Vt as n,Wt as r,Zc as i,ci as a,dr as o,fc as s,fr as c,ui as l}from"./index-Bz7w2ZOD.js";import{t as u}from"./checkpoint-C9d-R5jT.js";import{i as d,n as f}from"./toast-KCeY7Mpy.js";var p=t(i(),1),m=s(),h={title:{ja:`戻れる地点`,zh:`检查点`,en:`Checkpoint`},group:`agents`,order:16},g=a({ja:{withReturn:`戻れる形`,scene:`会話の途中に戻る`,sceneNote:`確認の画面を挟まずにすぐ戻し、取り消せるようにしておきます。`,plain:`目印だけ`,long:`長い名前`,name:`表を部署別に直す前`,longName:`10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点`,returned:`「表を部署別に直す前」に戻りました`,undo:`元に戻す`,ask1:`10月から12月までの売上を表にしてください。`,answer1:`月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。`,ask2:`部署別に分けた表に直してもらえますか。`,answer2:`部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。`},zh:{withReturn:`可以返回`,scene:`回到对话中的某一处`,sceneNote:`不弹出确认窗口，直接返回，同时留下撤销的机会。`,plain:`只作标记`,long:`较长的名称`,name:`表格改成按部门统计之前`,longName:`把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版`,returned:`已回到“表格改成按部门统计之前”`,undo:`撤销`,ask1:`请把 10 月到 12 月的销售额做成表格。`,answer1:`每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。`,ask2:`能改成按部门统计的表吗？`,answer2:`已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。`},en:{withReturn:`With a way back`,scene:`Going back in a conversation`,sceneNote:`It returns at once without asking, and leaves the chance to undo it.`,plain:`A mark only`,long:`A long name`,name:`Before the table was split by department`,longName:`Before the sales from October to December were split by department, when the table only had the total for the whole company`,returned:`Back to before the table was split by department`,undo:`Undo`,ask1:`Please put the sales from October to December in a table.`,answer1:`Here are the sales for each month in one table. December was the best month, up 14% on October.`,ask2:`Could you split the table by department?`,answer2:`The table is now split by department. More than half of the growth comes from the first sales team.`}});function _(){let e=l(g);return(0,m.jsx)(u,{name:e.name,at:`14:32`})}function v(){let e=l(g);return(0,m.jsx)(u,{name:e.name,at:`14:32`,onReturn:()=>console.log(`14:32`)})}function y(){let e=l(g);return(0,m.jsx)(u,{name:e.longName,onReturn:()=>console.log(`return`)})}function b(){return(0,m.jsx)(f,{children:(0,m.jsx)(x,{})})}function x(){let t=l(g),i=d(),[a,o]=(0,p.useState)(!1);return(0,m.jsxs)(n,{style:{width:640},children:[(0,m.jsx)(e,{from:`user`,children:(0,m.jsx)(r,{children:t.ask1})}),(0,m.jsx)(e,{from:`agent`,children:(0,m.jsx)(r,{children:t.answer1})}),(0,m.jsx)(u,{name:t.name,at:`14:32`,onReturn:a?void 0:()=>{o(!0);let e=i.add({description:t.returned,actionProps:{children:t.undo,onClick:()=>{i.close(e),o(!1)}}})}}),!a&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(e,{from:`user`,children:(0,m.jsx)(r,{children:t.ask2})}),(0,m.jsx)(e,{from:`agent`,children:(0,m.jsx)(r,{children:t.answer2})})]})]})}function S(){let e=l(g);return(0,m.jsxs)(c,{children:[(0,m.jsx)(o,{id:`basic`,code:{ja:`import { Checkpoint } from "./ui/checkpoint";

export function Basic() {
  return <Checkpoint name="表を部署別に直す前" at="14:32" />;
}`,zh:`import { Checkpoint } from "./ui/checkpoint";

export function Basic() {
  return <Checkpoint name="表格改成按部门统计之前" at="14:32" />;
}`,en:`import { Checkpoint } from "./ui/checkpoint";

export function Basic() {
  return (
    <Checkpoint name="Before the table was split by department" at="14:32" />
  );
}`},needs:{parts:[],packages:[]},title:e.plain,of:_}),(0,m.jsx)(o,{id:`with-return`,code:{ja:`import { Checkpoint } from "./ui/checkpoint";

export function WithReturn() {
  return (
    <Checkpoint
      name="表を部署別に直す前"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,zh:`import { Checkpoint } from "./ui/checkpoint";

export function WithReturn() {
  return (
    <Checkpoint
      name="表格改成按部门统计之前"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,en:`import { Checkpoint } from "./ui/checkpoint";

export function WithReturn() {
  return (
    <Checkpoint
      name="Before the table was split by department"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.withReturn,of:v}),(0,m.jsx)(o,{id:`long-name`,code:{ja:`import { Checkpoint } from "./ui/checkpoint";

export function LongName() {
  return (
    <Checkpoint
      name="10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点"
      onReturn={() => console.log("return")}
    />
  );
}`,zh:`import { Checkpoint } from "./ui/checkpoint";

export function LongName() {
  return (
    <Checkpoint
      name="把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版"
      onReturn={() => console.log("return")}
    />
  );
}`,en:`import { Checkpoint } from "./ui/checkpoint";

export function LongName() {
  return (
    <Checkpoint
      name="Before the sales from October to December were split by department, when the table only had the total for the whole company"
      onReturn={() => console.log("return")}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.long,of:y}),(0,m.jsx)(o,{id:`going-back`,code:{ja:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "「表を部署別に直す前」に戻りました",
      actionProps: {
        children: "元に戻す",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>
          10月から12月までの売上を表にしてください。
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。
        </MessageContent>
      </Message>
      <Checkpoint
        name="表を部署別に直す前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>
              部署別に分けた表に直してもらえますか。
            </MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`,zh:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "已回到“表格改成按部门统计之前”",
      actionProps: {
        children: "撤销",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>请把 10 月到 12 月的销售额做成表格。</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。
        </MessageContent>
      </Message>
      <Checkpoint
        name="表格改成按部门统计之前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>能改成按部门统计的表吗？</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`,en:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: "Back to before the table was split by department",
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>
          Please put the sales from October to December in a table.
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          Here are the sales for each month in one table. December was the best
          month, up 14% on October.
        </MessageContent>
      </Message>
      <Checkpoint
        name="Before the table was split by department"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>
              Could you split the table by department?
            </MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              The table is now split by department. More than half of the growth
              comes from the first sales team.
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`},needs:{parts:[`message`,`toast`],packages:[]},title:e.scene,note:e.sceneNote,of:b})]})}export{S as default,h as meta};