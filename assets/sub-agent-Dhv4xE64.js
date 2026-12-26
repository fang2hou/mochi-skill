import{At as e,Gc as t,Kc as n,Ki as r,Ot as i,Tt as a,ci as o,dc as s,kt as c,mr as l,oi as u,pr as d,uc as f,zc as p}from"./index-DISv5XuY.js";import{n as m,t as h}from"./replay-0jJdm7Et.js";var g=n(t(),1),_=f();function v({name:t,text:n,state:o,steps:l=[],result:u,resultLabel:d,since:f,tookMs:m,open:h,defaultOpen:g,onOpenChange:v,className:y,...b}){let x=r({ja:{result:`報告`},zh:{result:`汇报`},"zh-Hant":{result:`回報`},ko:{result:`보고`},en:{result:`Report`}},{result:d}),[S,C]=e(o,{open:h,defaultOpen:g,onOpenChange:v}),w=c(o,`${t} ${n}`),T=l.length>0||u!==void 0;return(0,_.jsxs)(`div`,{...b,className:s(`ui-sub-agent`,y),children:[(0,_.jsx)(i,{state:o,icon:p,lead:t,text:n,since:f,tookMs:m,open:S,onOpenChange:C,detail:T?(0,_.jsxs)(`div`,{className:`ui-sub-agent__detail`,children:[l.length>0&&(0,_.jsx)(a,{steps:l}),u!==void 0&&(0,_.jsxs)(`div`,{className:`ui-sub-agent__result`,children:[(0,_.jsx)(`span`,{className:`ui-label`,children:x.result}),(0,_.jsx)(`div`,{children:u})]})]}):void 0}),w]})}var y={title:{ja:`サブエージェント`,zh:`子智能体`,en:`Sub-agent`},group:`agents`,order:11},b=u({ja:{scene:`手分けして調べる`,sceneNote:`それぞれが自分の手順を進め、終わると報告を残して1行に畳まれます。`,states:`状態`,failed:`失敗`,done:`完了`,helpers:[{name:`会場の担当`,text:`40人が入れる会場を駅の近くで探す`,steps:[[`駅から歩いて10分以内の会場を集めています`,`駅から歩いて10分以内の会場を12件集めました`],[`3月14日の空きを確かめています`,`3月14日に空いている会場を4件に絞りました`]],result:`条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。`},{name:`食事の担当`,text:`昼食の弁当を3社で比べる`,steps:[[`40個から配達できる店を探しています`,`40個から配達できる店を3社見つけました`],[`アレルギーの対応を確かめています`,`アレルギーの対応を確かめました`],[`1個あたりの値段を比べています`,`1個あたりの値段を比べました`]],result:`3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。`}],stopped:{name:`資料の担当`,text:`昨年の参加者アンケートをまとめる`,steps:[[``,`共有フォルダーを探しました`],[``,`アンケートの集計ファイルを開けませんでした`]],result:`ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。`}},zh:{scene:`分头去查`,sceneNote:`每个子智能体各走各的步骤，做完后留下汇报，收成一行。`,states:`状态`,failed:`失败`,done:`已完成`,helpers:[{name:`场地`,text:`在地铁站附近找一个能坐 40 人的场地`,steps:[[`正在收集离地铁站步行 10 分钟以内的场地`,`找到 12 个离地铁站步行 10 分钟以内的场地`],[`正在确认 3 月 14 日是否空闲`,`3 月 14 日空闲的还剩 4 个`]],result:`符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。`},{name:`餐食`,text:`比较三家公司的午餐盒饭`,steps:[[`正在找 40 份起送的店`,`找到三家 40 份起送的店`],[`正在确认能不能照顾忌口`,`确认了各家能不能照顾忌口`],[`正在比较每份的价格`,`比较了每份的价格`]],result:`三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。`}],stopped:{name:`资料`,text:`整理去年的参会反馈`,steps:[[``,`在共享文件夹里找到了反馈表`],[``,`反馈的汇总文件打不开`]],result:`文件设了密码。问一下当时整理的孙晓雯，就可以接着做。`}},en:{scene:`Sharing out the work`,sceneNote:`Each one goes through steps of its own, then leaves a report and closes to one line.`,states:`States`,failed:`Failed`,done:`Done`,helpers:[{name:`Venue`,text:`Find a room for 40 people close to the station`,steps:[[`Collecting venues within ten minutes of the station`,`Collected 12 venues within ten minutes of the station`],[`Checking which are free on 14 March`,`Four of them are free on 14 March`]],result:`Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.`},{name:`Lunch`,text:`Compare packed lunches from three caterers`,steps:[[`Looking for caterers who deliver 40 lunches`,`Found three caterers who deliver 40 lunches`],[`Asking how they deal with allergies`,`Asked how they deal with allergies`],[`Comparing the price of each lunch`,`Compared the price of each lunch`]],result:`All three let you change the number until noon the day before. Only one can leave out egg and wheat.`}],stopped:{name:`Material`,text:`Sum up last year’s feedback forms`,steps:[[``,`Found the forms in the shared folder`],[``,`Could not open the file with the results`]],result:`The file has a password. Emma put it together last year, so she should be able to help.`}}}),x=(e,t)=>e.steps.slice(0,t+1).map(([e,n],r)=>({id:n,state:r<t?`done`:`running`,text:r<t?n:e,tookMs:r<t?3400+r*1900:void 0}));function S({helper:e,stepMs:t}){let n=m(e.steps.length,t),[r]=(0,g.useState)(()=>Date.now()),i=n===e.steps.length;return(0,_.jsx)(v,{name:e.name,text:e.text,state:i?`done`:`running`,steps:x(e,n),result:i?e.result:void 0,since:r,tookMs:i?t*e.steps.length:void 0})}function C(){let e=o(b),[t]=e.helpers;return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(l,{title:e.scene,props:[`steps`,`result`],note:e.sceneNote,code:{ja:`import { useState } from "react";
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
</Replay>`},children:(0,_.jsx)(h,{children:e.helpers.map((e,t)=>(0,_.jsx)(S,{helper:e,stepMs:2e3+t*500},e.name))})}),(0,_.jsxs)(l,{title:e.states,props:[`state`],code:{ja:`import { type RunStep } from "./ui/run-steps";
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
/>`},children:[(0,_.jsx)(d,{label:e.done,children:t!==void 0&&(0,_.jsx)(v,{defaultOpen:!0,name:t.name,text:t.text,state:`done`,steps:x(t,t.steps.length),result:t.result,tookMs:8700})}),(0,_.jsx)(d,{label:e.failed,children:(0,_.jsx)(v,{name:e.stopped.name,text:e.stopped.text,state:`failed`,steps:e.stopped.steps.map(([,e],t)=>({id:e,text:e,state:t===0?`done`:`failed`})),result:e.stopped.result,tookMs:6100})})]})]})}export{C as default,y as meta};