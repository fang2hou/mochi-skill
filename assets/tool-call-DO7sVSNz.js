import{Ac as e,At as t,Gc as n,Kc as r,Ki as i,Ot as a,Uc as o,ci as s,dc as c,kt as l,mr as u,oi as d,pr as f,tr as p,uc as m,zr as h}from"./index-DISv5XuY.js";import{t as g}from"./calendar-search-BhdcndQN.js";import{n as _,t as v}from"./replay-0jJdm7Et.js";var y={name:`book-user`,size:24,node:[[`path`,{d:`M15 13a3 3 0 1 0-6 0`,key:`10j68g`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20`,key:`k3hazp`}],[`circle`,{cx:`12`,cy:`8`,r:`2`,key:`1822b1`}]]};y.node;var b=o(y),x={name:`wrench`,size:24,node:[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,key:`1ngwbx`}]]};x.node;var S=o(x),C=r(n(),1),w=m();function T({input:e=[],output:t,error:n,inputLabel:r,outputLabel:a,errorLabel:o,waitingLabel:s}){let c=i({ja:{input:`渡した内容`,output:`結果`,error:`エラー`,waiting:`結果を待っています`},zh:{input:`输入`,output:`结果`,error:`错误`,waiting:`正在等待结果`},"zh-Hant":{input:`輸入`,output:`結果`,error:`錯誤`,waiting:`正在等待結果`},ko:{input:`입력`,output:`결과`,error:`오류`,waiting:`결과를 기다리고 있습니다`},en:{input:`Input`,output:`Result`,error:`Error`,waiting:`Waiting for the result`}},{input:r,output:a,error:o,waiting:s}),l=n!==void 0;return(0,w.jsxs)(`div`,{className:`ui-tool-call__detail`,children:[e.length>0&&(0,w.jsxs)(`div`,{className:`ui-tool-call__part`,children:[(0,w.jsx)(`span`,{className:`ui-label`,children:c.input}),(0,w.jsx)(p,{items:e})]}),(0,w.jsxs)(`div`,{className:`ui-tool-call__part`,"data-failed":l||void 0,children:[(0,w.jsx)(`span`,{className:`ui-label`,children:l?c.error:c.output}),(0,w.jsx)(`div`,{children:n??t??(0,w.jsx)(h,{children:c.waiting})})]})]})}function E({state:e,text:n,icon:r=S,since:i,tookMs:o,open:s,defaultOpen:u,onOpenChange:d,input:f,output:p,error:m,inputLabel:h,outputLabel:g,errorLabel:_,className:v,...y}){let[b,x]=t(e,{open:s,defaultOpen:u,onOpenChange:d},!1),C=l(e,n);return(0,w.jsxs)(`div`,{...y,className:c(`ui-tool-call`,v),children:[(0,w.jsx)(a,{state:e,icon:r,text:n,since:i,tookMs:o,open:b,onOpenChange:x,detail:(0,w.jsx)(T,{input:f,output:p,error:m,inputLabel:h,outputLabel:g,errorLabel:_})}),C]})}var D={title:{ja:`ツールの利用`,zh:`工具调用`,en:`Tool call`},group:`agents`,order:9},O=d({ja:{states:`状態`,statesNote:`押すと、渡した内容と返ってきた結果を確かめられます。`,running:`実行中`,done:`完了`,failed:`失敗`,scene:`呼び出しから結果まで`,sceneNote:`すぐに終わる作業なので、自分からは開きません。失敗したときだけ、理由を開いて見せます。`,looking:`来週の会議室の空きを調べています`,looked:`来週の会議室の空きを調べました`,calendar:[[`期間`,`1月5日（月）から9日（金）`],[`人数`,`8人以上`],[`時間帯`,`13:00から17:00`]],free:`大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。`,contacts:`取引先の連絡先を顧客台帳で調べました`,person:[[`会社名`,`みなと工業`],[`部署`,`購買部`]],found:`購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。`,mail:`中井さんにメールを送れませんでした`,mailTo:[[`宛先`,`みなと工業 購買部 中井様`],[`件名`,`お見積もりの有効期限について`]],refused:`添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。`},zh:{states:`状态`,statesNote:`点开可以看到传入的内容和返回的结果。`,running:`进行中`,done:`已完成`,failed:`失败`,scene:`从调用到得到结果`,sceneNote:`这类操作很快就结束，所以不会自动展开；只有失败时才会展开说明原因。`,looking:`正在查询下周会议室的空闲时间`,looked:`查好了下周会议室的空闲时间`,calendar:[[`日期`,`1月5日（周一）至9日（周五）`],[`人数`,`8 人以上`],[`时段`,`13:00 到 17:00`]],free:`大会议室周三 13 点到 17 点空着，其他会议室都坐不下。`,contacts:`在客户档案里查到了联系人`,person:[[`公司`,`海港工业`],[`部门`,`采购部`]],found:`采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。`,mail:`给周敏的邮件没能发出去`,mailTo:[[`收件人`,`海港工业采购部 周敏`],[`主题`,`关于报价的有效期`]],refused:`附件超过 25 MB，被对方的邮件服务器拒收了。`},en:{states:`States`,statesNote:`Press a line to see what it was given and what came back.`,running:`Running`,done:`Done`,failed:`Failed`,scene:`From the call to the result`,sceneNote:`Work this short does not open by itself. Only when it fails does it open, to say why.`,looking:`Checking which meeting rooms are free next week`,looked:`Checked which meeting rooms are free next week`,calendar:[[`Days`,`Monday 5 to Friday 9 January`],[`People`,`8 or more`],[`Time`,`1 pm to 5 pm`]],free:`The large room is free on Wednesday from one to five. The other rooms are too small.`,contacts:`Looked up the contact in the customer records`,person:[[`Company`,`Harbour Works`],[`Department`,`Purchasing`]],found:`Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten.`,mail:`Could not send the email to Helen Marsh`,mailTo:[[`To`,`Helen Marsh, Harbour Works`],[`Subject`,`How long your quote is valid`]],refused:`The attachment is larger than 25 MB, so their mail server did not accept it.`}});function k(){let e=s(O),t=_(2,1600),[n]=(0,C.useState)(()=>Date.now()),r=t===2;return(0,w.jsx)(E,{icon:g,state:r?`done`:`running`,text:r?e.looked:e.looking,since:n,tookMs:r?3200:void 0,input:e.calendar,output:r?e.free:void 0})}function A(){let t=s(O),[n]=(0,C.useState)(()=>Date.now()-2e3);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(u,{title:t.scene,props:[`input`,`output`],note:t.sceneNote,code:{ja:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

function Lookup() {
  const stage = useStage(2, 1600);
  const [since] = useState(() => Date.now());
  const done = stage === 2;
  return (
    <ToolCall
      icon={CalendarSearch}
      state={done ? "done" : "running"}
      text={done ? "来週の会議室の空きを調べました" : "来週の会議室の空きを調べています"}
      since={since}
      tookMs={done ? 3200 : undefined}
      input={[["期間", "1月5日（月）から9日（金）"], ["人数", "8人以上"], ["時間帯", "13:00から17:00"]]}
      output={done ? "大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。" : undefined}
    />
  );
}

const [since] = useState(() => Date.now() - 2000);

<Replay>
  <Lookup />
</Replay>`,zh:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

function Lookup() {
  const stage = useStage(2, 1600);
  const [since] = useState(() => Date.now());
  const done = stage === 2;
  return (
    <ToolCall
      icon={CalendarSearch}
      state={done ? "done" : "running"}
      text={done ? "查好了下周会议室的空闲时间" : "正在查询下周会议室的空闲时间"}
      since={since}
      tookMs={done ? 3200 : undefined}
      input={[["日期", "1月5日（周一）至9日（周五）"], ["人数", "8 人以上"], ["时段", "13:00 到 17:00"]]}
      output={done ? "大会议室周三 13 点到 17 点空着，其他会议室都坐不下。" : undefined}
    />
  );
}

const [since] = useState(() => Date.now() - 2000);

<Replay>
  <Lookup />
</Replay>`,en:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

function Lookup() {
  const stage = useStage(2, 1600);
  const [since] = useState(() => Date.now());
  const done = stage === 2;
  return (
    <ToolCall
      icon={CalendarSearch}
      state={done ? "done" : "running"}
      text={done ? "Checked which meeting rooms are free next week" : "Checking which meeting rooms are free next week"}
      since={since}
      tookMs={done ? 3200 : undefined}
      input={[
  ["Days", "Monday 5 to Friday 9 January"],
  ["People", "8 or more"],
  ["Time", "1 pm to 5 pm"],
]}
      output={done ? "The large room is free on Wednesday from one to five. The other rooms are too small." : undefined}
    />
  );
}

const [since] = useState(() => Date.now() - 2000);

<Replay>
  <Lookup />
</Replay>`},children:(0,w.jsx)(v,{children:(0,w.jsx)(k,{})})}),(0,w.jsxs)(u,{title:t.states,props:[`state`,`error`],note:t.statesNote,code:{ja:`import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

const [since] = useState(() => Date.now() - 2000);

<ToolCall
  defaultOpen
  icon={CalendarSearch}
  state="running"
  text="来週の会議室の空きを調べています"
  since={since}
  input={[["期間", "1月5日（月）から9日（金）"], ["人数", "8人以上"], ["時間帯", "13:00から17:00"]]}
/>

<ToolCall
  icon={BookUser}
  state="done"
  text="取引先の連絡先を顧客台帳で調べました"
  tookMs={1400}
  input={[["会社名", "みなと工業"], ["部署", "購買部"]]}
  output="購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。"
/>

<ToolCall
  icon={Mail}
  state="failed"
  text="中井さんにメールを送れませんでした"
  tookMs={5200}
  input={[["宛先", "みなと工業 購買部 中井様"], ["件名", "お見積もりの有効期限について"]]}
  error="添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。"
/>`,zh:`import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

const [since] = useState(() => Date.now() - 2000);

<ToolCall
  defaultOpen
  icon={CalendarSearch}
  state="running"
  text="正在查询下周会议室的空闲时间"
  since={since}
  input={[["日期", "1月5日（周一）至9日（周五）"], ["人数", "8 人以上"], ["时段", "13:00 到 17:00"]]}
/>

<ToolCall
  icon={BookUser}
  state="done"
  text="在客户档案里查到了联系人"
  tookMs={1400}
  input={[["公司", "海港工业"], ["部门", "采购部"]]}
  output="采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。"
/>

<ToolCall
  icon={Mail}
  state="failed"
  text="给周敏的邮件没能发出去"
  tookMs={5200}
  input={[["收件人", "海港工业采购部 周敏"], ["主题", "关于报价的有效期"]]}
  error="附件超过 25 MB，被对方的邮件服务器拒收了。"
/>`,en:`import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

const [since] = useState(() => Date.now() - 2000);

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
          />
        
          <ToolCall
            icon={BookUser}
            state="done"
            text="Looked up the contact in the customer records"
            tookMs={1400}
            input={[["Company", "Harbour Works"], ["Department", "Purchasing"]]}
            output="Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten."
          />
        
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
          />`},children:[(0,w.jsx)(f,{label:t.running,children:(0,w.jsx)(E,{defaultOpen:!0,icon:g,state:`running`,text:t.looking,since:n,input:t.calendar})}),(0,w.jsx)(f,{label:t.done,children:(0,w.jsx)(E,{icon:b,state:`done`,text:t.contacts,tookMs:1400,input:t.person,output:t.found})}),(0,w.jsx)(f,{label:t.failed,children:(0,w.jsx)(E,{icon:e,state:`failed`,text:t.mail,tookMs:5200,input:t.mailTo,error:t.refused})})]})]})}export{A as default,D as meta};