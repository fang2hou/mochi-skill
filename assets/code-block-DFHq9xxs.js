import{n as e,t}from"./code-block-BRV8QSh3.js";import{ci as n,mr as r,oi as i,uc as a}from"./index-D9v0Er-k.js";var o=a(),s={title:{ja:`コード`,zh:`代码块`,en:`Code block`},group:`agents`,order:17},c=i({ja:{file:`ファイル名つき`,fileNote:`長い行は折り返さず、横にスクロールします。`,painted:`色分け`,paintedNote:`色分けした結果を渡すと、トークンの色で表示します。`,long:`長いコード`,longNote:`決めた行数を超えると、中でスクロールします。`,command:`1行のコマンド`,commandNote:`どれだけ長くても改行しません。`,query:`未払いの請求書.sql`,comment:`-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に`},zh:{file:`带文件名`,fileNote:`长行不折行，可以横向滚动。`,painted:`语法着色`,paintedNote:`传入着色后的内容，就会用设计变量里的颜色显示。`,long:`较长的代码`,longNote:`超过设定的行数后，在里面滚动。`,command:`单行命令`,commandNote:`再长也不会折成两行。`,query:`逾期未付发票.sql`,comment:`-- 逾期超过 30 天的发票，按金额从大到小`},en:{file:`With a file name`,fileNote:`Long lines are not broken; they scroll sideways.`,painted:`Painted`,paintedNote:`Pass what your highlighter made of the code, and it takes the colours of the tokens.`,long:`Long code`,longNote:`Past the rows you allow it scrolls inside.`,command:`A command in one line`,commandNote:`However long it is, it never breaks into two lines.`,query:`overdue-invoices.sql`,comment:`-- Invoices more than 30 days overdue, the largest first`}}),l=`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;`,u=`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`,d=[`date,number,amount`,...Array.from({length:24},(e,t)=>`2026-12-${String(t+1).padStart(2,`0`)},INV-${4100+t*7},${(t*3700+18200)%96e3}`)].join(`
`),f=`psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv`;function p(){let i=n(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{title:i.file,props:[`CodeBlock`,`fileName`],note:i.fileNote,code:{ja:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

<CodeBlock
  fileName="未払いの請求書.sql"
  code={\`\${"-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に"}\\n\${query}\`}
/>`,zh:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

<CodeBlock
  fileName="逾期未付发票.sql"
  code={\`\${"-- 逾期超过 30 天的发票，按金额从大到小"}\\n\${query}\`}
/>`,en:`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

<CodeBlock
  fileName="overdue-invoices.sql"
  code={\`\${"-- Invoices more than 30 days overdue, the largest first"}\\n\${query}\`}
/>`},children:(0,o.jsx)(t,{className:`pv-code-block`,fileName:i.query,code:`${i.comment}\n${l}`})}),(0,o.jsx)(r,{title:i.painted,props:[`children`],note:i.paintedNote,code:{ja:`import { CodeBlock } from "./ui/code-block";

const config = \`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`;

<CodeBlock
  fileName="reminder.json"
  code={config}
>
  {"{\\n  "}
  <span data-kind="keyword">"schedule"</span>:{" "}
  <span data-kind="string">"0 9 * * 1"</span>
  {",\\n  "}
  <span data-kind="keyword">"remindAfterDays"</span>:{" "}
  <span data-kind="constant">30</span>
  {"\\n}"}
</CodeBlock>`,zh:`import { CodeBlock } from "./ui/code-block";

const config = \`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`;

<CodeBlock
  fileName="reminder.json"
  code={config}
>
  {"{\\n  "}
  <span data-kind="keyword">"schedule"</span>:{" "}
  <span data-kind="string">"0 9 * * 1"</span>
  {",\\n  "}
  <span data-kind="keyword">"remindAfterDays"</span>:{" "}
  <span data-kind="constant">30</span>
  {"\\n}"}
</CodeBlock>`,en:`import { CodeBlock } from "./ui/code-block";

const config = \`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`;

<CodeBlock
  fileName="reminder.json"
  code={config}
>
  {"{\\n  "}
  <span data-kind="keyword">"schedule"</span>:{" "}
  <span data-kind="string">"0 9 * * 1"</span>
  {",\\n  "}
  <span data-kind="keyword">"remindAfterDays"</span>:{" "}
  <span data-kind="constant">30</span>
  {"\\n}"}
</CodeBlock>`},children:(0,o.jsxs)(t,{className:`pv-code-block`,fileName:`reminder.json`,code:u,children:[`{
  `,(0,o.jsx)(`span`,{"data-kind":`keyword`,children:`"schedule"`}),`:`,` `,(0,o.jsx)(`span`,{"data-kind":`string`,children:`"0 9 * * 1"`}),`,
  `,(0,o.jsx)(`span`,{"data-kind":`keyword`,children:`"remindAfterDays"`}),`:`,` `,(0,o.jsx)(`span`,{"data-kind":`constant`,children:`30`}),`
}`]})}),(0,o.jsx)(r,{title:i.long,props:[`maxRows`],note:i.longNote,code:{ja:`import { CodeBlock } from "./ui/code-block";

const rows = Array.from(
  { length: 24 },
  (_, index) =>
    \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
);

const table = ["date,number,amount", ...rows].join("\\n");

<CodeBlock
  fileName="overdue-invoices-2026-12.csv"
  maxRows={8}
  code={table}
/>`,zh:`import { CodeBlock } from "./ui/code-block";

const rows = Array.from(
  { length: 24 },
  (_, index) =>
    \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
);

const table = ["date,number,amount", ...rows].join("\\n");

<CodeBlock
  fileName="overdue-invoices-2026-12.csv"
  maxRows={8}
  code={table}
/>`,en:`import { CodeBlock } from "./ui/code-block";

const rows = Array.from(
  { length: 24 },
  (_, index) =>
    \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
);

const table = ["date,number,amount", ...rows].join("\\n");

<CodeBlock
  fileName="overdue-invoices-2026-12.csv"
  maxRows={8}
  code={table}
/>`},children:(0,o.jsx)(t,{className:`pv-code-block`,fileName:`overdue-invoices-2026-12.csv`,maxRows:8,code:d})}),(0,o.jsxs)(r,{title:i.command,props:[`CodeCommand`],note:i.commandNote,code:{ja:`import { CodeCommand } from "./ui/code-block";

const exportCommand =
  "psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv";

<CodeCommand
  command="git switch -c overdue-report"
/>
<CodeCommand command={exportCommand} />`,zh:`import { CodeCommand } from "./ui/code-block";

const exportCommand =
  "psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv";

<CodeCommand
  command="git switch -c overdue-report"
/>
<CodeCommand command={exportCommand} />`,en:`import { CodeCommand } from "./ui/code-block";

const exportCommand =
  "psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv";

<CodeCommand
  command="git switch -c overdue-report"
/>
<CodeCommand command={exportCommand} />`},children:[(0,o.jsx)(e,{className:`pv-code-block`,command:`git switch -c overdue-report`}),(0,o.jsx)(e,{className:`pv-code-block`,command:f})]})]})}export{p as default,s as meta};