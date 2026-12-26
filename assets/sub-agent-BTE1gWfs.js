import{At as e,Ec as t,Ji as n,Ot as r,Ps as i,Qc as a,Tt as o,Zc as s,ci as c,dr as l,fc as u,fr as d,kt as f,pc as p,ui as m}from"./index-Bz7w2ZOD.js";var h=a(s(),1),g=u();function _({name:i,text:a,state:s,steps:c=[],result:l,resultLabel:u,since:d,tookMs:m,open:h,defaultOpen:_,onOpenChange:v,className:y,...b}){let x=n({ja:{result:`報告`},zh:{result:`汇报`},"zh-Hant":{result:`回報`},ko:{result:`보고`},en:{result:`Report`}},{result:u}),[S,C]=e(s,{open:h,defaultOpen:_,onOpenChange:v}),w=f(s,`${i} ${a}`),T=c.length>0||l!==void 0;return(0,g.jsxs)(`div`,{...b,className:p(`ui-sub-agent`,y),children:[(0,g.jsx)(r,{state:s,icon:t,lead:i,text:a,since:d,tookMs:m,open:S,onOpenChange:C,detail:T?(0,g.jsxs)(`div`,{className:`ui-sub-agent__detail`,children:[c.length>0&&(0,g.jsx)(o,{steps:c}),l!==void 0&&(0,g.jsxs)(`div`,{className:`ui-sub-agent__result`,children:[(0,g.jsx)(`span`,{className:`ui-label`,children:x.result}),(0,g.jsx)(`div`,{children:l})]})]}):void 0}),w]})}var v={title:{ja:`サブエージェント`,zh:`子智能体`,en:`Sub-agent`},group:`agents`,order:11},y=c({ja:{basic:`完了`,basicNote:`終わると報告を残して1行に畳まれ、押すと読み返せます。`,open:`開いておく`,running:`作業中`,failed:`失敗`,scene:`手分けして調べる`,again:`もう一度見る`,venue:`会場の担当`,venueText:`40人が入れる会場を駅の近くで探す`,collecting:`駅から歩いて10分以内の会場を集めています`,collected:`駅から歩いて10分以内の会場を12件集めました`,checking:`3月14日の空きを確かめています`,checked:`3月14日に空いている会場を4件に絞りました`,venueResult:`条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。`,lunch:`食事の担当`,lunchText:`昼食の弁当を3社で比べる`,looking:`40個から配達できる店を探しています`,looked:`40個から配達できる店を3社見つけました`,asking:`アレルギーの対応を確かめています`,asked:`アレルギーの対応を確かめました`,comparing:`1個あたりの値段を比べています`,compared:`1個あたりの値段を比べました`,lunchResult:`3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。`,material:`資料の担当`,materialText:`昨年の参加者アンケートをまとめる`,searched:`共有フォルダーを探しました`,locked:`アンケートの集計ファイルを開けませんでした`,materialResult:`ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。`},zh:{basic:`已完成`,basicNote:`做完后留下汇报收成一行，点开可以重看。`,open:`保持展开`,running:`进行中`,failed:`失败`,scene:`分头去查`,again:`再看一遍`,venue:`场地`,venueText:`在地铁站附近找一个能坐 40 人的场地`,collecting:`正在收集离地铁站步行 10 分钟以内的场地`,collected:`找到 12 个离地铁站步行 10 分钟以内的场地`,checking:`正在确认 3 月 14 日是否空闲`,checked:`3 月 14 日空闲的还剩 4 个`,venueResult:`符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。`,lunch:`餐食`,lunchText:`比较三家公司的午餐盒饭`,looking:`正在找 40 份起送的店`,looked:`找到三家 40 份起送的店`,asking:`正在确认能不能照顾忌口`,asked:`确认了各家能不能照顾忌口`,comparing:`正在比较每份的价格`,compared:`比较了每份的价格`,lunchResult:`三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。`,material:`资料`,materialText:`整理去年的参会反馈`,searched:`在共享文件夹里找到了反馈表`,locked:`反馈的汇总文件打不开`,materialResult:`文件设了密码。问一下当时整理的孙晓雯，就可以接着做。`},en:{basic:`Done`,basicNote:`It leaves a report and closes to one line that can be opened again.`,open:`Held open`,running:`Running`,failed:`Failed`,scene:`Sharing out the work`,again:`Play again`,venue:`Venue`,venueText:`Find a room for 40 people close to the station`,collecting:`Collecting venues within ten minutes of the station`,collected:`Collected 12 venues within ten minutes of the station`,checking:`Checking which are free on 14 March`,checked:`Four of them are free on 14 March`,venueResult:`Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.`,lunch:`Lunch`,lunchText:`Compare packed lunches from three caterers`,looking:`Looking for caterers who deliver 40 lunches`,looked:`Found three caterers who deliver 40 lunches`,asking:`Asking how they deal with allergies`,asked:`Asked how they deal with allergies`,comparing:`Comparing the price of each lunch`,compared:`Compared the price of each lunch`,lunchResult:`All three let you change the number until noon the day before. Only one can leave out egg and wheat.`,material:`Material`,materialText:`Sum up last year’s feedback forms`,searched:`Found the forms in the shared folder`,locked:`Could not open the file with the results`,materialResult:`The file has a password. Emma put it together last year, so she should be able to help.`}});function b(){let e=m(y);return(0,g.jsx)(_,{name:e.venue,text:e.venueText,state:`done`,tookMs:8700,steps:[{id:`collect`,state:`done`,text:e.collected,tookMs:3400},{id:`check`,state:`done`,text:e.checked,tookMs:5300}],result:e.venueResult,style:{width:560}})}function x(){let e=m(y);return(0,g.jsx)(_,{defaultOpen:!0,name:e.venue,text:e.venueText,state:`done`,tookMs:8700,result:e.venueResult,style:{width:560}})}function S(){let e=m(y),[t]=(0,h.useState)(()=>Date.now()-4e3);return(0,g.jsx)(_,{name:e.venue,text:e.venueText,state:`running`,since:t,steps:[{id:`collect`,state:`done`,text:e.collected,tookMs:3400},{id:`check`,state:`running`,text:e.checking}],style:{width:560}})}function C(){let e=m(y);return(0,g.jsx)(_,{name:e.material,text:e.materialText,state:`failed`,tookMs:6100,steps:[{id:`search`,state:`done`,text:e.searched},{id:`open`,state:`failed`,text:e.locked}],result:e.materialResult,style:{width:560}})}function w(){let e=m(y),[t,n]=(0,h.useState)(0),[r,a]=(0,h.useState)(Date.now);return(0,h.useEffect)(()=>{if(t===3)return;let e=window.setTimeout(()=>n(t+1),2e3);return()=>window.clearTimeout(e)},[t]),(0,g.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,g.jsx)(i,{tone:`quiet`,size:`compact`,onClick:()=>{n(0),a(Date.now())},children:e.again}),(0,g.jsx)(_,{style:{justifySelf:`stretch`},name:e.venue,text:e.venueText,state:t<2?`running`:`done`,since:r,tookMs:t<2?void 0:4e3,steps:[{id:`collect`,state:t<1?`running`:`done`,text:t<1?e.collecting:e.collected},{id:`check`,state:t<1?`waiting`:t<2?`running`:`done`,text:t<2?e.checking:e.checked}],result:t<2?void 0:e.venueResult},`venue-${r}`),(0,g.jsx)(_,{style:{justifySelf:`stretch`},name:e.lunch,text:e.lunchText,state:t<3?`running`:`done`,since:r,tookMs:t<3?void 0:6e3,steps:[{id:`look`,state:t<2?`running`:`done`,text:t<2?e.looking:e.looked},{id:`ask`,state:t<1?`waiting`:t<2?`running`:`done`,text:t<2?e.asking:e.asked},{id:`compare`,state:t<2?`waiting`:t<3?`running`:`done`,text:t<3?e.comparing:e.compared}],result:t<3?void 0:e.lunchResult},`lunch-${r}`)]})}function T(){let e=m(y);return(0,g.jsxs)(d,{children:[(0,g.jsx)(l,{id:`basic`,code:{ja:`import { SubAgent } from "./ui/sub-agent";

export function Basic() {
  return (
    <SubAgent
      name="会場の担当"
      text="40人が入れる会場を駅の近くで探す"
      state="done"
      tookMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "駅から歩いて10分以内の会場を12件集めました",
          tookMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "3月14日に空いている会場を4件に絞りました",
          tookMs: 5300,
        },
      ]}
      result="条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { SubAgent } from "./ui/sub-agent";

export function Basic() {
  return (
    <SubAgent
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="done"
      tookMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "找到 12 个离地铁站步行 10 分钟以内的场地",
          tookMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "3 月 14 日空闲的还剩 4 个",
          tookMs: 5300,
        },
      ]}
      result="符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { SubAgent } from "./ui/sub-agent";

export function Basic() {
  return (
    <SubAgent
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="done"
      tookMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "Collected 12 venues within ten minutes of the station",
          tookMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "Four of them are free on 14 March",
          tookMs: 5300,
        },
      ]}
      result="Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day."
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:b}),(0,g.jsx)(l,{id:`held-open`,code:{ja:`import { SubAgent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <SubAgent
      defaultOpen
      name="会場の担当"
      text="40人が入れる会場を駅の近くで探す"
      state="done"
      tookMs={8700}
      result="条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { SubAgent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <SubAgent
      defaultOpen
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="done"
      tookMs={8700}
      result="符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { SubAgent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <SubAgent
      defaultOpen
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="done"
      tookMs={8700}
      result="Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day."
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.open,of:x}),(0,g.jsx)(l,{id:`running`,code:{ja:`import { useState } from "react";
import { SubAgent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <SubAgent
      name="会場の担当"
      text="40人が入れる会場を駅の近くで探す"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "駅から歩いて10分以内の会場を12件集めました",
          tookMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "3月14日の空きを確かめています",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { useState } from "react";
import { SubAgent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <SubAgent
      name="场地"
      text="在地铁站附近找一个能坐 40 人的场地"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "找到 12 个离地铁站步行 10 分钟以内的场地",
          tookMs: 3400,
        },
        { id: "check", state: "running", text: "正在确认 3 月 14 日是否空闲" },
      ]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { useState } from "react";
import { SubAgent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <SubAgent
      name="Venue"
      text="Find a room for 40 people close to the station"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "Collected 12 venues within ten minutes of the station",
          tookMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "Checking which are free on 14 March",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.running,of:S}),(0,g.jsx)(l,{id:`failed`,code:{ja:`import { SubAgent } from "./ui/sub-agent";

export function Failed() {
  return (
    <SubAgent
      name="資料の担当"
      text="昨年の参加者アンケートをまとめる"
      state="failed"
      tookMs={6100}
      steps={[
        { id: "search", state: "done", text: "共有フォルダーを探しました" },
        {
          id: "open",
          state: "failed",
          text: "アンケートの集計ファイルを開けませんでした",
        },
      ]}
      result="ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { SubAgent } from "./ui/sub-agent";

export function Failed() {
  return (
    <SubAgent
      name="资料"
      text="整理去年的参会反馈"
      state="failed"
      tookMs={6100}
      steps={[
        { id: "search", state: "done", text: "在共享文件夹里找到了反馈表" },
        { id: "open", state: "failed", text: "反馈的汇总文件打不开" },
      ]}
      result="文件设了密码。问一下当时整理的孙晓雯，就可以接着做。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { SubAgent } from "./ui/sub-agent";

export function Failed() {
  return (
    <SubAgent
      name="Material"
      text="Sum up last year’s feedback forms"
      state="failed"
      tookMs={6100}
      steps={[
        {
          id: "search",
          state: "done",
          text: "Found the forms in the shared folder",
        },
        {
          id: "open",
          state: "failed",
          text: "Could not open the file with the results",
        },
      ]}
      result="The file has a password. Emma put it together last year, so she should be able to help."
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.failed,of:C}),(0,g.jsx)(l,{id:`team`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SubAgent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        もう一度見る
      </Button>
      <SubAgent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="会場の担当"
        text="40人が入れる会場を駅の近くで探す"
        state={step < 2 ? "running" : "done"}
        since={since}
        tookMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "駅から歩いて10分以内の会場を集めています"
                : "駅から歩いて10分以内の会場を12件集めました",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "3月14日の空きを確かめています"
                : "3月14日に空いている会場を4件に絞りました",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。"
        }
      />
      <SubAgent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="食事の担当"
        text="昼食の弁当を3社で比べる"
        state={step < 3 ? "running" : "done"}
        since={since}
        tookMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "40個から配達できる店を探しています"
                : "40個から配達できる店を3社見つけました",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "アレルギーの対応を確かめています"
                : "アレルギーの対応を確かめました",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "1個あたりの値段を比べています"
                : "1個あたりの値段を比べました",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。"
        }
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SubAgent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        再看一遍
      </Button>
      <SubAgent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="场地"
        text="在地铁站附近找一个能坐 40 人的场地"
        state={step < 2 ? "running" : "done"}
        since={since}
        tookMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "正在收集离地铁站步行 10 分钟以内的场地"
                : "找到 12 个离地铁站步行 10 分钟以内的场地",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "正在确认 3 月 14 日是否空闲"
                : "3 月 14 日空闲的还剩 4 个",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。"
        }
      />
      <SubAgent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="餐食"
        text="比较三家公司的午餐盒饭"
        state={step < 3 ? "running" : "done"}
        since={since}
        tookMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text: step < 2 ? "正在找 40 份起送的店" : "找到三家 40 份起送的店",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2 ? "正在确认能不能照顾忌口" : "确认了各家能不能照顾忌口",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text: step < 3 ? "正在比较每份的价格" : "比较了每份的价格",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。"
        }
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SubAgent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <SubAgent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Venue"
        text="Find a room for 40 people close to the station"
        state={step < 2 ? "running" : "done"}
        since={since}
        tookMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "Collecting venues within ten minutes of the station"
                : "Collected 12 venues within ten minutes of the station",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Checking which are free on 14 March"
                : "Four of them are free on 14 March",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day."
        }
      />
      <SubAgent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="Lunch"
        text="Compare packed lunches from three caterers"
        state={step < 3 ? "running" : "done"}
        since={since}
        tookMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Looking for caterers who deliver 40 lunches"
                : "Found three caterers who deliver 40 lunches",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "Asking how they deal with allergies"
                : "Asked how they deal with allergies",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "Comparing the price of each lunch"
                : "Compared the price of each lunch",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "All three let you change the number until noon the day before. Only one can leave out egg and wheat."
        }
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:w})]})}export{T as default,v as meta};