import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { CodeCommand } from "../../registry/ui/code-block";
import { type RunStep, RunSteps } from "../../registry/ui/run-steps";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "作業の手順", zh: "执行步骤", en: "Run steps" },
  group: "agents",
  order: 5,
};

interface Sentences {
  readonly planned: string;
  readonly doing: string;
  readonly did: string;
}

interface RunTexts {
  readonly states: string;
  readonly statesNote: string;
  readonly scene: string;
  readonly sceneNote: string;
  readonly again: string;
  readonly steps: readonly Sentences[];
  readonly failed: string;
  readonly found: string;
  readonly noAccess: string;
}

const texts = defineTexts<RunTexts>({
  ja: {
    states: "状態",
    statesNote: "手順を押すと、その中身を確かめられます。",
    scene: "始まりから終わりまで",
    sceneNote:
      "作業中は手順が開いたまま進み、すべて終わると1行にまとまります。押せばいつでも開けます。",
    again: "もう一度実行",
    steps: [
      {
        planned: "11月分の請求書を会計システムから取り出します",
        doing: "11月分の請求書を会計システムから取り出しています",
        did: "11月分の請求書を会計システムから取り出しました",
      },
      {
        planned: "入金の記録と1件ずつ照らし合わせます",
        doing: "入金の記録と1件ずつ照らし合わせています",
        did: "入金の記録と1件ずつ照らし合わせました",
      },
      {
        planned: "支払期日を過ぎた請求書を探します",
        doing: "支払期日を過ぎた請求書を探しています",
        did: "支払期日を過ぎた請求書を3件見つけました",
      },
      {
        planned: "取引先ごとの担当者を顧客台帳で調べます",
        doing: "取引先ごとの担当者を顧客台帳で調べています",
        did: "取引先ごとの担当者を顧客台帳で調べました",
      },
      {
        planned: "お支払いをお願いするメールの下書きを書きます",
        doing: "お支払いをお願いするメールの下書きを書いています",
        did: "お支払いをお願いするメールの下書きを書きました",
      },
    ],
    failed: "取引先ごとの担当者を調べられませんでした",
    found:
      "請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。",
    noAccess:
      "顧客台帳を見る権限がありません。管理者に閲覧の許可を頼むと、ここから続けられます。",
  },
  zh: {
    states: "状态",
    statesNote: "点击某一步，可以查看它的详细内容。",
    scene: "从开始到完成",
    sceneNote: "执行时步骤保持展开，全部完成后收成一行，随时可以再点开。",
    again: "重新执行",
    steps: [
      {
        planned: "从财务系统导出 11 月的发票",
        doing: "正在从财务系统导出 11 月的发票",
        did: "从财务系统导出了 11 月的发票",
      },
      {
        planned: "逐笔核对到账记录",
        doing: "正在逐笔核对到账记录",
        did: "逐笔核对了到账记录",
      },
      {
        planned: "找出逾期的发票",
        doing: "正在找出逾期的发票",
        did: "发现有 3 张发票已经逾期",
      },
      {
        planned: "在客户档案里查找各家的联系人",
        doing: "正在客户档案里查找各家的联系人",
        did: "在客户档案里查到了各家的联系人",
      },
      {
        planned: "起草提醒付款的邮件",
        doing: "正在起草提醒付款的邮件",
        did: "写好了提醒付款的邮件草稿",
      },
    ],
    failed: "没能查到各家的联系人",
    found:
      "一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。",
    noAccess: "没有查看客户档案的权限。请管理员开通以后，可以从这一步继续。",
  },
  en: {
    states: "States",
    statesNote: "Press a step to see what is behind it.",
    scene: "From start to finish",
    sceneNote:
      "The steps stay open while it works and close to one line when all are done. Press the line to open them again.",
    again: "Run again",
    steps: [
      {
        planned: "Take the November invoices out of the accounting system",
        doing: "Taking the November invoices out of the accounting system",
        did: "Took the November invoices out of the accounting system",
      },
      {
        planned: "Compare each one with the payments we received",
        doing: "Comparing each one with the payments we received",
        did: "Compared each one with the payments we received",
      },
      {
        planned: "Look for invoices past their due date",
        doing: "Looking for invoices past their due date",
        did: "Found three invoices past their due date",
      },
      {
        planned: "Look up the contact for each customer",
        doing: "Looking up the contact for each customer",
        did: "Looked up the contact for each customer",
      },
      {
        planned: "Draft an email asking for payment",
        doing: "Drafting an email asking for payment",
        did: "Drafted an email asking for payment",
      },
    ],
    failed: "Could not look up the contact for each customer",
    found:
      "There are 128 invoices in all, and 125 of them have been paid. The other three are more than 30 days overdue.",
    noAccess:
      "It is not allowed to see the customer records. Once an administrator grants access, it can go on from here.",
  },
});

const took = [6200, 14_300, 4100, 7600, 5800];
const total = took.reduce((sum, ms) => sum + ms, 0);
const command = "ledger export invoices --from 2026-11-01 --to 2026-11-30";

function useSteps(current: number, failedAt?: number): readonly RunStep[] {
  const t = useTexts(texts);
  const details = [
    <CodeCommand key="command" command={command} />,
    undefined,
    t.found,
  ];
  return t.steps.map(({ planned, doing, did }, index): RunStep => {
    const id = String(index);
    if (index === failedAt)
      return { id, state: "failed", text: t.failed, detail: t.noAccess };
    if (index < current)
      return {
        id,
        state: "done",
        text: did,
        tookMs: took[index],
        detail: details[index],
      };
    return index === current && failedAt === undefined
      ? { id, state: "running", text: doing }
      : { id, state: "waiting", text: planned };
  });
}

function Run() {
  const steps = useSteps(useRunning());
  const [since] = useState(() => Date.now());
  return (
    <RunSteps
      steps={steps}
      since={since}
      tookMs={steps.at(-1)?.state === "done" ? total : undefined}
    />
  );
}

function useRunning(): number {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setCurrent((step) => Math.min(step + 1, took.length)),
      1700,
    );
    return () => window.clearInterval(timer);
  }, []);
  return current;
}

export default function RunStepsDemo() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["steps", "since", "tookMs"]}
        note={t.sceneNote}
      >
        <Run key={round} />
        <DemoRow>
          <Button
            tone="quiet"
            size="compact"
            onClick={() => setRound(round + 1)}
          >
            {t.again}
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.states}
        props={["state", "detail"]}
        note={t.statesNote}
      >
        <DemoRow name="running">
          <RunSteps steps={useSteps(2)} since={since} />
        </DemoRow>
        <DemoRow name="failed">
          <RunSteps steps={useSteps(3, 3)} tookMs={24_600} />
        </DemoRow>
        <DemoRow name="done">
          <RunSteps steps={useSteps(5)} tookMs={total} />
        </DemoRow>
      </DemoSection>
    </>
  );
}
