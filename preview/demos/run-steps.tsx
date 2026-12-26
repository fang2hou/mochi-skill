import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { CodeCommand } from "../../registry/ui/code-block";
import { RunSteps, RunStepList } from "../../registry/ui/run-steps";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "作業の手順", zh: "执行步骤", en: "Run steps" },
  group: "agents",
  order: 7,
};

const texts = defineTexts({
  ja: {
    basic: "終わった作業",
    basicNote: "1行にまとまります。押すと手順を確かめられます。",
    running: "作業中",
    failed: "失敗",
    list: "手順だけを並べる",
    listNote: "見出しを別に持つ場所で使います。",
    scene: "始まりから終わりまで",
    again: "もう一度見る",
    export: "11月分の請求書を取り出しました",
    compare: "入金の記録と1件ずつ照らし合わせました",
    comparing: "入金の記録と1件ずつ照らし合わせています",
    find: "支払期日を過ぎた請求書を3件見つけました",
    finding: "支払期日を過ぎた請求書を探しています",
    looked: "取引先ごとの担当者を顧客台帳で調べました",
    drafted: "お支払いをお願いするメールの下書きを書きました",
    lookup: "取引先ごとの担当者を調べます",
    lost: "取引先ごとの担当者を調べられませんでした",
    draft: "お支払いをお願いするメールの下書きを書きます",
    found:
      "請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。",
    noAccess:
      "顧客台帳を見る権限がありません。管理者に閲覧の許可を頼むと、ここから続けられます。",
  },
  zh: {
    basic: "完成的任务",
    basicNote: "收成一行，点开查看步骤。",
    running: "进行中",
    failed: "失败",
    list: "只列步骤",
    listNote: "用在另有标题的地方。",
    scene: "从开始到完成",
    again: "再看一遍",
    export: "导出了 11 月的发票",
    compare: "逐笔核对了到账记录",
    comparing: "正在逐笔核对到账记录",
    find: "发现有 3 张发票已经逾期",
    finding: "正在找出逾期的发票",
    looked: "在客户档案里查到了各家的联系人",
    drafted: "写好了提醒付款的邮件草稿",
    lookup: "查找各家的联系人",
    lost: "没能查到各家的联系人",
    draft: "起草提醒付款的邮件",
    found:
      "一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。",
    noAccess: "没有查看客户档案的权限。请管理员开通以后，可以从这一步继续。",
  },
  en: {
    basic: "Finished work",
    basicNote: "It comes to one line; press it to see the steps.",
    running: "Running",
    failed: "Failed",
    list: "The steps alone",
    listNote: "For a place that has a heading of its own.",
    scene: "From start to finish",
    again: "Play again",
    export: "Took the November invoices out",
    compare: "Compared each one with the payments we received",
    comparing: "Comparing each one with the payments we received",
    find: "Found three invoices past their due date",
    finding: "Looking for invoices past their due date",
    looked: "Looked up the contact for each customer",
    drafted: "Drafted an email asking for payment",
    lookup: "Look up the contact for each customer",
    lost: "Could not look up the contact for each customer",
    draft: "Draft an email asking for payment",
    found:
      "There are 128 invoices in all, and 125 of them have been paid. The other three are more than 30 days overdue.",
    noAccess:
      "It is not allowed to see the customer records. Once an administrator grants access, it can go on from here.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: t.export,
          tookMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        { id: "compare", state: "done", text: t.compare, tookMs: 14_300 },
        {
          id: "find",
          state: "done",
          text: t.find,
          tookMs: 4100,
          detail: t.found,
        },
        { id: "lookup", state: "done", text: t.looked, tookMs: 7600 },
        { id: "draft", state: "done", text: t.drafted, tookMs: 5800 },
      ]}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <RunSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        { id: "export", state: "done", text: t.export, tookMs: 6200 },
        { id: "compare", state: "running", text: t.comparing },
        { id: "lookup", state: "waiting", text: t.lookup },
      ]}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <RunSteps
      style={{ width: 560 }}
      tookMs={24_600}
      steps={[
        { id: "export", state: "done", text: t.export, tookMs: 6200 },
        { id: "lookup", state: "failed", text: t.lost, detail: t.noAccess },
        { id: "draft", state: "waiting", text: t.draft },
      ]}
    />
  );
}

function ListOnly() {
  const t = useTexts(texts);
  return (
    <RunStepList
      style={{ width: 560 }}
      steps={[
        { id: "export", state: "done", text: t.export, tookMs: 6200 },
        { id: "compare", state: "running", text: t.comparing },
        { id: "draft", state: "waiting", text: t.draft },
      ]}
    />
  );
}

function AtWork() {
  const t = useTexts(texts);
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
      <RunSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        tookMs={done === 5 ? 8500 : undefined}
        steps={[
          { id: "export", state: stateOf(0), text: t.export },
          {
            id: "compare",
            state: stateOf(1),
            text: done > 1 ? t.compare : t.comparing,
          },
          {
            id: "find",
            state: stateOf(2),
            text: done > 2 ? t.find : t.finding,
          },
          {
            id: "lookup",
            state: stateOf(3),
            text: done > 3 ? t.looked : t.lookup,
          },
          {
            id: "draft",
            state: stateOf(4),
            text: done > 4 ? t.drafted : t.draft,
          },
        ]}
      />
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(0);
          setSince(Date.now());
        }}
      >
        {t.again}
      </Button>
    </div>
  );
}

export default function RunStepsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.list} note={t.listNote} of={ListOnly} />
      <Example title={t.scene} of={AtWork} />
    </Examples>
  );
}
