import{Dt as e,Gi as t,Hn as n,Ki as r,Lc as i,Ps as a,Tt as o,_r as s,ci as c,dc as l,mr as u,oi as d,pr as f,uc as p,vr as m,yr as h,ys as g}from"./index-DxttYhgb.js";import{n as _,t as v}from"./replay-DVH1x9tt.js";var y=p();function b({title:c,steps:u,open:d,defaultOpen:f=!0,onOpenChange:p,className:_,...v}){let b=t(),x=r({ja:{title:`進め方`,progress:`完了した手順`},zh:{title:`计划`,progress:`已完成的步骤`},"zh-Hant":{title:`計畫`,progress:`已完成的步驟`},ko:{title:`진행 계획`,progress:`완료한 단계`},en:{title:`Plan`,progress:`Steps done`}},{title:c}),S=u.filter(e=>e.state===`done`).length;return(0,y.jsx)(`section`,{"aria-label":x.title,...v,className:l(`ui-plan ui-lined`,_),children:(0,y.jsxs)(s,{open:d,defaultOpen:f,onOpenChange:p,children:[(0,y.jsxs)(h,{render:(0,y.jsx)(`button`,{type:`button`,className:`ui-plan__head ${a}`}),children:[(0,y.jsx)(`span`,{className:`ui-plan__title`,children:x.title}),` `,(0,y.jsx)(`span`,{className:`ui-plan__count ui-tabular`,children:e(S,u.length,b)}),(0,y.jsx)(`span`,{className:`ui-plan__chevron`,children:(0,y.jsx)(g,{icon:i})})]}),(0,y.jsx)(`div`,{className:`ui-plan__bar`,children:(0,y.jsx)(n,{value:S,max:Math.max(u.length,1),tone:`accent`,label:x.progress})}),(0,y.jsx)(m,{children:(0,y.jsx)(o,{steps:u})})]})})}var x={title:{ja:`進め方`,zh:`执行计划`,en:`Plan`},group:`agents`,order:12},S=d({ja:{scene:`予定を1つずつ片付ける`,sceneNote:`これからする作業も最初から見えています。見出しを押すと、進み具合だけを残して畳めます。`,states:`状態`,before:`始める前`,stuck:`途中で止まったとき`,finished:`すべて終わった後`,title:`新入社員を迎える準備`,steps:[`入社する3人の配属先と初日の予定を確かめる`,`パソコンと入館証を総務部に申し込む`,`社内システムのアカウントを用意する`,`初日の案内メールを書く`,`配属先の上司に当日の流れを伝える`],missing:`1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。`},zh:{scene:`按计划一项一项完成`,sceneNote:`还没做的事从一开始就看得到。点击标题可以收起，只留下进度。`,states:`状态`,before:`开始之前`,stuck:`中途停下时`,finished:`全部完成后`,title:`新同事入职准备`,steps:[`确认三位新同事的部门和第一天的安排`,`向行政部申请电脑和门禁卡`,`开通公司内部系统的账号`,`写第一天的说明邮件`,`把当天的流程告诉各部门主管`],missing:`有一位同事的工号还没定下来，等人事部确定以后就可以继续。`},en:{scene:`One item after the other`,sceneNote:`What is still to come can be seen from the start. Press the heading to close it and keep only the progress.`,states:`States`,before:`Before it starts`,stuck:`Stopped partway`,finished:`All done`,title:`First day of the new colleagues`,steps:[`Check which teams the three of them join and what the first day looks like`,`Order laptops and door passes from the office team`,`Set up their accounts for our systems`,`Write the welcome email for the first day`,`Tell their managers how the day will go`],missing:`One of them does not have a staff number yet. As soon as HR has given out the number, this can go on.`}});function C(e,t=!1){let n=c(S);return n.steps.map((r,i)=>({id:String(i),text:r,state:i<e?`done`:i>e||e<0?`waiting`:t?`failed`:`running`,detail:t&&i===e?n.missing:void 0}))}function w(){let e=c(S),t=C(_(e.steps.length,1800));return(0,y.jsx)(b,{title:e.title,steps:t})}function T(){let e=c(S);return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(u,{title:e.scene,props:[`steps`],note:e.sceneNote,code:{ja:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。" : undefined,
  }));
}

function Preparations() {
  const steps = useSteps(useStage(5, 1800));
  return <Plan title="新入社員を迎える準備" steps={steps} />;
}

<Replay>
  <Preparations />
</Replay>`,zh:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "有一位同事的工号还没定下来，等人事部确定以后就可以继续。" : undefined,
  }));
}

function Preparations() {
  const steps = useSteps(useStage(5, 1800));
  return <Plan title="新同事入职准备" steps={steps} />;
}

<Replay>
  <Preparations />
</Replay>`,en:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "One of them does not have a staff number yet. As soon as HR has given out the number, this can go on." : undefined,
  }));
}

function Preparations() {
  const steps = useSteps(useStage(5, 1800));
  return <Plan title="First day of the new colleagues" steps={steps} />;
}

<Replay>
  <Preparations />
</Replay>`},children:(0,y.jsx)(v,{children:(0,y.jsx)(w,{})})}),(0,y.jsxs)(u,{title:e.states,props:[`state`,`defaultOpen`],code:{ja:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "1人分の社員番号がまだ決まっていません。人事部で番号が決まり次第、続きを進めます。" : undefined,
  }));
}

<Plan title="新入社員を迎える準備" steps={useSteps(-1)} />

<Plan title="新入社員を迎える準備" steps={useSteps(2, true)} />

<Plan title="新入社員を迎える準備" steps={useSteps(5)} defaultOpen={false} />`,zh:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "有一位同事的工号还没定下来，等人事部确定以后就可以继续。" : undefined,
  }));
}

<Plan title="新同事入职准备" steps={useSteps(-1)} />

<Plan title="新同事入职准备" steps={useSteps(2, true)} />

<Plan title="新同事入职准备" steps={useSteps(5)} defaultOpen={false} />`,en:`import { Plan } from "./ui/plan";
import { type RunStep } from "./ui/run-steps";

function useSteps(current: number, stuck = false): readonly RunStep[] {
  return function map() { [native code] }((text, index) => ({
    id: String(index),
    text,
    state:
      index < current
        ? "done"
        : index > current || current < 0
          ? "waiting"
          : stuck
            ? "failed"
            : "running",
    detail: stuck && index === current ? "One of them does not have a staff number yet. As soon as HR has given out the number, this can go on." : undefined,
  }));
}

<Plan title="First day of the new colleagues" steps={useSteps(-1)} />

<Plan title="First day of the new colleagues" steps={useSteps(2, true)} />

<Plan title="First day of the new colleagues" steps={useSteps(5)} defaultOpen={false} />`},children:[(0,y.jsx)(f,{label:e.before,children:(0,y.jsx)(b,{title:e.title,steps:C(-1)})}),(0,y.jsx)(f,{label:e.stuck,children:(0,y.jsx)(b,{title:e.title,steps:C(2,!0)})}),(0,y.jsx)(f,{label:e.finished,children:(0,y.jsx)(b,{title:e.title,steps:C(5),defaultOpen:!1})})]})]})}export{T as default,x as meta};