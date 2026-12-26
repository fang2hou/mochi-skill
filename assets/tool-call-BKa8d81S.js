import{$c as e,At as t,Br as n,Fs as r,Ji as i,Lc as a,Ot as o,Qc as s,Xc as c,ci as l,dr as u,fr as d,kt as f,mc as p,nr as m,pc as h,ui as g}from"./index-DdVsLJx9.js";import{t as _}from"./calendar-search-Bi9UtRDc.js";var v={name:`book-user`,size:24,node:[[`path`,{d:`M15 13a3 3 0 1 0-6 0`,key:`10j68g`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}],[`circle`,{cx:`12`,cy:`8`,r:`2`,key:`1822b1`}]]};v.node;var y=c(v),b={name:`wrench`,size:24,node:[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,key:`1ngwbx`}]]};b.node;var x=c(b),S=e(s(),1),C=h();function w({input:e=[],output:t,error:r,inputLabel:a,outputLabel:o,errorLabel:s,waitingLabel:c}){let l=i({ja:{input:`渡した内容`,output:`結果`,error:`エラー`,waiting:`結果を待っています`},zh:{input:`输入`,output:`结果`,error:`错误`,waiting:`正在等待结果`},"zh-Hant":{input:`輸入`,output:`結果`,error:`錯誤`,waiting:`正在等待結果`},ko:{input:`입력`,output:`결과`,error:`오류`,waiting:`결과를 기다리고 있습니다`},en:{input:`Input`,output:`Result`,error:`Error`,waiting:`Waiting for the result`}},{input:a,output:o,error:s,waiting:c}),u=r!==void 0;return(0,C.jsxs)(`div`,{className:`ui-tool-call__detail`,children:[e.length>0&&(0,C.jsxs)(`div`,{className:`ui-tool-call__part`,children:[(0,C.jsx)(`span`,{className:`ui-label`,children:l.input}),(0,C.jsx)(m,{items:e})]}),(0,C.jsxs)(`div`,{className:`ui-tool-call__part`,"data-failed":u||void 0,children:[(0,C.jsx)(`span`,{className:`ui-label`,children:u?l.error:l.output}),(0,C.jsx)(`div`,{children:r??t??(0,C.jsx)(n,{children:l.waiting})})]})]})}function T({state:e,text:n,icon:r=x,since:i,tookMs:a,open:s,defaultOpen:c,onOpenChange:l,input:u,output:d,error:m,inputLabel:h,outputLabel:g,errorLabel:_,className:v,...y}){let[b,S]=t(e,{open:s,defaultOpen:c,onOpenChange:l},!1),T=f(e,n);return(0,C.jsxs)(`div`,{...y,className:p(`ui-tool-call`,v),children:[(0,C.jsx)(o,{state:e,icon:r,text:n,since:i,tookMs:a,open:b,onOpenChange:S,detail:(0,C.jsx)(w,{input:u,output:d,error:m,inputLabel:h,outputLabel:g,errorLabel:_})}),T]})}var E={title:{ja:`ツールの利用`,zh:`工具调用`,en:`Tool call`},group:`agents`,order:9},D=l({ja:{done:`完了`,doneNote:`押すと、渡した内容と返ってきた結果を確かめられます。`,running:`実行中`,failed:`失敗`,failedNote:`失敗したときだけ、自分から開いて理由を見せます。`,simple:`1行だけ`,scene:`呼び出しから結果まで`,again:`もう一度見る`,looking:`来週の会議室の空きを調べています`,looked:`来週の会議室の空きを調べました`,daysLabel:`期間`,days:`1月5日（月）から9日（金）`,peopleLabel:`人数`,people:`8人以上`,timeLabel:`時間帯`,time:`13:00から17:00`,free:`大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。`,contacts:`取引先の連絡先を顧客台帳で調べました`,companyLabel:`会社名`,company:`みなと工業`,departmentLabel:`部署`,department:`購買部`,found:`購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。`,mail:`中井さんにメールを送れませんでした`,toLabel:`宛先`,to:`みなと工業 購買部 中井様`,subjectLabel:`件名`,subject:`お見積もりの有効期限について`,refused:`添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。`},zh:{done:`已完成`,doneNote:`点开可以看到传入的内容和返回的结果。`,running:`进行中`,failed:`失败`,failedNote:`只有失败时才会自动展开说明原因。`,simple:`只有一行`,scene:`从调用到得到结果`,again:`再看一遍`,looking:`正在查询下周会议室的空闲时间`,looked:`查好了下周会议室的空闲时间`,daysLabel:`日期`,days:`1月5日（周一）至9日（周五）`,peopleLabel:`人数`,people:`8 人以上`,timeLabel:`时段`,time:`13:00 到 17:00`,free:`大会议室周三 13 点到 17 点空着，其他会议室都坐不下。`,contacts:`在客户档案里查到了联系人`,companyLabel:`公司`,company:`海港工业`,departmentLabel:`部门`,department:`采购部`,found:`采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。`,mail:`给周敏的邮件没能发出去`,toLabel:`收件人`,to:`海港工业采购部 周敏`,subjectLabel:`主题`,subject:`关于报价的有效期`,refused:`附件超过 25 MB，被对方的邮件服务器拒收了。`},en:{done:`Done`,doneNote:`Press the line to see what it was given and what came back.`,running:`Running`,failed:`Failed`,failedNote:`Only when it fails does it open by itself, to say why.`,simple:`The line alone`,scene:`From the call to the result`,again:`Play again`,looking:`Checking which meeting rooms are free next week`,looked:`Checked which meeting rooms are free next week`,daysLabel:`Days`,days:`Monday 5 to Friday 9 January`,peopleLabel:`People`,people:`8 or more`,timeLabel:`Time`,time:`1 pm to 5 pm`,free:`The large room is free on Wednesday from one to five. The other rooms are too small.`,contacts:`Looked up the contact in the customer records`,companyLabel:`Company`,company:`Harbour Works`,departmentLabel:`Department`,department:`Purchasing`,found:`Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten.`,mail:`Could not send the email to Helen Marsh`,toLabel:`To`,to:`Helen Marsh, Harbour Works`,subjectLabel:`Subject`,subject:`How long your quote is valid`,refused:`The attachment is larger than 25 MB, so their mail server did not accept it.`}});function O(){let e=g(D);return(0,C.jsx)(T,{icon:y,state:`done`,text:e.contacts,tookMs:1400,input:[[e.companyLabel,e.company],[e.departmentLabel,e.department]],output:e.found,style:{width:560}})}function k(){let e=g(D);return(0,C.jsx)(T,{state:`done`,text:e.looked,tookMs:3200})}function A(){let e=g(D),[t]=(0,S.useState)(()=>Date.now()-2e3);return(0,C.jsx)(T,{defaultOpen:!0,icon:_,state:`running`,text:e.looking,since:t,input:[[e.daysLabel,e.days],[e.peopleLabel,e.people],[e.timeLabel,e.time]],style:{width:560}})}function j(){let e=g(D);return(0,C.jsx)(T,{icon:a,state:`failed`,text:e.mail,tookMs:5200,input:[[e.toLabel,e.to],[e.subjectLabel,e.subject]],error:e.refused,style:{width:560}})}function M(){let e=g(D),[t,n]=(0,S.useState)(!1),[i,a]=(0,S.useState)(Date.now);return(0,S.useEffect)(()=>{if(t)return;let e=window.setTimeout(()=>n(!0),3200);return()=>window.clearTimeout(e)},[t]),(0,C.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,C.jsx)(r,{tone:`quiet`,size:`compact`,onClick:()=>{n(!1),a(Date.now())},children:e.again}),(0,C.jsx)(T,{icon:_,state:t?`done`:`running`,text:t?e.looked:e.looking,since:i,tookMs:t?3200:void 0,input:[[e.daysLabel,e.days],[e.peopleLabel,e.people],[e.timeLabel,e.time]],output:t?e.free:void 0,style:{justifySelf:`stretch`}},i)]})}function N(){let e=g(D);return(0,C.jsxs)(d,{children:[(0,C.jsx)(u,{id:`done`,code:{ja:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="取引先の連絡先を顧客台帳で調べました"
      tookMs={1400}
      input={[
        ["会社名", "みなと工業"],
        ["部署", "購買部"],
      ]}
      output="購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="在客户档案里查到了联系人"
      tookMs={1400}
      input={[
        ["公司", "海港工业"],
        ["部门", "采购部"],
      ]}
      output="采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="Looked up the contact in the customer records"
      tookMs={1400}
      input={[
        ["Company", "Harbour Works"],
        ["Department", "Purchasing"],
      ]}
      output="Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten."
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.done,note:e.doneNote,of:O}),(0,C.jsx)(u,{id:`line-alone`,code:{ja:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="来週の会議室の空きを調べました"
      tookMs={3200}
    />
  );
}`,zh:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall state="done" text="查好了下周会议室的空闲时间" tookMs={3200} />
  );
}`,en:`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall
      state="done"
      text="Checked which meeting rooms are free next week"
      tookMs={3200}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.simple,of:k}),(0,C.jsx)(u,{id:`running`,code:{ja:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="来週の会議室の空きを調べています"
      since={since}
      input={[
        ["期間", "1月5日（月）から9日（金）"],
        ["人数", "8人以上"],
        ["時間帯", "13:00から17:00"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="正在查询下周会议室的空闲时间"
      since={since}
      input={[
        ["日期", "1月5日（周一）至9日（周五）"],
        ["人数", "8 人以上"],
        ["时段", "13:00 到 17:00"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="Checking which meeting rooms are free next week"
      since={since}
      input={[
        ["Days", "Monday 5 to Friday 9 January"],
        ["People", "8 or more"],
        ["Time", "1 pm to 5 pm"],
      ]}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.running,of:A}),(0,C.jsx)(u,{id:`failed`,code:{ja:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="中井さんにメールを送れませんでした"
      tookMs={5200}
      input={[
        ["宛先", "みなと工業 購買部 中井様"],
        ["件名", "お見積もりの有効期限について"],
      ]}
      error="添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="给周敏的邮件没能发出去"
      tookMs={5200}
      input={[
        ["收件人", "海港工业采购部 周敏"],
        ["主题", "关于报价的有效期"],
      ]}
      error="附件超过 25 MB，被对方的邮件服务器拒收了。"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="Could not send the email to Helen Marsh"
      tookMs={5200}
      input={[
        ["To", "Helen Marsh, Harbour Works"],
        ["Subject", "How long your quote is valid"],
      ]}
      error="The attachment is larger than 25 MB, so their mail server did not accept it."
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.failed,note:e.failedNote,of:j}),(0,C.jsx)(u,{id:`lookup`,code:{ja:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        もう一度見る
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "来週の会議室の空きを調べました"
            : "来週の会議室の空きを調べています"
        }
        since={since}
        tookMs={done ? 3200 : undefined}
        input={[
          ["期間", "1月5日（月）から9日（金）"],
          ["人数", "8人以上"],
          ["時間帯", "13:00から17:00"],
        ]}
        output={
          done
            ? "大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。"
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,zh:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        再看一遍
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done ? "查好了下周会议室的空闲时间" : "正在查询下周会议室的空闲时间"
        }
        since={since}
        tookMs={done ? 3200 : undefined}
        input={[
          ["日期", "1月5日（周一）至9日（周五）"],
          ["人数", "8 人以上"],
          ["时段", "13:00 到 17:00"],
        ]}
        output={
          done
            ? "大会议室周三 13 点到 17 点空着，其他会议室都坐不下。"
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,en:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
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
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={
          done
            ? "Checked which meeting rooms are free next week"
            : "Checking which meeting rooms are free next week"
        }
        since={since}
        tookMs={done ? 3200 : undefined}
        input={[
          ["Days", "Monday 5 to Friday 9 January"],
          ["People", "8 or more"],
          ["Time", "1 pm to 5 pm"],
        ]}
        output={
          done
            ? "The large room is free on Wednesday from one to five. The other rooms are too small."
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:M})]})}export{N as default,E as meta};