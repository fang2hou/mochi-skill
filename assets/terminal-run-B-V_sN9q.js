import{At as e,Gc as t,Kc as n,Ki as r,Mi as i,Ot as a,Uc as o,ci as s,dc as c,kt as l,mr as u,oi as d,pr as f,uc as p}from"./index-DxttYhgb.js";import{n as m}from"./code-block-CSQzvbAP.js";import{t as h}from"./use-follow-end-CR2Mvz6y.js";import{n as g,t as _}from"./replay-DVH1x9tt.js";var v={name:`square-terminal`,size:24,node:[[`path`,{d:`m7 11 2-2-2-2`,key:`1lz0vl`}],[`path`,{d:`M11 13h4`,key:`1p7l4v`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}]],aliases:[`terminal-square`]};v.node;var y=o(v),b=n(t(),1),x=p();function S({command:e,output:t=``,state:n=`done`,exitCode:a,maxRows:o=10}){let s=r({ja:{output:`出力`,none:`出力はありません`,exit:`終了コード`},zh:{output:`输出`,none:`没有输出`,exit:`退出代码`},"zh-Hant":{output:`輸出`,none:`沒有輸出`,exit:`結束代碼`},ko:{output:`출력`,none:`출력이 없습니다`,exit:`종료 코드`},en:{output:`Output`,none:`No output`,exit:`Exit code`}}),c=h(),l=t.replace(/\s+$/,``);return(0,x.jsxs)(`div`,{className:`ui-terminal ui-lined`,style:{"--terminal-max-rows":o},children:[(0,x.jsx)(m,{command:e,className:`ui-terminal__command`}),(0,x.jsx)(i,{horizontal:!0,viewportRef:c,className:`ui-terminal__scroll`,children:(0,x.jsx)(`pre`,{className:`ui-terminal__output`,"aria-label":s.output,translate:`no`,"data-running":n===`running`||void 0,children:l===``&&n!==`running`?(0,x.jsx)(`span`,{className:`ui-terminal__none`,children:s.none}):(0,x.jsx)(`samp`,{children:l})})}),a!==void 0&&a!==0&&(0,x.jsxs)(`p`,{className:`ui-terminal__exit ui-tabular`,children:[s.exit,` `,a]})]})}function C({command:t,output:n,state:i,exitCode:o,maxRows:s,text:u,since:d,tookMs:f,open:p,defaultOpen:m,onOpenChange:h,className:g,..._}){let v=r({ja:{running:`コマンドを実行しています`,done:`コマンドを実行しました`,failed:`コマンドが途中で失敗しました`},zh:{running:`正在运行命令`,done:`命令已运行完毕`,failed:`命令运行失败`},"zh-Hant":{running:`正在執行命令`,done:`命令已執行完畢`,failed:`命令執行失敗`},ko:{running:`명령을 실행하고 있습니다`,done:`명령을 실행했습니다`,failed:`명령이 실패했습니다`},en:{running:`Running a command`,done:`Ran a command`,failed:`The command failed`}}),b=u??v[i],[C,w]=e(i,{open:p,defaultOpen:m,onOpenChange:h}),T=l(i,b);return(0,x.jsxs)(`div`,{..._,className:c(`ui-terminal-run`,g),children:[(0,x.jsx)(a,{state:i,icon:y,text:b,since:d,tookMs:f,open:C,onOpenChange:w,detail:(0,x.jsx)(S,{command:t,output:n,state:i,exitCode:o,maxRows:s})}),T]})}var w={title:{ja:`コマンドの実行`,zh:`命令执行`,en:`Terminal run`},group:`agents`,order:10},T=d({ja:{scene:`出力が流れてくる様子`,sceneNote:`新しい行を追いかけます。上へ戻ると、そこで止まって読めます。`,states:`状態`,failed:`失敗`,done:`完了`,quiet:`出力がないとき`,importing:`12月分の経費を会計システムに取り込んでいます`,imported:`12月分の経費を会計システムに取り込みました`,checked:`取り込んだ金額が領収書と合いませんでした`,cleaned:`使い終わった一時ファイルを片付けました`},zh:{scene:`输出逐行出现`,sceneNote:`默认跟着最新的一行；往上滚动就停在那里，方便细看。`,states:`状态`,failed:`失败`,done:`已完成`,quiet:`没有输出时`,importing:`正在把 12 月的报销导入财务系统`,imported:`已把 12 月的报销导入财务系统`,checked:`导入的金额和发票对不上`,cleaned:`清理了用完的临时文件`},en:{scene:`While the output comes in`,sceneNote:`It follows the newest line. Scroll up, and it stays where you are reading.`,states:`States`,failed:`Failed`,done:`Done`,quiet:`Without output`,importing:`Importing the December expenses into the accounting system`,imported:`Imported the December expenses into the accounting system`,checked:`The imported amounts do not match the receipts`,cleaned:`Cleared away the temporary files`}}),E=`ledger import expenses-2026-12.csv --match-receipts`,D=[`Reading expenses-2026-12.csv`,`  214 rows, 9 columns`,`Matching receipts`,...Array.from({length:14},(e,t)=>{let n=t*15+1,r=Math.min(n+14,214);return`  rows ${String(n).padStart(3)} to ${String(r).padStart(3)}   ok`}),`Writing entries`,`  214 entries, total 3,482,160`,`Finished`],O=`ledger verify --period 2026-12`,k=`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`;function A(){let e=s(T),t=g(D.length+1,260),[n]=(0,b.useState)(()=>Date.now()),r=t>D.length;return(0,x.jsx)(C,{command:E,output:D.slice(0,t).join(`
`),state:r?`done`:`running`,text:r?e.imported:e.importing,since:n,tookMs:r?5500:void 0,exitCode:r?0:void 0})}function j(){let e=s(T);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(u,{title:e.scene,props:[`output`,`maxRows`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

function Import() {
  const stage = useStage(importLines.length + 1, 260);
  const [since] = useState(() => Date.now());
  const done = stage > importLines.length;
  return (
    <TerminalRun
      command={importCommand}
      output={importLines.slice(0, stage).join("\\n")}
      state={done ? "done" : "running"}
      text={done ? "12月分の経費を会計システムに取り込みました" : "12月分の経費を会計システムに取り込んでいます"}
      since={since}
      tookMs={done ? 5500 : undefined}
      exitCode={done ? 0 : undefined}
    />
  );
}

<Replay>
  <Import />
</Replay>`,zh:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

function Import() {
  const stage = useStage(importLines.length + 1, 260);
  const [since] = useState(() => Date.now());
  const done = stage > importLines.length;
  return (
    <TerminalRun
      command={importCommand}
      output={importLines.slice(0, stage).join("\\n")}
      state={done ? "done" : "running"}
      text={done ? "已把 12 月的报销导入财务系统" : "正在把 12 月的报销导入财务系统"}
      since={since}
      tookMs={done ? 5500 : undefined}
      exitCode={done ? 0 : undefined}
    />
  );
}

<Replay>
  <Import />
</Replay>`,en:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

function Import() {
  const stage = useStage(importLines.length + 1, 260);
  const [since] = useState(() => Date.now());
  const done = stage > importLines.length;
  return (
    <TerminalRun
      command={importCommand}
      output={importLines.slice(0, stage).join("\\n")}
      state={done ? "done" : "running"}
      text={done ? "Imported the December expenses into the accounting system" : "Importing the December expenses into the accounting system"}
      since={since}
      tookMs={done ? 5500 : undefined}
      exitCode={done ? 0 : undefined}
    />
  );
}

<Replay>
  <Import />
</Replay>`},children:(0,x.jsx)(_,{children:(0,x.jsx)(A,{})})}),(0,x.jsxs)(u,{title:e.states,props:[`state`,`exitCode`],code:{ja:`import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

const checkCommand = "ledger verify --period 2026-12";

const checkOutput = \`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`;

<TerminalRun
  command={checkCommand}
  output={checkOutput}
  state="failed"
  text="取り込んだ金額が領収書と合いませんでした"
  tookMs={1800}
  exitCode={1}
/>

<TerminalRun
  command={importCommand}
  output={importLines.join("\\n")}
  state="done"
  text="12月分の経費を会計システムに取り込みました"
  tookMs={5500}
  exitCode={0}
/>

<TerminalRun
  defaultOpen
  command="rm -r tmp/receipts-2026-12"
  state="done"
  text="使い終わった一時ファイルを片付けました"
  tookMs={300}
  exitCode={0}
/>`,zh:`import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

const checkCommand = "ledger verify --period 2026-12";

const checkOutput = \`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`;

<TerminalRun
  command={checkCommand}
  output={checkOutput}
  state="failed"
  text="导入的金额和发票对不上"
  tookMs={1800}
  exitCode={1}
/>

<TerminalRun
  command={importCommand}
  output={importLines.join("\\n")}
  state="done"
  text="已把 12 月的报销导入财务系统"
  tookMs={5500}
  exitCode={0}
/>

<TerminalRun
  defaultOpen
  command="rm -r tmp/receipts-2026-12"
  state="done"
  text="清理了用完的临时文件"
  tookMs={300}
  exitCode={0}
/>`,en:`import { TerminalRun } from "./ui/terminal-run";

const importCommand = "ledger import expenses-2026-12.csv --match-receipts";

const importLines = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  ...Array.from({ length: 14 }, (_, index) => {
    const from = index * 15 + 1;
    const to = Math.min(from + 14, 214);
    return \`  rows \${String(from).padStart(3)} to \${String(to).padStart(3)}   ok\`;
  }),
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

const checkCommand = "ledger verify --period 2026-12";

const checkOutput = \`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`;

<TerminalRun
  command={checkCommand}
  output={checkOutput}
  state="failed"
  text="The imported amounts do not match the receipts"
  tookMs={1800}
  exitCode={1}
/>

<TerminalRun
  command={importCommand}
  output={importLines.join("\\n")}
  state="done"
  text="Imported the December expenses into the accounting system"
  tookMs={5500}
  exitCode={0}
/>

<TerminalRun
  defaultOpen
  command="rm -r tmp/receipts-2026-12"
  state="done"
  text="Cleared away the temporary files"
  tookMs={300}
  exitCode={0}
/>`},children:[(0,x.jsx)(f,{label:e.failed,children:(0,x.jsx)(C,{command:O,output:k,state:`failed`,text:e.checked,tookMs:1800,exitCode:1})}),(0,x.jsx)(f,{label:e.done,children:(0,x.jsx)(C,{command:E,output:D.join(`
`),state:`done`,text:e.imported,tookMs:5500,exitCode:0})}),(0,x.jsx)(f,{label:e.quiet,children:(0,x.jsx)(C,{defaultOpen:!0,command:`rm -r tmp/receipts-2026-12`,state:`done`,text:e.cleaned,tookMs:300,exitCode:0})})]})]})}export{j as default,w as meta};