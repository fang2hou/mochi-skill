import{Et as e,Ps as t,Qc as n,Tt as r,Zc as i,ci as a,dr as o,fc as s,fr as c,ui as l}from"./index-Bz7w2ZOD.js";import{n as u}from"./code-block-Bhcpl3bt.js";var d=n(i(),1),f=s(),p={title:{ja:`作業の手順`,zh:`执行步骤`,en:`Run steps`},group:`agents`,order:7},m=a({ja:{basic:`終わった作業`,basicNote:`1行にまとまります。押すと手順を確かめられます。`,running:`作業中`,failed:`失敗`,list:`手順だけを並べる`,listNote:`見出しを別に持つ場所で使います。`,scene:`始まりから終わりまで`,again:`もう一度見る`,export:`11月分の請求書を取り出しました`,compare:`入金の記録と1件ずつ照らし合わせました`,comparing:`入金の記録と1件ずつ照らし合わせています`,find:`支払期日を過ぎた請求書を3件見つけました`,finding:`支払期日を過ぎた請求書を探しています`,looked:`取引先ごとの担当者を顧客台帳で調べました`,drafted:`お支払いをお願いするメールの下書きを書きました`,lookup:`取引先ごとの担当者を調べます`,lost:`取引先ごとの担当者を調べられませんでした`,draft:`お支払いをお願いするメールの下書きを書きます`,found:`請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。`,noAccess:`顧客台帳を見る権限がありません。管理者に閲覧の許可を頼むと、ここから続けられます。`},zh:{basic:`完成的任务`,basicNote:`收成一行，点开查看步骤。`,running:`进行中`,failed:`失败`,list:`只列步骤`,listNote:`用在另有标题的地方。`,scene:`从开始到完成`,again:`再看一遍`,export:`导出了 11 月的发票`,compare:`逐笔核对了到账记录`,comparing:`正在逐笔核对到账记录`,find:`发现有 3 张发票已经逾期`,finding:`正在找出逾期的发票`,looked:`在客户档案里查到了各家的联系人`,drafted:`写好了提醒付款的邮件草稿`,lookup:`查找各家的联系人`,lost:`没能查到各家的联系人`,draft:`起草提醒付款的邮件`,found:`一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。`,noAccess:`没有查看客户档案的权限。请管理员开通以后，可以从这一步继续。`},en:{basic:`Finished work`,basicNote:`It comes to one line; press it to see the steps.`,running:`Running`,failed:`Failed`,list:`The steps alone`,listNote:`For a place that has a heading of its own.`,scene:`From start to finish`,again:`Play again`,export:`Took the November invoices out`,compare:`Compared each one with the payments we received`,comparing:`Comparing each one with the payments we received`,find:`Found three invoices past their due date`,finding:`Looking for invoices past their due date`,looked:`Looked up the contact for each customer`,drafted:`Drafted an email asking for payment`,lookup:`Look up the contact for each customer`,lost:`Could not look up the contact for each customer`,draft:`Draft an email asking for payment`,found:`There are 128 invoices in all, and 125 of them have been paid. The other three are more than 30 days overdue.`,noAccess:`It is not allowed to see the customer records. Once an administrator grants access, it can go on from here.`}});function h(){let t=l(m);return(0,f.jsx)(e,{style:{width:560},tookMs:38e3,steps:[{id:`export`,state:`done`,text:t.export,tookMs:6200,detail:(0,f.jsx)(u,{command:`ledger export invoices --month 2026-11`})},{id:`compare`,state:`done`,text:t.compare,tookMs:14300},{id:`find`,state:`done`,text:t.find,tookMs:4100,detail:t.found},{id:`lookup`,state:`done`,text:t.looked,tookMs:7600},{id:`draft`,state:`done`,text:t.drafted,tookMs:5800}]})}function g(){let t=l(m),[n]=(0,d.useState)(()=>Date.now()-24e3);return(0,f.jsx)(e,{style:{width:560},since:n,steps:[{id:`export`,state:`done`,text:t.export,tookMs:6200},{id:`compare`,state:`running`,text:t.comparing},{id:`lookup`,state:`waiting`,text:t.lookup}]})}function _(){let t=l(m);return(0,f.jsx)(e,{style:{width:560},tookMs:24600,steps:[{id:`export`,state:`done`,text:t.export,tookMs:6200},{id:`lookup`,state:`failed`,text:t.lost,detail:t.noAccess},{id:`draft`,state:`waiting`,text:t.draft}]})}function v(){let e=l(m);return(0,f.jsx)(r,{style:{width:560},steps:[{id:`export`,state:`done`,text:e.export,tookMs:6200},{id:`compare`,state:`running`,text:e.comparing},{id:`draft`,state:`waiting`,text:e.draft}]})}function y(){let n=l(m),[r,i]=(0,d.useState)(0),[a,o]=(0,d.useState)(Date.now);(0,d.useEffect)(()=>{if(r===5)return;let e=window.setTimeout(()=>i(r+1),1700);return()=>window.clearTimeout(e)},[r]);let s=e=>e<r?`done`:e===r?`running`:`waiting`;return(0,f.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,f.jsx)(t,{tone:`quiet`,size:`compact`,onClick:()=>{i(0),o(Date.now())},children:n.again}),(0,f.jsx)(e,{style:{justifySelf:`stretch`},since:a,tookMs:r===5?8500:void 0,steps:[{id:`export`,state:s(0),text:n.export},{id:`compare`,state:s(1),text:r>1?n.compare:n.comparing},{id:`find`,state:s(2),text:r>2?n.find:n.finding},{id:`lookup`,state:s(3),text:r>3?n.looked:n.lookup},{id:`draft`,state:s(4),text:r>4?n.drafted:n.draft}]},a)]})}function b(){let e=l(m);return(0,f.jsxs)(c,{children:[(0,f.jsx)(o,{id:`basic`,code:{ja:`import { CodeCommand } from "./ui/code-block";
import { RunSteps } from "./ui/run-steps";

export function Basic() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を取り出しました",
          tookMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "入金の記録と1件ずつ照らし合わせました",
          tookMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "支払期日を過ぎた請求書を3件見つけました",
          tookMs: 4100,
          detail:
            "請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。",
        },
        {
          id: "lookup",
          state: "done",
          text: "取引先ごとの担当者を顧客台帳で調べました",
          tookMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "お支払いをお願いするメールの下書きを書きました",
          tookMs: 5800,
        },
      ]}
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";
import { RunSteps } from "./ui/run-steps";

export function Basic() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          tookMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "逐笔核对了到账记录",
          tookMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "发现有 3 张发票已经逾期",
          tookMs: 4100,
          detail:
            "一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。",
        },
        {
          id: "lookup",
          state: "done",
          text: "在客户档案里查到了各家的联系人",
          tookMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "写好了提醒付款的邮件草稿",
          tookMs: 5800,
        },
      ]}
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";
import { RunSteps } from "./ui/run-steps";

export function Basic() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Took the November invoices out",
          tookMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "Compared each one with the payments we received",
          tookMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "Found three invoices past their due date",
          tookMs: 4100,
          detail:
            "There are 128 invoices in all, and 125 of them have been paid. The other three are more than 30 days overdue.",
        },
        {
          id: "lookup",
          state: "done",
          text: "Looked up the contact for each customer",
          tookMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "Drafted an email asking for payment",
          tookMs: 5800,
        },
      ]}
    />
  );
}`},needs:{parts:[`code-block`],packages:[]},title:e.basic,note:e.basicNote,of:h}),(0,f.jsx)(o,{id:`running`,code:{ja:`import { useState } from "react";
import { RunSteps } from "./ui/run-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <RunSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を取り出しました",
          tookMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "入金の記録と1件ずつ照らし合わせています",
        },
        {
          id: "lookup",
          state: "waiting",
          text: "取引先ごとの担当者を調べます",
        },
      ]}
    />
  );
}`,zh:`import { useState } from "react";
import { RunSteps } from "./ui/run-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <RunSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          tookMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐笔核对到账记录" },
        { id: "lookup", state: "waiting", text: "查找各家的联系人" },
      ]}
    />
  );
}`,en:`import { useState } from "react";
import { RunSteps } from "./ui/run-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <RunSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Took the November invoices out",
          tookMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Comparing each one with the payments we received",
        },
        {
          id: "lookup",
          state: "waiting",
          text: "Look up the contact for each customer",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.running,of:g}),(0,f.jsx)(o,{id:`failed`,code:{ja:`import { RunSteps } from "./ui/run-steps";

export function Failed() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を取り出しました",
          tookMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "取引先ごとの担当者を調べられませんでした",
          detail:
            "顧客台帳を見る権限がありません。管理者に閲覧の許可を頼むと、ここから続けられます。",
        },
        {
          id: "draft",
          state: "waiting",
          text: "お支払いをお願いするメールの下書きを書きます",
        },
      ]}
    />
  );
}`,zh:`import { RunSteps } from "./ui/run-steps";

export function Failed() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          tookMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "没能查到各家的联系人",
          detail:
            "没有查看客户档案的权限。请管理员开通以后，可以从这一步继续。",
        },
        { id: "draft", state: "waiting", text: "起草提醒付款的邮件" },
      ]}
    />
  );
}`,en:`import { RunSteps } from "./ui/run-steps";

export function Failed() {
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Took the November invoices out",
          tookMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "Could not look up the contact for each customer",
          detail:
            "It is not allowed to see the customer records. Once an administrator grants access, it can go on from here.",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Draft an email asking for payment",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.failed,of:_}),(0,f.jsx)(o,{id:`list-only`,code:{ja:`import { RunStepList } from "./ui/run-steps";

export function ListOnly() {
  return (
    <RunStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11月分の請求書を取り出しました",
          tookMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "入金の記録と1件ずつ照らし合わせています",
        },
        {
          id: "draft",
          state: "waiting",
          text: "お支払いをお願いするメールの下書きを書きます",
        },
      ]}
    />
  );
}`,zh:`import { RunStepList } from "./ui/run-steps";

export function ListOnly() {
  return (
    <RunStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "导出了 11 月的发票",
          tookMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐笔核对到账记录" },
        { id: "draft", state: "waiting", text: "起草提醒付款的邮件" },
      ]}
    />
  );
}`,en:`import { RunStepList } from "./ui/run-steps";

export function ListOnly() {
  return (
    <RunStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "Took the November invoices out",
          tookMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "Comparing each one with the payments we received",
        },
        {
          id: "draft",
          state: "waiting",
          text: "Draft an email asking for payment",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.list,note:e.listNote,of:v}),(0,f.jsx)(o,{id:`at-work`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { RunSteps } from "./ui/run-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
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
          setDone(0);
          setSince(Date.now());
        }}
      >
        もう一度見る
      </Button>
      <RunSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        tookMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "11月分の請求書を取り出しました",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "入金の記録と1件ずつ照らし合わせました"
                : "入金の記録と1件ずつ照らし合わせています",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "支払期日を過ぎた請求書を3件見つけました"
                : "支払期日を過ぎた請求書を探しています",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "取引先ごとの担当者を顧客台帳で調べました"
                : "取引先ごとの担当者を調べます",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "お支払いをお願いするメールの下書きを書きました"
                : "お支払いをお願いするメールの下書きを書きます",
          },
        ]}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { RunSteps } from "./ui/run-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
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
          setDone(0);
          setSince(Date.now());
        }}
      >
        再看一遍
      </Button>
      <RunSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        tookMs={done === 5 ? 8500 : undefined}
        steps={[
          { id: "export", state: stateOf(0), text: "导出了 11 月的发票" },
          {
            id: "compare",
            state: stateOf(1),
            text: done > 1 ? "逐笔核对了到账记录" : "正在逐笔核对到账记录",
          },
          {
            id: "find",
            state: stateOf(2),
            text: done > 2 ? "发现有 3 张发票已经逾期" : "正在找出逾期的发票",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3 ? "在客户档案里查到了各家的联系人" : "查找各家的联系人",
          },
          {
            id: "draft",
            state: stateOf(4),
            text: done > 4 ? "写好了提醒付款的邮件草稿" : "起草提醒付款的邮件",
          },
        ]}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { RunSteps } from "./ui/run-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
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
          setDone(0);
          setSince(Date.now());
        }}
      >
        Play again
      </Button>
      <RunSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        tookMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "Took the November invoices out",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "Compared each one with the payments we received"
                : "Comparing each one with the payments we received",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "Found three invoices past their due date"
                : "Looking for invoices past their due date",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "Looked up the contact for each customer"
                : "Look up the contact for each customer",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "Drafted an email asking for payment"
                : "Draft an email asking for payment",
          },
        ]}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:y})]})}export{b as default,p as meta};