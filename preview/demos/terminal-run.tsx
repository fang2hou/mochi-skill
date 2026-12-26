import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { TerminalRun } from "../../registry/ui/terminal-run";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コマンドの実行", zh: "命令执行", en: "Terminal run" },
  group: "agents",
  order: 10,
};

const texts = defineTexts({
  ja: {
    scene: "出力が流れてくる様子",
    sceneNote: "新しい行を追いかけます。上へ戻ると、そこで止まって読めます。",
    failed: "失敗",
    done: "完了",
    doneNote: "成功すると1行に畳まれ、押すと出力を読めます。",
    running: "実行中",
    again: "もう一度見る",
    quiet: "出力がないとき",
    importing: "12月分の経費を会計システムに取り込んでいます",
    imported: "12月分の経費を会計システムに取り込みました",
    checked: "取り込んだ金額が領収書と合いませんでした",
    cleaned: "使い終わった一時ファイルを片付けました",
  },
  zh: {
    scene: "输出逐行出现",
    sceneNote: "默认跟着最新的一行；往上滚动就停在那里，方便细看。",
    failed: "失败",
    done: "已完成",
    doneNote: "成功后收成一行，点开查看输出。",
    running: "进行中",
    again: "再看一遍",
    quiet: "没有输出时",
    importing: "正在把 12 月的报销导入财务系统",
    imported: "已把 12 月的报销导入财务系统",
    checked: "导入的金额和发票对不上",
    cleaned: "清理了用完的临时文件",
  },
  en: {
    scene: "While the output comes in",
    sceneNote:
      "It follows the newest line. Scroll up, and it stays where you are reading.",
    failed: "Failed",
    done: "Done",
    doneNote: "After success it is one line; press it to read the output.",
    running: "Running",
    again: "Play again",
    quiet: "Without output",
    importing: "Importing the December expenses into the accounting system",
    imported: "Imported the December expenses into the accounting system",
    checked: "The imported amounts do not match the receipts",
    cleaned: "Cleared away the temporary files",
  },
});

const output = `Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished`;

function Done() {
  const t = useTexts(texts);
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text={t.imported}
      tookMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 3000);
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts`}
      state="running"
      text={t.importing}
      since={since}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <TerminalRun
      command="ledger verify --period 2026-12"
      output={`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`}
      state="failed"
      text={t.checked}
      tookMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}

function Quiet() {
  const t = useTexts(texts);
  return (
    <TerminalRun
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text={t.cleaned}
      tookMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}

const rows = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  "  rows   1 to  30   ok",
  "  rows  31 to  60   ok",
  "  rows  61 to  90   ok",
  "  rows  91 to 120   ok",
  "  rows 121 to 150   ok",
  "  rows 151 to 180   ok",
  "  rows 181 to 214   ok",
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

function ComingIn() {
  const t = useTexts(texts);
  const [shown, setShown] = useState(0);
  const [since, setSince] = useState(Date.now);
  const done = shown === rows.length;
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setShown(shown + 1), 300);
    return () => window.clearTimeout(timer);
  }, [shown, done]);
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
          setShown(0);
          setSince(Date.now());
        }}
      >
        {t.again}
      </Button>
      <TerminalRun
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\n")}
        state={done ? "done" : "running"}
        text={done ? t.imported : t.importing}
        since={since}
        tookMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}

export default function TerminalRunDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.done} note={t.doneNote} of={Done} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.quiet} of={Quiet} />
      <Example title={t.scene} note={t.sceneNote} of={ComingIn} />
    </Examples>
  );
}
