import{$r as e,Ic as t,It as n,Lc as r,Lt as i,Nt as a,Pc as o,Rt as s,ic as c,o as l,rc as u,s as d,ti as f,zi as p}from"./index-Ceqs20oN.js";import{n as m,t as h}from"./replay-BMDgcbVb.js";var g={name:`bot`,size:24,node:[[`path`,{d:`M12 8V4H8`,key:`hb8ula`}],[`rect`,{width:`16`,height:`12`,x:`4`,y:`8`,rx:`2`,key:`enze0r`}],[`path`,{d:`M2 14h2`,key:`vft8re`}],[`path`,{d:`M20 14h2`,key:`4cs60a`}],[`path`,{d:`M15 13v2`,key:`1xurst`}],[`path`,{d:`M9 13v2`,key:`rq6x2g`}]]};g.node;var _=o(g),v=r(t(),1),y=u();function b({name:e,text:t,state:r,steps:o=[],result:l,resultLabel:u,since:d,tookMs:f,open:m,defaultOpen:h,onOpenChange:g,className:v,...b}){let x=p({ja:{result:`報告`},zh:{result:`汇报`},"zh-Hant":{result:`回報`},ko:{result:`보고`},en:{result:`Report`}},{result:u}),[S,C]=s(r,{open:m,defaultOpen:h,onOpenChange:g}),w=i(r,`${e} ${t}`),T=o.length>0||l!==void 0;return(0,y.jsxs)(`div`,{...b,className:c(`ui-sub-agent`,v),children:[(0,y.jsx)(n,{state:r,icon:_,lead:e,text:t,since:d,tookMs:f,open:S,onOpenChange:C,detail:T?(0,y.jsxs)(`div`,{className:`ui-sub-agent__detail`,children:[o.length>0&&(0,y.jsx)(a,{steps:o}),l!==void 0&&(0,y.jsxs)(`div`,{className:`ui-sub-agent__result`,children:[(0,y.jsx)(`span`,{className:`ui-label`,children:x.result}),(0,y.jsx)(`div`,{children:l})]})]}):void 0}),w]})}var x={title:{ja:`サブエージェント`,zh:`子智能体`,en:`Sub-agent`},group:`agents`,order:11},S=e({ja:{scene:`手分けして調べる`,sceneNote:`それぞれが自分の手順を進め、終わると報告を残して1行に畳まれます。`,states:`状態`,failed:`失敗`,done:`完了`,helpers:[{name:`会場の担当`,text:`40人が入れる会場を駅の近くで探す`,steps:[[`駅から歩いて10分以内の会場を集めています`,`駅から歩いて10分以内の会場を12件集めました`],[`3月14日の空きを確かめています`,`3月14日に空いている会場を4件に絞りました`]],result:`条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。`},{name:`食事の担当`,text:`昼食の弁当を3社で比べる`,steps:[[`40個から配達できる店を探しています`,`40個から配達できる店を3社見つけました`],[`アレルギーの対応を確かめています`,`アレルギーの対応を確かめました`],[`1個あたりの値段を比べています`,`1個あたりの値段を比べました`]],result:`3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。`}],stopped:{name:`資料の担当`,text:`昨年の参加者アンケートをまとめる`,steps:[[``,`共有フォルダーを探しました`],[``,`アンケートの集計ファイルを開けませんでした`]],result:`ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。`}},zh:{scene:`分头去查`,sceneNote:`每个子智能体各走各的步骤，做完后留下汇报，收成一行。`,states:`状态`,failed:`失败`,done:`已完成`,helpers:[{name:`场地`,text:`在地铁站附近找一个能坐 40 人的场地`,steps:[[`正在收集离地铁站步行 10 分钟以内的场地`,`找到 12 个离地铁站步行 10 分钟以内的场地`],[`正在确认 3 月 14 日是否空闲`,`3 月 14 日空闲的还剩 4 个`]],result:`符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。`},{name:`餐食`,text:`比较三家公司的午餐盒饭`,steps:[[`正在找 40 份起送的店`,`找到三家 40 份起送的店`],[`正在确认能不能照顾忌口`,`确认了各家能不能照顾忌口`],[`正在比较每份的价格`,`比较了每份的价格`]],result:`三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。`}],stopped:{name:`资料`,text:`整理去年的参会反馈`,steps:[[``,`在共享文件夹里找到了反馈表`],[``,`反馈的汇总文件打不开`]],result:`文件设了密码。问一下当时整理的孙晓雯，就可以接着做。`}},en:{scene:`Sharing out the work`,sceneNote:`Each one goes through steps of its own, then leaves a report and closes to one line.`,states:`States`,failed:`Failed`,done:`Done`,helpers:[{name:`Venue`,text:`Find a room for 40 people close to the station`,steps:[[`Collecting venues within ten minutes of the station`,`Collected 12 venues within ten minutes of the station`],[`Checking which are free on 14 March`,`Four of them are free on 14 March`]],result:`Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.`},{name:`Lunch`,text:`Compare packed lunches from three caterers`,steps:[[`Looking for caterers who deliver 40 lunches`,`Found three caterers who deliver 40 lunches`],[`Asking how they deal with allergies`,`Asked how they deal with allergies`],[`Comparing the price of each lunch`,`Compared the price of each lunch`]],result:`All three let you change the number until noon the day before. Only one can leave out egg and wheat.`}],stopped:{name:`Material`,text:`Sum up last year’s feedback forms`,steps:[[``,`Found the forms in the shared folder`],[``,`Could not open the file with the results`]],result:`The file has a password. Emma put it together last year, so she should be able to help.`}}}),C=(e,t)=>e.steps.slice(0,t+1).map(([e,n],r)=>({id:n,state:r<t?`done`:`running`,text:r<t?n:e,tookMs:r<t?3400+r*1900:void 0}));function w({helper:e,stepMs:t}){let n=m(e.steps.length,t),[r]=(0,v.useState)(()=>Date.now()),i=n===e.steps.length;return(0,y.jsx)(b,{name:e.name,text:e.text,state:i?`done`:`running`,steps:C(e,n),result:i?e.result:void 0,since:r,tookMs:i?t*e.steps.length:void 0})}function T(){let e=f(S),[t]=e.helpers;return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(d,{title:e.scene,props:[`steps`,`result`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

interface HelperAtWorkProps {
  readonly helper: Helper;
  readonly stepMs: number;
}

function HelperAtWork({ helper, stepMs }: HelperAtWorkProps) {
  const stage = useStage(helper.steps.length, stepMs);
  const [since] = useState(() => Date.now());
  const done = stage === helper.steps.length;
  return (
    <SubAgent
      name={helper.name}
      text={helper.text}
      state={done ? "done" : "running"}
      steps={stepsAt(helper, stage)}
      result={done ? helper.result : undefined}
      since={since}
      tookMs={done ? stepMs * helper.steps.length : undefined}
    />
  );
}

<Replay>
  {function map() { [native code] }((helper, index) => (
    <HelperAtWork
      key={helper.name}
      helper={helper}
      stepMs={2000 + index * 500}
    />
  ))}
</Replay>`,zh:`import { useState } from "react";
import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

interface HelperAtWorkProps {
  readonly helper: Helper;
  readonly stepMs: number;
}

function HelperAtWork({ helper, stepMs }: HelperAtWorkProps) {
  const stage = useStage(helper.steps.length, stepMs);
  const [since] = useState(() => Date.now());
  const done = stage === helper.steps.length;
  return (
    <SubAgent
      name={helper.name}
      text={helper.text}
      state={done ? "done" : "running"}
      steps={stepsAt(helper, stage)}
      result={done ? helper.result : undefined}
      since={since}
      tookMs={done ? stepMs * helper.steps.length : undefined}
    />
  );
}

<Replay>
  {function map() { [native code] }((helper, index) => (
    <HelperAtWork
      key={helper.name}
      helper={helper}
      stepMs={2000 + index * 500}
    />
  ))}
</Replay>`,en:`import { useState } from "react";
import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

interface HelperAtWorkProps {
  readonly helper: Helper;
  readonly stepMs: number;
}

function HelperAtWork({ helper, stepMs }: HelperAtWorkProps) {
  const stage = useStage(helper.steps.length, stepMs);
  const [since] = useState(() => Date.now());
  const done = stage === helper.steps.length;
  return (
    <SubAgent
      name={helper.name}
      text={helper.text}
      state={done ? "done" : "running"}
      steps={stepsAt(helper, stage)}
      result={done ? helper.result : undefined}
      since={since}
      tookMs={done ? stepMs * helper.steps.length : undefined}
    />
  );
}

<Replay>
  {function map() { [native code] }((helper, index) => (
    <HelperAtWork
      key={helper.name}
      helper={helper}
      stepMs={2000 + index * 500}
    />
  ))}
</Replay>`},children:(0,y.jsx)(h,{children:e.helpers.map((e,t)=>(0,y.jsx)(w,{helper:e,stepMs:2e3+t*500},e.name))})}),(0,y.jsxs)(d,{title:e.states,props:[`state`],code:{ja:`import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

  const [first] = [
  {
    name: "会場の担当",
    text: "40人が入れる会場を駅の近くで探す",
    steps: [
      ["駅から歩いて10分以内の会場を集めています", "駅から歩いて10分以内の会場を12件集めました"],
      ["3月14日の空きを確かめています", "3月14日に空いている会場を4件に絞りました"],
    ],
    result: "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。",
  },
  {
    name: "食事の担当",
    text: "昼食の弁当を3社で比べる",
    steps: [
      ["40個から配達できる店を探しています", "40個から配達できる店を3社見つけました"],
      ["アレルギーの対応を確かめています", "アレルギーの対応を確かめました"],
      ["1個あたりの値段を比べています", "1個あたりの値段を比べました"],
    ],
    result: "3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。",
  },
];

{first !== undefined && (
  <SubAgent
    defaultOpen
    name={first.name}
    text={first.text}
    state="done"
    steps={stepsAt(first, first.steps.length)}
    result={first.result}
    tookMs={8700}
  />
)}

<SubAgent
  name="資料の担当"
  text="昨年の参加者アンケートをまとめる"
  state="failed"
  steps={function map() { [native code] }(([, text], index) => ({
    id: text,
    text,
    state: index === 0 ? "done" : "failed",
  }))}
  result="ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。"
  tookMs={6100}
/>`,zh:`import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

  const [first] = [
  {
    name: "场地",
    text: "在地铁站附近找一个能坐 40 人的场地",
    steps: [
      ["正在收集离地铁站步行 10 分钟以内的场地", "找到 12 个离地铁站步行 10 分钟以内的场地"],
      ["正在确认 3 月 14 日是否空闲", "3 月 14 日空闲的还剩 4 个"],
    ],
    result: "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。",
  },
  {
    name: "餐食",
    text: "比较三家公司的午餐盒饭",
    steps: [
      ["正在找 40 份起送的店", "找到三家 40 份起送的店"],
      ["正在确认能不能照顾忌口", "确认了各家能不能照顾忌口"],
      ["正在比较每份的价格", "比较了每份的价格"],
    ],
    result: "三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。",
  },
];

{first !== undefined && (
  <SubAgent
    defaultOpen
    name={first.name}
    text={first.text}
    state="done"
    steps={stepsAt(first, first.steps.length)}
    result={first.result}
    tookMs={8700}
  />
)}

<SubAgent
  name="资料"
  text="整理去年的参会反馈"
  state="failed"
  steps={function map() { [native code] }(([, text], index) => ({
    id: text,
    text,
    state: index === 0 ? "done" : "failed",
  }))}
  result="文件设了密码。问一下当时整理的孙晓雯，就可以接着做。"
  tookMs={6100}
/>`,en:`import { type RunStep } from "./ui/run-steps";
import { SubAgent } from "./ui/sub-agent";

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

  const [first] = [
  {
    name: "Venue",
    text: "Find a room for 40 people close to the station",
    steps: [
      [
        "Collecting venues within ten minutes of the station",
        "Collected 12 venues within ten minutes of the station",
      ],
      [
        "Checking which are free on 14 March",
        "Four of them are free on 14 March",
      ],
    ],
    result: "Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.",
  },
  {
    name: "Lunch",
    text: "Compare packed lunches from three caterers",
    steps: [
      [
        "Looking for caterers who deliver 40 lunches",
        "Found three caterers who deliver 40 lunches",
      ],
      [
        "Asking how they deal with allergies",
        "Asked how they deal with allergies",
      ],
      [
        "Comparing the price of each lunch",
        "Compared the price of each lunch",
      ],
    ],
    result: "All three let you change the number until noon the day before. Only one can leave out egg and wheat.",
  },
];

{first !== undefined && (
  <SubAgent
    defaultOpen
    name={first.name}
    text={first.text}
    state="done"
    steps={stepsAt(first, first.steps.length)}
    result={first.result}
    tookMs={8700}
  />
)}

<SubAgent
  name="Material"
  text="Sum up last year’s feedback forms"
  state="failed"
  steps={function map() { [native code] }(([, text], index) => ({
    id: text,
    text,
    state: index === 0 ? "done" : "failed",
  }))}
  result="The file has a password. Emma put it together last year, so she should be able to help."
  tookMs={6100}
/>`},children:[(0,y.jsx)(l,{label:e.done,children:t!==void 0&&(0,y.jsx)(b,{defaultOpen:!0,name:t.name,text:t.text,state:`done`,steps:C(t,t.steps.length),result:t.result,tookMs:8700})}),(0,y.jsx)(l,{label:e.failed,children:(0,y.jsx)(b,{name:e.stopped.name,text:e.stopped.text,state:`failed`,steps:e.stopped.steps.map(([,e],t)=>({id:e,text:e,state:t===0?`done`:`failed`})),result:e.stopped.result,tookMs:6100})})]})]})}export{T as default,x as meta};