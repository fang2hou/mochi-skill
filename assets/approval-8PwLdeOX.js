import{$c as e,Fs as t,Qc as n,ci as r,dr as i,er as a,fr as o,pc as s,ui as c}from"./index-DdVsLJx9.js";import{n as l}from"./code-block-VQCT4FFE.js";var u=e(n(),1),d=s(),f={title:{ja:`実行の許可`,zh:`执行确认`,en:`Approval`},group:`agents`,order:13},p=r({ja:{allowed:`許可したあと`,allowedAlways:`今後も許可したあと`,refused:`許可しなかったあと`,scene:`送る前に確かめる`,sceneNote:`どちらのボタンも、1回押せば決まります。希望があれば、先に書き添えられます。`,instead:`例：今月分だけにしてください`,again:`もう一度たずねる`,mail:`未払いの取引先3社に、支払いのお願いをメールで送ります。`,mailFacts:[[`宛先`,`経理ご担当者さま 3名`],[`件名`,`11月分のお支払いについて`],[`送信日時`,`今日 15:00`]],always:`今後も許可する選択肢`,alwaysNote:`何度も行う作業では、次からたずねないように選べます。`,command:`売上の集計を最新にするため、このコマンドを実行します。`,consent:`「はい」か「いいえ」だけで足りるとき`,consentNote:`録音への同意のように、ほかの答えがない確認では、書く欄を外します。`,record:`この会議を録音して、議事録の作成に使います。`,calendar:`来週の定例会議を、火曜の10時から木曜の14時に移します。`,calendarFacts:[[`参加者`,`佐藤さん、中村さんほか4名`]],share:`見積書のフォルダを、社外の方にも見えるようにします。`,shareFacts:[[`共有先`,`リンクを知っている全員`]],folder:`議事録を「2026年度 企画会議」のフォルダに保存します。`,said:`社外の方には、フォルダではなく見積書のPDFを1つずつ送ってください。`,by:`佐藤さん`},zh:{allowed:`允许之后`,allowedAlways:`始终允许之后`,refused:`拒绝之后`,scene:`发送之前先确认`,sceneNote:`两个按钮都是按一下就生效。有别的想法，可以先写在上面。`,instead:`例如：只更新这个月的`,again:`重新询问`,mail:`我准备给三家逾期未付款的客户发邮件，提醒他们付款。`,mailFacts:[[`收件人`,`三家公司的财务联系人`],[`主题`,`关于 11 月货款的付款提醒`],[`发送时间`,`今天 15:00`]],always:`提供“始终允许”`,alwaysNote:`需要反复做的事，可以选择以后不再询问。`,command:`为了更新销售汇总，我需要运行下面这条命令。`,consent:`只需要回答是或否时`,consentNote:`像同意录音这样没有其他答案的确认，可以去掉填写的地方。`,record:`我准备给这次会议录音，用来整理会议纪要。`,calendar:`我准备把下周的例会从周二 10 点改到周四 14 点。`,calendarFacts:[[`参会人`,`王建国、李思敏等 6 人`]],share:`我准备把报价单文件夹开放给公司以外的人查看。`,shareFacts:[[`可以查看的人`,`所有拿到链接的人`]],folder:`我准备把会议纪要存到“2026 年企划会”文件夹。`,said:`不要开放整个文件夹，把需要的报价单单独发给对方就好。`,by:`王建国`},en:{allowed:`Allowed`,allowedAlways:`Allowed from now on`,refused:`Refused`,scene:`Asking before it sends`,sceneNote:`Either button decides with one press. If you want something else, write it first.`,instead:`For example, only this month`,again:`Ask again`,mail:`I’d like to email three customers to remind them of an unpaid invoice.`,mailFacts:[[`To`,`The accounts teams of all three`],[`Subject`,`Your invoice for November`],[`Send at`,`Today, 15:00`]],always:`Offering not to ask again`,alwaysNote:`For something it does often, you can tell it to stop asking.`,command:`To bring the sales summary up to date, I need to run this command.`,consent:`When yes or no is enough`,consentNote:`Some requests have no other answer, such as consent to a recording. They leave out the field.`,record:`I’d like to record this meeting so that I can write the minutes.`,calendar:`I’d like to move next week’s team meeting from Tuesday at 10:00 to Thursday at 14:00.`,calendarFacts:[[`Guests`,`Emma Clark, James Reed and four others`]],share:`I’d like to let people outside the company see the folder with our quotes.`,shareFacts:[[`Who can see it`,`Anyone with the link`]],folder:`I’d like to save the minutes in the folder “Planning 2026”.`,said:`Please send each customer their own quote as a PDF instead.`,by:`Emma Clark`}});function m(){let e=c(p),[n,r]=(0,u.useState)(),[i,o]=(0,u.useState)(0);return(0,d.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-6)`,width:560},children:[(0,d.jsx)(a,{request:e.mail,facts:e.mailFacts,decision:n,onDecide:r},i),(0,d.jsx)(t,{tone:`quiet`,size:`compact`,disabled:n===void 0,onClick:()=>{r(void 0),o(i+1)},children:e.again})]})}function h(){let e=c(p);return(0,d.jsx)(a,{request:e.command,offersAlways:!0,insteadPlaceholder:e.instead,style:{width:560},children:(0,d.jsx)(l,{command:`make sales-summary PERIOD=2026-12 REGION=all --no-print-directory`})})}function g(){let e=c(p);return(0,d.jsx)(a,{request:e.record,withoutWords:!0,style:{width:560}})}function _(){let e=c(p);return(0,d.jsx)(a,{request:e.calendar,facts:e.calendarFacts,decision:`allowed`,decidedBy:[e.by,`14:32`],style:{width:560}})}function v(){let e=c(p);return(0,d.jsx)(a,{request:e.folder,decision:`always`,style:{width:560}})}function y(){let e=c(p);return(0,d.jsx)(a,{request:e.share,facts:e.shareFacts,decision:`refused`,words:e.said,decidedBy:[e.by,`14:35`],style:{width:560}})}function b(){let e=c(p);return(0,d.jsxs)(o,{children:[(0,d.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="未払いの取引先3社に、支払いのお願いをメールで送ります。"
        facts={[
          ["宛先", "経理ご担当者さま 3名"],
          ["件名", "11月分のお支払いについて"],
          ["送信日時", "今日 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        もう一度たずねる
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="我准备给三家逾期未付款的客户发邮件，提醒他们付款。"
        facts={[
          ["收件人", "三家公司的财务联系人"],
          ["主题", "关于 11 月货款的付款提醒"],
          ["发送时间", "今天 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        重新询问
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="I’d like to email three customers to remind them of an unpaid invoice."
        facts={[
          ["To", "The accounts teams of all three"],
          ["Subject", "Your invoice for November"],
          ["Send at", "Today, 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        Ask again
      </Button>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:m}),(0,d.jsx)(i,{id:`with-always`,code:{ja:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="売上の集計を最新にするため、このコマンドを実行します。"
      offersAlways
      insteadPlaceholder="例：今月分だけにしてください"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,zh:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="为了更新销售汇总，我需要运行下面这条命令。"
      offersAlways
      insteadPlaceholder="例如：只更新这个月的"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,en:`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="To bring the sales summary up to date, I need to run this command."
      offersAlways
      insteadPlaceholder="For example, only this month"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`},needs:{parts:[`code-block`],packages:[]},title:e.always,note:e.alwaysNote,of:h}),(0,d.jsx)(i,{id:`yes-or-no`,code:{ja:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="この会議を録音して、議事録の作成に使います。"
      withoutWords
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="我准备给这次会议录音，用来整理会议纪要。"
      withoutWords
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="I’d like to record this meeting so that I can write the minutes."
      withoutWords
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.consent,note:e.consentNote,of:g}),(0,d.jsx)(i,{id:`allowed`,code:{ja:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="来週の定例会議を、火曜の10時から木曜の14時に移します。"
      facts={[["参加者", "佐藤さん、中村さんほか4名"]]}
      decision="allowed"
      decidedBy={["佐藤さん", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="我准备把下周的例会从周二 10 点改到周四 14 点。"
      facts={[["参会人", "王建国、李思敏等 6 人"]]}
      decision="allowed"
      decidedBy={["王建国", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="I’d like to move next week’s team meeting from Tuesday at 10:00 to Thursday at 14:00."
      facts={[["Guests", "Emma Clark, James Reed and four others"]]}
      decision="allowed"
      decidedBy={["Emma Clark", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.allowed,of:_}),(0,d.jsx)(i,{id:`allowed-always`,code:{ja:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="議事録を「2026年度 企画会議」のフォルダに保存します。"
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="我准备把会议纪要存到“2026 年企划会”文件夹。"
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="I’d like to save the minutes in the folder “Planning 2026”."
      decision="always"
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.allowedAlways,of:v}),(0,d.jsx)(i,{id:`refused`,code:{ja:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="見積書のフォルダを、社外の方にも見えるようにします。"
      facts={[["共有先", "リンクを知っている全員"]]}
      decision="refused"
      words="社外の方には、フォルダではなく見積書のPDFを1つずつ送ってください。"
      decidedBy={["佐藤さん", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="我准备把报价单文件夹开放给公司以外的人查看。"
      facts={[["可以查看的人", "所有拿到链接的人"]]}
      decision="refused"
      words="不要开放整个文件夹，把需要的报价单单独发给对方就好。"
      decidedBy={["王建国", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`,en:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="I’d like to let people outside the company see the folder with our quotes."
      facts={[["Who can see it", "Anyone with the link"]]}
      decision="refused"
      words="Please send each customer their own quote as a PDF instead."
      decidedBy={["Emma Clark", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.refused,of:y})]})}export{b as default,f as meta};