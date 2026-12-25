import { CodeBlock, CodeCommand } from "../../registry/ui/code-block";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./code-block.css";

export const meta: DemoMeta = {
  title: { ja: "コード", zh: "代码块", en: "Code block" },
  group: "agents",
  order: 17,
};

const texts = defineTexts({
  ja: {
    file: "ファイル名つき",
    fileNote: "長い行は折り返さず、横にスクロールします。",
    painted: "色分け",
    paintedNote: "色分けした結果を渡すと、トークンの色で表示します。",
    long: "長いコード",
    longNote: "決めた行数を超えると、中でスクロールします。",
    command: "1行のコマンド",
    commandNote: "どれだけ長くても改行しません。",
    query: "未払いの請求書.sql",
    comment: "-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に",
  },
  zh: {
    file: "带文件名",
    fileNote: "长行不折行，可以横向滚动。",
    painted: "语法着色",
    paintedNote: "传入着色后的内容，就会用设计变量里的颜色显示。",
    long: "较长的代码",
    longNote: "超过设定的行数后，在里面滚动。",
    command: "单行命令",
    commandNote: "再长也不会折成两行。",
    query: "逾期未付发票.sql",
    comment: "-- 逾期超过 30 天的发票，按金额从大到小",
  },
  en: {
    file: "With a file name",
    fileNote: "Long lines are not broken; they scroll sideways.",
    painted: "Painted",
    paintedNote:
      "Pass what your highlighter made of the code, and it takes the colours of the tokens.",
    long: "Long code",
    longNote: "Past the rows you allow it scrolls inside.",
    command: "A command in one line",
    commandNote: "However long it is, it never breaks into two lines.",
    query: "overdue-invoices.sql",
    comment: "-- Invoices more than 30 days overdue, the largest first",
  },
});

const query = `SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;`;

const config = `{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`;

const rows = Array.from(
  { length: 24 },
  (_, index) =>
    `2026-12-${String(index + 1).padStart(2, "0")},INV-${4100 + index * 7},${(index * 3700 + 18200) % 96000}`,
);
const table = ["date,number,amount", ...rows].join("\n");

const exportCommand =
  "psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv";

export default function CodeBlockDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection
        title={t.file}
        props={["CodeBlock", "fileName"]}
        note={t.fileNote}
      >
        <CodeBlock
          className="pv-code-block"
          fileName={t.query}
          code={`${t.comment}\n${query}`}
        />
      </DemoSection>
      <DemoSection title={t.painted} props={["children"]} note={t.paintedNote}>
        <CodeBlock
          className="pv-code-block"
          fileName="reminder.json"
          code={config}
        >
          {"{\n  "}
          <span data-kind="keyword">"schedule"</span>:{" "}
          <span data-kind="string">"0 9 * * 1"</span>
          {",\n  "}
          <span data-kind="keyword">"remindAfterDays"</span>:{" "}
          <span data-kind="constant">30</span>
          {"\n}"}
        </CodeBlock>
      </DemoSection>
      <DemoSection title={t.long} props={["maxRows"]} note={t.longNote}>
        <CodeBlock
          className="pv-code-block"
          fileName="overdue-invoices-2026-12.csv"
          maxRows={8}
          code={table}
        />
      </DemoSection>
      <DemoSection
        title={t.command}
        props={["CodeCommand"]}
        note={t.commandNote}
      >
        <CodeCommand
          className="pv-code-block"
          command="git switch -c overdue-report"
        />
        <CodeCommand className="pv-code-block" command={exportCommand} />
      </DemoSection>
    </>
  );
}
