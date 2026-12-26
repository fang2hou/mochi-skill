import{Gc as e,Ht as t,Kc as n,Vt as r,Wt as i,ci as a,mr as o,oi as s,pr as c,uc as l}from"./index-DISv5XuY.js";import{t as u}from"./checkpoint-BjQIIJdT.js";import{i as d,n as f}from"./toast-C6r7Og8C.js";var p=n(e(),1),m=l(),h={title:{ja:`戻れる地点`,zh:`检查点`,en:`Checkpoint`},group:`agents`,order:16},g=s({ja:{scene:`会話の途中に戻る`,sceneNote:`確認の画面を挟まずにすぐ戻し、取り消せるようにしておきます。`,forms:`いろいろな形`,plain:`目印だけ`,long:`長い名前`,name:`表を部署別に直す前`,longName:`10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点`,returned:`「表を部署別に直す前」に戻りました`,undo:`元に戻す`,before:[{from:`user`,text:`10月から12月までの売上を表にしてください。`},{from:`agent`,text:`月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。`}],after:[{from:`user`,text:`部署別に分けた表に直してもらえますか。`},{from:`agent`,text:`部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。`}]},zh:{scene:`回到对话中的某一处`,sceneNote:`不弹出确认窗口，直接返回，同时留下撤销的机会。`,forms:`不同的形式`,plain:`只作标记`,long:`较长的名称`,name:`表格改成按部门统计之前`,longName:`把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版`,returned:`已回到“表格改成按部门统计之前”`,undo:`撤销`,before:[{from:`user`,text:`请把 10 月到 12 月的销售额做成表格。`},{from:`agent`,text:`每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。`}],after:[{from:`user`,text:`能改成按部门统计的表吗？`},{from:`agent`,text:`已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。`}]},en:{scene:`Going back in a conversation`,sceneNote:`It returns at once without asking, and leaves the chance to undo it.`,forms:`Other forms`,plain:`A mark only`,long:`A long name`,name:`Before the table was split by department`,longName:`Before the sales from October to December were split by department, when the table only had the total for the whole company`,returned:`Back to before the table was split by department`,undo:`Undo`,before:[{from:`user`,text:`Please put the sales from October to December in a table.`},{from:`agent`,text:`Here are the sales for each month in one table. December was the best month, up 14% on October.`}],after:[{from:`user`,text:`Could you split the table by department?`},{from:`agent`,text:`The table is now split by department. More than half of the growth comes from the first sales team.`}]}});function _({turns:e}){return e.map(({from:e,text:n})=>(0,m.jsx)(t,{from:e,children:(0,m.jsx)(i,{children:n})},n))}function v(){let e=a(g),t=d(),[n,i]=(0,p.useState)(!1);return(0,m.jsxs)(r,{children:[(0,m.jsx)(_,{turns:e.before}),(0,m.jsx)(u,{name:e.name,at:`14:32`,onReturn:n?void 0:()=>{i(!0);let n=t.add({description:e.returned,actionProps:{children:e.undo,onClick:()=>{t.close(n),i(!1)}}})}}),!n&&(0,m.jsx)(_,{turns:e.after})]})}function y(){let e=a(g);return(0,m.jsxs)(f,{children:[(0,m.jsx)(o,{title:e.scene,props:[`name`,`at`,`onReturn`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { useToast } from "./ui/toast";

interface Turn {
  readonly from: "user" | "agent";
  readonly text: string;
}

function Turns({ turns }: { readonly turns: readonly Turn[] }) {
  return turns.map(({ from, text }) => (
    <Message key={text} from={from}>
      <MessageContent>{text}</MessageContent>
    </Message>
  ));
}

function Scene() {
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
    <Conversation>
      <Turns turns={[
  { from: "user", text: "10月から12月までの売上を表にしてください。" },
  {
    from: "agent",
    text: "月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。",
  },
]} />
      <Checkpoint
        name="表を部署別に直す前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && <Turns turns={[
  { from: "user", text: "部署別に分けた表に直してもらえますか。" },
  { from: "agent", text: "部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。" },
]} />}
    </Conversation>
  );
}

<Scene />`,zh:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { useToast } from "./ui/toast";

interface Turn {
  readonly from: "user" | "agent";
  readonly text: string;
}

function Turns({ turns }: { readonly turns: readonly Turn[] }) {
  return turns.map(({ from, text }) => (
    <Message key={text} from={from}>
      <MessageContent>{text}</MessageContent>
    </Message>
  ));
}

function Scene() {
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
    <Conversation>
      <Turns turns={[
  { from: "user", text: "请把 10 月到 12 月的销售额做成表格。" },
  { from: "agent", text: "每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。" },
]} />
      <Checkpoint
        name="表格改成按部门统计之前"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && <Turns turns={[
  { from: "user", text: "能改成按部门统计的表吗？" },
  { from: "agent", text: "已经改成按部门统计。增长主要来自销售一部，占了增加部分的一半以上。" },
]} />}
    </Conversation>
  );
}

<Scene />`,en:`import { useState } from "react";
import { Checkpoint } from "./ui/checkpoint";
import { Conversation, Message, MessageContent } from "./ui/message";
import { useToast } from "./ui/toast";

interface Turn {
  readonly from: "user" | "agent";
  readonly text: string;
}

function Turns({ turns }: { readonly turns: readonly Turn[] }) {
  return turns.map(({ from, text }) => (
    <Message key={text} from={from}>
      <MessageContent>{text}</MessageContent>
    </Message>
  ));
}

function Scene() {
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
    <Conversation>
      <Turns turns={[
  {
    from: "user",
    text: "Please put the sales from October to December in a table.",
  },
  {
    from: "agent",
    text: "Here are the sales for each month in one table. December was the best month, up 14% on October.",
  },
]} />
      <Checkpoint
        name="Before the table was split by department"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && <Turns turns={[
  { from: "user", text: "Could you split the table by department?" },
  {
    from: "agent",
    text: "The table is now split by department. More than half of the growth comes from the first sales team.",
  },
]} />}
    </Conversation>
  );
}

<Scene />`},children:(0,m.jsx)(v,{})}),(0,m.jsxs)(o,{title:e.forms,props:[`onReturn`],code:{ja:`import { Checkpoint } from "./ui/checkpoint";

<Checkpoint name="表を部署別に直す前" at="14:32" />

<Checkpoint name="10月から12月までの売上を部署別の表に組み替える前の、全社の合計だけを載せていた時点" onReturn={() => undefined} />`,zh:`import { Checkpoint } from "./ui/checkpoint";

<Checkpoint name="表格改成按部门统计之前" at="14:32" />

<Checkpoint name="把 10 月到 12 月的销售额改成按部门统计之前，表里只有全公司合计的那一版" onReturn={() => undefined} />`,en:`import { Checkpoint } from "./ui/checkpoint";

<Checkpoint name="Before the table was split by department" at="14:32" />

<Checkpoint name="Before the sales from October to December were split by department, when the table only had the total for the whole company" onReturn={() => undefined} />`},children:[(0,m.jsx)(c,{label:e.plain,children:(0,m.jsx)(u,{name:e.name,at:`14:32`})}),(0,m.jsx)(c,{label:e.long,children:(0,m.jsx)(u,{name:e.longName,onReturn:()=>void 0})})]})]})}export{y as default,h as meta};