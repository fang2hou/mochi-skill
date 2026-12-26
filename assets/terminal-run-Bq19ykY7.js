import{$s as e,Bt as t,Mc as n,Rt as r,Ui as i,ai as a,g as o,gl as s,h as c,jc as l,si as u,ua as d,vl as f,yl as p,zt as m}from"./index-Cam3-4Um.js";import{n as h}from"./code-block-CrvcmIbz.js";import{t as g}from"./use-follow-end-BEABo8Zv.js";/* empty css                     */var _={name:`square-terminal`,size:24,node:[[`path`,{d:`m7 11 2-2-2-2`,key:`1lz0vl`}],[`path`,{d:`M11 13h4`,key:`1p7l4v`}],[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}]],aliases:[`terminal-square`]};_.node;var v=s(_),y=p(f(),1),b=l();function x({command:e,output:t=``,state:n=`done`,exitCode:r,maxRows:a=10}){let o=d({ja:{output:`出力`,none:`出力はありません`,exit:`終了コード`},zh:{output:`输出`,none:`没有输出`,exit:`退出代码`},"zh-Hant":{output:`輸出`,none:`沒有輸出`,exit:`結束代碼`},ko:{output:`출력`,none:`출력이 없습니다`,exit:`종료 코드`},en:{output:`Output`,none:`No output`,exit:`Exit code`}}),s=g(),c=t.replace(/\s+$/,``);return(0,b.jsxs)(`div`,{className:`ui-terminal ui-lined`,style:{"--terminal-max-rows":a},children:[(0,b.jsx)(h,{command:e,className:`ui-terminal__command`}),(0,b.jsx)(i,{horizontal:!0,viewportRef:s,className:`ui-terminal__scroll`,children:(0,b.jsx)(`pre`,{className:`ui-terminal__output`,"aria-label":o.output,translate:`no`,"data-running":n===`running`||void 0,children:c===``&&n!==`running`?(0,b.jsx)(`span`,{className:`ui-terminal__none ui-chrome`,children:o.none}):(0,b.jsx)(`samp`,{children:c})})}),r!==void 0&&r!==0&&(0,b.jsxs)(`p`,{className:`ui-terminal__exit ui-tabular`,children:[o.exit,` `,r]})]})}function S({command:e,output:i,state:a,exitCode:o,maxRows:s,text:c,since:l,tookMs:u,open:f,defaultOpen:p,onOpenChange:h,className:g,..._}){let y=d({ja:{running:`コマンドを実行しています`,done:`コマンドを実行しました`,failed:`コマンドが途中で失敗しました`},zh:{running:`正在运行命令`,done:`命令已运行完毕`,failed:`命令运行失败`},"zh-Hant":{running:`正在執行命令`,done:`命令已執行完畢`,failed:`命令執行失敗`},ko:{running:`명령을 실행하고 있습니다`,done:`명령을 실행했습니다`,failed:`명령이 실패했습니다`},en:{running:`Running a command`,done:`Ran a command`,failed:`The command failed`}}),S=c??y[a],[C,w]=t(a,{open:f,defaultOpen:p,onOpenChange:h}),T=m(a,S);return(0,b.jsxs)(`div`,{..._,className:n(`ui-terminal-run`,g),children:[(0,b.jsx)(r,{state:a,icon:v,text:S,since:l,tookMs:u,open:C,onOpenChange:w,detail:(0,b.jsx)(x,{command:e,output:i,state:a,exitCode:o,maxRows:s})}),T]})}var C={title:{ja:`コマンドの実行`,zh:`命令执行`,en:`Terminal run`},group:`agents`,order:10},w=a({ja:{scene:`出力が流れてくる様子`,sceneNote:`新しい行を追いかけます。上へ戻ると、そこで止まって読めます。`,failed:`失敗`,done:`完了`,doneNote:`成功すると1行に畳まれ、押すと出力を読めます。`,running:`実行中`,again:`もう一度見る`,quiet:`出力がないとき`,importing:`12月分の経費を会計システムに取り込んでいます`,imported:`12月分の経費を会計システムに取り込みました`,checked:`取り込んだ金額が領収書と合いませんでした`,cleaned:`使い終わった一時ファイルを片付けました`},zh:{scene:`输出逐行出现`,sceneNote:`默认跟着最新的一行；往上滚动就停在那里，方便细看。`,failed:`失败`,done:`已完成`,doneNote:`成功后收成一行，点开查看输出。`,running:`进行中`,again:`再看一遍`,quiet:`没有输出时`,importing:`正在把 12 月的报销导入财务系统`,imported:`已把 12 月的报销导入财务系统`,checked:`导入的金额和发票对不上`,cleaned:`清理了用完的临时文件`},en:{scene:`While the output comes in`,sceneNote:`It follows the newest line. Scroll up, and it stays where you are reading.`,failed:`Failed`,done:`Done`,doneNote:`After success it is one line; press it to read the output.`,running:`Running`,again:`Play again`,quiet:`Without output`,importing:`Importing the December expenses into the accounting system`,imported:`Imported the December expenses into the accounting system`,checked:`The imported amounts do not match the receipts`,cleaned:`Cleared away the temporary files`}}),T=`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished`;function E(){let e=u(w);return(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:T,state:`done`,text:e.imported,tookMs:5500,exitCode:0,style:{width:560}})}function D(){let e=u(w),[t]=(0,y.useState)(()=>Date.now()-3e3);return(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts`,state:`running`,text:e.importing,since:t,style:{width:560}})}function O(){let e=u(w);return(0,b.jsx)(S,{command:`ledger verify --period 2026-12`,output:`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ`,state:`failed`,text:e.checked,tookMs:1800,exitCode:1,style:{width:560}})}function k(){let e=u(w);return(0,b.jsx)(S,{defaultOpen:!0,command:`rm -r tmp/receipts-2026-12`,state:`done`,text:e.cleaned,tookMs:300,exitCode:0,style:{width:560}})}var A=[`Reading expenses-2026-12.csv`,`  214 rows, 9 columns`,`Matching receipts`,`  rows   1 to  30   ok`,`  rows  31 to  60   ok`,`  rows  61 to  90   ok`,`  rows  91 to 120   ok`,`  rows 121 to 150   ok`,`  rows 151 to 180   ok`,`  rows 181 to 214   ok`,`Writing entries`,`  214 entries, total 3,482,160`,`Finished`];function j(){let t=u(w),[n,r]=(0,y.useState)(0),[i,a]=(0,y.useState)(Date.now),o=n===A.length;return(0,y.useEffect)(()=>{if(o)return;let e=window.setTimeout(()=>r(n+1),300);return()=>window.clearTimeout(e)},[n,o]),(0,b.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,b.jsx)(e,{tone:`quiet`,size:`compact`,onClick:()=>{r(0),a(Date.now())},children:t.again}),(0,b.jsx)(S,{command:`ledger import expenses-2026-12.csv --match-receipts`,output:A.slice(0,n).join(`
`),state:o?`done`:`running`,text:o?t.imported:t.importing,since:i,tookMs:o?3900:void 0,exitCode:o?0:void 0,style:{justifySelf:`stretch`}},i)]})}function M(){let e=u(w);return(0,b.jsxs)(o,{children:[(0,b.jsx)(c,{id:`done`,code:{ja:`import { TerminalRun } from "./ui/terminal-run";

const output = \`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished\`;

export function Done() {
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text="12月分の経費を会計システムに取り込みました"
      tookMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { TerminalRun } from "./ui/terminal-run";

const output = \`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished\`;

export function Done() {
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text="已把 12 月的报销导入财务系统"
      tookMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,en:`import { TerminalRun } from "./ui/terminal-run";

const output = \`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished\`;

export function Done() {
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text="Imported the December expenses into the accounting system"
      tookMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.done,note:e.doneNote,of:E}),(0,b.jsx)(c,{id:`running`,code:{ja:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

export function Running() {
  const [since] = useState(() => Date.now() - 3000);
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={\`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts\`}
      state="running"
      text="12月分の経費を会計システムに取り込んでいます"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

export function Running() {
  const [since] = useState(() => Date.now() - 3000);
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={\`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts\`}
      state="running"
      text="正在把 12 月的报销导入财务系统"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,en:`import { useState } from "react";
import { TerminalRun } from "./ui/terminal-run";

export function Running() {
  const [since] = useState(() => Date.now() - 3000);
  return (
    <TerminalRun
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={\`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts\`}
      state="running"
      text="Importing the December expenses into the accounting system"
      since={since}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.running,of:D}),(0,b.jsx)(c,{id:`failed`,code:{ja:`import { TerminalRun } from "./ui/terminal-run";

export function Failed() {
  return (
    <TerminalRun
      command="ledger verify --period 2026-12"
      output={\`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`}
      state="failed"
      text="取り込んだ金額が領収書と合いませんでした"
      tookMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { TerminalRun } from "./ui/terminal-run";

export function Failed() {
  return (
    <TerminalRun
      command="ledger verify --period 2026-12"
      output={\`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`}
      state="failed"
      text="导入的金额和发票对不上"
      tookMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,en:`import { TerminalRun } from "./ui/terminal-run";

export function Failed() {
  return (
    <TerminalRun
      command="ledger verify --period 2026-12"
      output={\`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`}
      state="failed"
      text="The imported amounts do not match the receipts"
      tookMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.failed,of:O}),(0,b.jsx)(c,{id:`quiet`,code:{ja:`import { TerminalRun } from "./ui/terminal-run";

export function Quiet() {
  return (
    <TerminalRun
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="使い終わった一時ファイルを片付けました"
      tookMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,zh:`import { TerminalRun } from "./ui/terminal-run";

export function Quiet() {
  return (
    <TerminalRun
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="清理了用完的临时文件"
      tookMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,en:`import { TerminalRun } from "./ui/terminal-run";

export function Quiet() {
  return (
    <TerminalRun
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="Cleared away the temporary files"
      tookMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.quiet,of:k}),(0,b.jsx)(c,{id:`coming-in`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { TerminalRun } from "./ui/terminal-run";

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

export function ComingIn() {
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
        もう一度見る
      </Button>
      <TerminalRun
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "12月分の経費を会計システムに取り込みました"
            : "12月分の経費を会計システムに取り込んでいます"
        }
        since={since}
        tookMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { TerminalRun } from "./ui/terminal-run";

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

export function ComingIn() {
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
        再看一遍
      </Button>
      <TerminalRun
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "已把 12 月的报销导入财务系统"
            : "正在把 12 月的报销导入财务系统"
        }
        since={since}
        tookMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { TerminalRun } from "./ui/terminal-run";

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

export function ComingIn() {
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
        Play again
      </Button>
      <TerminalRun
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "Imported the December expenses into the accounting system"
            : "Importing the December expenses into the accounting system"
        }
        since={since}
        tookMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:j})]})}export{M as default,C as meta};