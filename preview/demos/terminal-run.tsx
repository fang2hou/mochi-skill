import { useState } from "react";
import { TerminalRun } from "../../registry/ui/terminal-run";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { Replay, useStage } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "コマンドの実行", zh: "命令执行", en: "Terminal run" },
  group: "agents",
  order: 10,
};

const texts = defineTexts({
  ja: {
    scene: "出力が流れてくる様子",
    sceneNote: "新しい行を追いかけます。上へ戻ると、そこで止まって読めます。",
    states: "状態",
    failed: "失敗",
    done: "完了",
    quiet: "出力がないとき",
    importing: "12月分の経費を会計システムに取り込んでいます",
    imported: "12月分の経費を会計システムに取り込みました",
    checked: "取り込んだ金額が領収書と合いませんでした",
    cleaned: "使い終わった一時ファイルを片付けました",
  },
  zh: {
    scene: "输出逐行出现",
    sceneNote: "默认跟着最新的一行；往上滚动就停在那里，方便细看。",
    states: "状态",
    failed: "失败",
    done: "已完成",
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
    states: "States",
    failed: "Failed",
    done: "Done",
    quiet: "Without output",
    importing: "Importing the December expenses into the accounting system",
    imported: "Imported the December expenses into the accounting system",
    checked: "The imported amounts do not match the receipts",
    cleaned: "Cleared away the temporary files",
  },
});

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";
const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return `  rows ${String(from).padStart(3)} to ${String(to).padStart(3)}   ok`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];
const checkCommand = "ledger verify --period 2026-12";
const checkOutput = `Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`;

function Import() {
  const t = useTexts(texts);
  const stage = useStage(importLines.length + 1, 260);
  const [since] = useState(() => Date.now());
  const done = stage > importLines.length;
  return (
    <TerminalRun
      command={importCommand}
      output={importLines.slice(0, stage).join("\n")}
      state={done ? "done" : "running"}
      text={done ? t.imported : t.importing}
      since={since}
      tookMs={done ? 5500 : undefined}
      exitCode={done ? 0 : undefined}
    />
  );
}

export default function TerminalRunDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["output", "maxRows"]}
        note={t.sceneNote}
      >
        <Replay>
          <Import />
        </Replay>
      </DemoSection>
      <DemoSection title={t.states} props={["state", "exitCode"]}>
        <DemoRow label={t.failed}>
          <TerminalRun
            command={checkCommand}
            output={checkOutput}
            state="failed"
            text={t.checked}
            tookMs={1800}
            exitCode={1}
          />
        </DemoRow>
        <DemoRow label={t.done}>
          <TerminalRun
            command={importCommand}
            output={importLines.join("\n")}
            state="done"
            text={t.imported}
            tookMs={5500}
            exitCode={0}
          />
        </DemoRow>
        <DemoRow label={t.quiet}>
          <TerminalRun
            defaultOpen
            command="rm -r tmp/receipts-2026-12"
            state="done"
            text={t.cleaned}
            tookMs={300}
            exitCode={0}
          />
        </DemoRow>
      </DemoSection>
    </>
  );
}
