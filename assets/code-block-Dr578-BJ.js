import{n as e,t}from"./code-block-WFtSnDvE.js";import{ci as n,dr as r,fr as i,pc as a,ui as o}from"./index-BarDOCiV.js";var s=a(),c={title:{ja:`コード`,zh:`代码块`,en:`Code block`},group:`agents`,order:17},l=n({ja:{basic:`基本`,longCommand:`長いコマンド`,file:`ファイル名つき`,fileNote:`長い行は折り返さず、横にスクロールします。`,painted:`色分け`,paintedNote:`色分けした結果を渡すと、トークンの色で表示します。`,long:`長いコード`,longNote:`決めた行数を超えると、中でスクロールします。`,command:`1行のコマンド`,commandNote:`どれだけ長くても改行しません。`,query:`未払いの請求書.sql`,comment:`-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に`},zh:{basic:`基本用法`,longCommand:`较长的命令`,file:`带文件名`,fileNote:`长行不折行，可以横向滚动。`,painted:`语法着色`,paintedNote:`传入着色后的内容，就会用设计变量里的颜色显示。`,long:`较长的代码`,longNote:`超过设定的行数后，在里面滚动。`,command:`单行命令`,commandNote:`再长也不会折成两行。`,query:`逾期未付发票.sql`,comment:`-- 逾期超过 30 天的发票，按金额从大到小`},en:{basic:`Basic`,longCommand:`A long command`,file:`With a file name`,fileNote:`Long lines are not broken; they scroll sideways.`,painted:`Painted`,paintedNote:`Pass what your highlighter made of the code, and it takes the colours of the tokens.`,long:`Long code`,longNote:`Past the rows you allow it scrolls inside.`,command:`A command in one line`,commandNote:`However long it is, it never breaks into two lines.`,query:`overdue-invoices.sql`,comment:`-- Invoices more than 30 days overdue, the largest first`}});function u(){return(0,s.jsx)(t,{style:{width:640},code:`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`})}var d=`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;`;function f(){let e=o(l);return(0,s.jsx)(t,{style:{width:640},fileName:e.query,code:`${e.comment}\n${d}`})}function p(){return(0,s.jsxs)(t,{style:{width:640},fileName:`reminder.json`,code:`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`,children:[`{
  `,(0,s.jsx)(`span`,{"data-kind":`keyword`,children:`"schedule"`}),`:`,` `,(0,s.jsx)(`span`,{"data-kind":`string`,children:`"0 9 * * 1"`}),`,
  `,(0,s.jsx)(`span`,{"data-kind":`keyword`,children:`"remindAfterDays"`}),`:`,` `,(0,s.jsx)(`span`,{"data-kind":`constant`,children:`30`}),`
}`]})}var m=[`date,number,amount`,...Array.from({length:24},(e,t)=>`2026-12-${String(t+1).padStart(2,`0`)},INV-${4100+t*7},${(t*3700+18200)%96e3}`)].join(`
`);function h(){return(0,s.jsx)(t,{style:{width:640},fileName:`overdue-invoices-2026-12.csv`,maxRows:8,code:m})}function g(){return(0,s.jsx)(e,{style:{width:640},command:`git switch -c overdue-report`})}function _(){return(0,s.jsx)(e,{style:{width:640},command:`psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv`})}function v(){let e=o(l);return(0,s.jsxs)(i,{children:[(0,s.jsx)(r,{id:`basic`,code:{ja:`import { CodeBlock } from "./ui/code-block";

export function Basic() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    />
  );
}`,zh:`import { CodeBlock } from "./ui/code-block";

export function Basic() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    />
  );
}`,en:`import { CodeBlock } from "./ui/code-block";

export function Basic() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:u}),(0,s.jsx)(r,{id:`with-file-name`,code:{ja:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

export function WithFileName() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="未払いの請求書.sql"
      code={\`\${"-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に"}\\n\${query}\`}
    />
  );
}`,zh:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

export function WithFileName() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="逾期未付发票.sql"
      code={\`\${"-- 逾期超过 30 天的发票，按金额从大到小"}\\n\${query}\`}
    />
  );
}`,en:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

export function WithFileName() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices.sql"
      code={\`\${"-- Invoices more than 30 days overdue, the largest first"}\\n\${query}\`}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.file,note:e.fileNote,of:f}),(0,s.jsx)(r,{id:`painted`,code:{ja:`import { CodeBlock } from "./ui/code-block";

export function Painted() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="reminder.json"
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    >
      {"{\\n  "}
      <span data-kind="keyword">"schedule"</span>:{" "}
      <span data-kind="string">"0 9 * * 1"</span>
      {",\\n  "}
      <span data-kind="keyword">"remindAfterDays"</span>:{" "}
      <span data-kind="constant">30</span>
      {"\\n}"}
    </CodeBlock>
  );
}`,zh:`import { CodeBlock } from "./ui/code-block";

export function Painted() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="reminder.json"
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    >
      {"{\\n  "}
      <span data-kind="keyword">"schedule"</span>:{" "}
      <span data-kind="string">"0 9 * * 1"</span>
      {",\\n  "}
      <span data-kind="keyword">"remindAfterDays"</span>:{" "}
      <span data-kind="constant">30</span>
      {"\\n}"}
    </CodeBlock>
  );
}`,en:`import { CodeBlock } from "./ui/code-block";

export function Painted() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="reminder.json"
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    >
      {"{\\n  "}
      <span data-kind="keyword">"schedule"</span>:{" "}
      <span data-kind="string">"0 9 * * 1"</span>
      {",\\n  "}
      <span data-kind="keyword">"remindAfterDays"</span>:{" "}
      <span data-kind="constant">30</span>
      {"\\n}"}
    </CodeBlock>
  );
}`},needs:{parts:[],packages:[]},title:e.painted,note:e.paintedNote,of:p}),(0,s.jsx)(r,{id:`long-code`,code:{ja:`import { CodeBlock } from "./ui/code-block";

const table = [
  "date,number,amount",
  ...Array.from(
    { length: 24 },
    (_, index) =>
      \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
  ),
].join("\\n");

export function LongCode() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices-2026-12.csv"
      maxRows={8}
      code={table}
    />
  );
}`,zh:`import { CodeBlock } from "./ui/code-block";

const table = [
  "date,number,amount",
  ...Array.from(
    { length: 24 },
    (_, index) =>
      \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
  ),
].join("\\n");

export function LongCode() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices-2026-12.csv"
      maxRows={8}
      code={table}
    />
  );
}`,en:`import { CodeBlock } from "./ui/code-block";

const table = [
  "date,number,amount",
  ...Array.from(
    { length: 24 },
    (_, index) =>
      \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
  ),
].join("\\n");

export function LongCode() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices-2026-12.csv"
      maxRows={8}
      code={table}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.long,note:e.longNote,of:h}),(0,s.jsx)(r,{id:`command`,code:{ja:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`},needs:{parts:[],packages:[]},title:e.command,of:g}),(0,s.jsx)(r,{id:`long-command`,code:{ja:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`},needs:{parts:[],packages:[]},title:e.longCommand,note:e.commandNote,of:_})]})}export{v as default,c as meta};