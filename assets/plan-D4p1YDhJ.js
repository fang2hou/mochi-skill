import{$c as e,Dt as t,Fs as n,Gc as r,Ji as i,Ls as a,Qc as o,Ss as s,Tt as c,Wn as l,_r as u,ci as d,dr as f,fr as p,gr as m,mc as h,pc as g,qi as _,ui as v,vr as y}from"./index-DdVsLJx9.js";var b=e(o(),1),x=g();function S({title:e,steps:n,open:o,defaultOpen:d=!0,onOpenChange:f,className:p,...g}){let v=_(),b=i({ja:{title:`進め方`,progress:`完了した手順`},zh:{title:`计划`,progress:`已完成的步骤`},"zh-Hant":{title:`計畫`,progress:`已完成的步驟`},ko:{title:`진행 계획`,progress:`완료한 단계`},en:{title:`Plan`,progress:`Steps done`}},{title:e}),S=n.filter(e=>e.state===`done`).length;return(0,x.jsx)(`section`,{"aria-label":b.title,...g,className:h(`ui-plan ui-lined`,p),children:(0,x.jsxs)(m,{open:o,defaultOpen:d,onOpenChange:f,children:[(0,x.jsxs)(y,{render:(0,x.jsx)(`button`,{type:`button`,className:`ui-plan__head ${a}`}),children:[(0,x.jsx)(`span`,{className:`ui-plan__title`,children:b.title}),` `,(0,x.jsx)(`span`,{className:`ui-plan__count ui-tabular`,children:t(S,n.length,v)}),(0,x.jsx)(`span`,{className:`ui-plan__chevron`,children:(0,x.jsx)(s,{icon:r})})]}),(0,x.jsx)(`div`,{className:`ui-plan__bar`,children:(0,x.jsx)(l,{value:S,max:Math.max(n.length,1),tone:`accent`,label:b.progress})}),(0,x.jsx)(u,{children:(0,x.jsx)(c,{steps:n})})]})})}var C={title:{ja:`進め方`,zh:`执行计划`,en:`Plan`},group:`agents`,order:12},w=d({ja:{basic:`始める前`,basicNote:`これからする作業が最初から見えています。見出しを押すと畳めます。`,stuck:`途中で止まったとき`,finished:`すべて終わった後`,finishedNote:`畳んでおくと、進み具合だけが残ります。`,named:`見出しを変える`,scene:`予定を1つずつ片付ける`,again:`もう一度見る`,title:`新入社員を迎える準備`,check:`入社する3人の配属先と初日の予定を確かめる`,order:`パソコンと入館証を総務部に申し込む`,account:`社内システムのアカウントを用意する`,mail:`初日の案内メールを書く`,tell:`配属先の上司に当日の流れを伝える`,missing:`1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。`},zh:{basic:`开始之前`,basicNote:`还没做的事从一开始就看得到，点击标题可以收起。`,stuck:`中途停下时`,finished:`全部完成后`,finishedNote:`收起后只留下进度。`,named:`自定标题`,scene:`按计划一项一项完成`,again:`再看一遍`,title:`新同事入职准备`,check:`确认三位新同事的部门和第一天的安排`,order:`向行政部申请电脑和门禁卡`,account:`开通公司内部系统的账号`,mail:`写第一天的说明邮件`,tell:`把当天的流程告诉各部门主管`,missing:`有一位同事的工号还没定下来，等人事部确定以后就可以继续。`},en:{basic:`Before it starts`,basicNote:`What is still to come can be seen from the start; press the heading to close it.`,stuck:`Stopped partway`,finished:`All done`,finishedNote:`Closed, only the progress is left.`,named:`A title of your own`,scene:`One item after the other`,again:`Play again`,title:`First day of the new colleagues`,check:`Check which teams the three of them join`,order:`Order laptops and door passes from the office team`,account:`Set up their accounts for our systems`,mail:`Write the welcome email for the first day`,tell:`Tell their managers how the day will go`,missing:`One of them does not have a staff number yet. As soon as HR has given out the number, this can go on.`}});function T(){let e=v(w);return(0,x.jsx)(S,{style:{width:560},steps:[{id:`check`,state:`waiting`,text:e.check},{id:`order`,state:`waiting`,text:e.order},{id:`account`,state:`waiting`,text:e.account}]})}function E(){let e=v(w);return(0,x.jsx)(S,{title:e.title,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`done`,text:e.order},{id:`account`,state:`failed`,text:e.account,detail:e.missing},{id:`mail`,state:`waiting`,text:e.mail},{id:`tell`,state:`waiting`,text:e.tell}]})}function D(){let e=v(w);return(0,x.jsx)(S,{title:e.title,defaultOpen:!1,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`done`,text:e.order},{id:`account`,state:`done`,text:e.account},{id:`mail`,state:`done`,text:e.mail},{id:`tell`,state:`done`,text:e.tell}]})}function O(){let e=v(w);return(0,x.jsx)(S,{title:e.title,style:{width:560},steps:[{id:`check`,state:`done`,text:e.check},{id:`order`,state:`running`,text:e.order},{id:`account`,state:`waiting`,text:e.account}]})}function k(){let e=v(w),t=[e.check,e.order,e.account,e.mail,e.tell],[r,i]=(0,b.useState)(0);return(0,b.useEffect)(()=>{if(r===5)return;let e=window.setTimeout(()=>i(r+1),1800);return()=>window.clearTimeout(e)},[r]),(0,x.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,x.jsx)(n,{tone:`quiet`,size:`compact`,onClick:()=>i(0),children:e.again}),(0,x.jsx)(S,{title:e.title,style:{justifySelf:`stretch`},steps:t.map((e,t)=>({id:e,text:e,state:t<r?`done`:t===r?`running`:`waiting`}))})]})}function A(){let e=v(w);return(0,x.jsxs)(p,{children:[(0,x.jsx)(f,{id:`basic`,code:{ja:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "入社する3人の配属先と初日の予定を確かめる",
        },
        {
          id: "order",
          state: "waiting",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "waiting",
          text: "社内システムのアカウントを用意する",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "waiting", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "waiting", text: "开通公司内部系统的账号" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "Check which teams the three of them join",
        },
        {
          id: "order",
          state: "waiting",
          text: "Order laptops and door passes from the office team",
        },
        {
          id: "account",
          state: "waiting",
          text: "Set up their accounts for our systems",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:T}),(0,x.jsx)(f,{id:`with-title`,code:{ja:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="新入社員を迎える準備"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "入社する3人の配属先と初日の予定を確かめる",
        },
        {
          id: "order",
          state: "running",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "waiting",
          text: "社内システムのアカウントを用意する",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="新同事入职准备"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "running", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "waiting", text: "开通公司内部系统的账号" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="First day of the new colleagues"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Check which teams the three of them join",
        },
        {
          id: "order",
          state: "running",
          text: "Order laptops and door passes from the office team",
        },
        {
          id: "account",
          state: "waiting",
          text: "Set up their accounts for our systems",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.named,of:O}),(0,x.jsx)(f,{id:`stuck`,code:{ja:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="新入社員を迎える準備"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "入社する3人の配属先と初日の予定を確かめる",
        },
        {
          id: "order",
          state: "done",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "failed",
          text: "社内システムのアカウントを用意する",
          detail:
            "1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。",
        },
        { id: "mail", state: "waiting", text: "初日の案内メールを書く" },
        {
          id: "tell",
          state: "waiting",
          text: "配属先の上司に当日の流れを伝える",
        },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="新同事入职准备"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "done", text: "向行政部申请电脑和门禁卡" },
        {
          id: "account",
          state: "failed",
          text: "开通公司内部系统的账号",
          detail: "有一位同事的工号还没定下来，等人事部确定以后就可以继续。",
        },
        { id: "mail", state: "waiting", text: "写第一天的说明邮件" },
        { id: "tell", state: "waiting", text: "把当天的流程告诉各部门主管" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="First day of the new colleagues"
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Check which teams the three of them join",
        },
        {
          id: "order",
          state: "done",
          text: "Order laptops and door passes from the office team",
        },
        {
          id: "account",
          state: "failed",
          text: "Set up their accounts for our systems",
          detail:
            "One of them does not have a staff number yet. As soon as HR has given out the number, this can go on.",
        },
        {
          id: "mail",
          state: "waiting",
          text: "Write the welcome email for the first day",
        },
        {
          id: "tell",
          state: "waiting",
          text: "Tell their managers how the day will go",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.stuck,of:E}),(0,x.jsx)(f,{id:`finished`,code:{ja:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="新入社員を迎える準備"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "入社する3人の配属先と初日の予定を確かめる",
        },
        {
          id: "order",
          state: "done",
          text: "パソコンと入館証を総務部に申し込む",
        },
        {
          id: "account",
          state: "done",
          text: "社内システムのアカウントを用意する",
        },
        { id: "mail", state: "done", text: "初日の案内メールを書く" },
        { id: "tell", state: "done", text: "配属先の上司に当日の流れを伝える" },
      ]}
    />
  );
}`,zh:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="新同事入职准备"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "确认三位新同事的部门和第一天的安排",
        },
        { id: "order", state: "done", text: "向行政部申请电脑和门禁卡" },
        { id: "account", state: "done", text: "开通公司内部系统的账号" },
        { id: "mail", state: "done", text: "写第一天的说明邮件" },
        { id: "tell", state: "done", text: "把当天的流程告诉各部门主管" },
      ]}
    />
  );
}`,en:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="First day of the new colleagues"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "done",
          text: "Check which teams the three of them join",
        },
        {
          id: "order",
          state: "done",
          text: "Order laptops and door passes from the office team",
        },
        {
          id: "account",
          state: "done",
          text: "Set up their accounts for our systems",
        },
        {
          id: "mail",
          state: "done",
          text: "Write the welcome email for the first day",
        },
        {
          id: "tell",
          state: "done",
          text: "Tell their managers how the day will go",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.finished,note:e.finishedNote,of:D}),(0,x.jsx)(f,{id:`at-work`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "入社する3人の配属先と初日の予定を確かめる",
    "パソコンと入館証を総務部に申し込む",
    "社内システムのアカウントを用意する",
    "初日の案内メールを書く",
    "配属先の上司に当日の流れを伝える",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        もう一度見る
      </Button>
      <Plan
        title="新入社員を迎える準備"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "确认三位新同事的部门和第一天的安排",
    "向行政部申请电脑和门禁卡",
    "开通公司内部系统的账号",
    "写第一天的说明邮件",
    "把当天的流程告诉各部门主管",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        再看一遍
      </Button>
      <Plan
        title="新同事入职准备"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "Check which teams the three of them join",
    "Order laptops and door passes from the office team",
    "Set up their accounts for our systems",
    "Write the welcome email for the first day",
    "Tell their managers how the day will go",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        Play again
      </Button>
      <Plan
        title="First day of the new colleagues"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:k})]})}export{A as default,C as meta};