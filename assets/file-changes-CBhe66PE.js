import{$n as e,Is as t,Ji as n,Qc as r,Wc as i,Yc as a,Zc as o,Zi as s,_r as c,ci as l,dr as u,fc as d,fr as f,gr as p,pc as m,qi as h,rr as g,ui as _,vr as v,xs as y}from"./index-C4WDyg1P.js";var b={name:`file-pen`,size:24,node:[[`path`,{d:`M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34`,key:`o6klzx`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z`,key:`zhnas1`}]],aliases:[`file-edit`]};b.node;var x=a(b),S={name:`file-plus`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M9 15h6`,key:`cctwl0`}],[`path`,{d:`M12 18v-6`,key:`17g6i2`}]]};S.node;var C=a(S),w={name:`file-x`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m14.5 12.5-5 5`,key:`b62r18`}],[`path`,{d:`m9.5 12.5 5 5`,key:`1rk7el`}]]};w.node;var T=a(w),E=r(o(),1),D=()=>({folders:new Map,files:[]});function O(e,t){return[...[...e.folders].map(([e,n])=>{let r=t===``?e:`${t}/${e}`,i=O(n,r),[a]=i;return i.length===1&&a?.kind===`folder`?{...a,name:`${e}/${a.name}`}:{kind:`folder`,name:e,path:r,children:i}}),...e.files]}function k(e){let t=D();for(let n of e){let e=n.path.split(`/`).filter(e=>e!==``),r=e.pop()??n.path,i=t;for(let t of e){let e=i.folders.get(t)??D();i.folders.set(t,e),i=e}i.files.push({kind:`file`,name:r,file:n})}return O(t,``)}var A=e=>({added:e.reduce((e,t)=>e+(t.added??0),0),removed:e.reduce((e,t)=>e+(t.removed??0),0)}),j=d(),M={added:C,edited:x,deleted:T},N={ja:e=>`${e}件のファイルを変更`,zh:e=>`更改了 ${e} 个文件`,"zh-Hant":e=>`變更了 ${e} 個檔案`,ko:e=>`파일 ${e}개 변경`,en:e=>e===1?`Changed 1 file`:`Changed ${e} files`};function P({added:e=0,removed:t=0}){let r=n({ja:{added:`追加された行`,removed:`削除された行`},zh:{added:`新增行数`,removed:`删除行数`},"zh-Hant":{added:`新增行數`,removed:`刪除行數`},ko:{added:`추가된 줄`,removed:`삭제된 줄`},en:{added:`Lines added`,removed:`Lines removed`}});return(0,j.jsxs)(`span`,{className:`ui-file-changes__lines ui-tabular ui-chrome`,children:[e>0&&(0,j.jsxs)(`span`,{"data-lines":`added`,children:[(0,j.jsxs)(`span`,{className:`ui-spoken`,children:[r.added,` `]}),(0,j.jsx)(`span`,{"aria-hidden":!0,children:`+`}),e]}),` `,t>0&&(0,j.jsxs)(`span`,{"data-lines":`removed`,children:[(0,j.jsxs)(`span`,{className:`ui-spoken`,children:[r.removed,` `]}),(0,j.jsx)(`span`,{"aria-hidden":!0,children:`−`}),t]})]})}function F({nodes:r,depth:a,onOpenFile:o}){let s=n({ja:{added:`追加`,edited:`編集`,deleted:`削除`},zh:{added:`新增`,edited:`修改`,deleted:`删除`},"zh-Hant":{added:`新增`,edited:`修改`,deleted:`刪除`},ko:{added:`추가`,edited:`수정`,deleted:`삭제`},en:{added:`Added`,edited:`Edited`,deleted:`Deleted`}});return(0,j.jsx)(`ul`,{className:`ui-file-changes__branch`,style:{"--tree-depth":a},children:r.map(n=>{if(n.kind===`folder`)return(0,j.jsx)(`li`,{children:(0,j.jsxs)(p,{defaultOpen:!0,children:[(0,j.jsxs)(v,{render:(0,j.jsx)(`button`,{type:`button`,className:`ui-file-changes__row ${t}`}),children:[(0,j.jsx)(`span`,{className:`ui-file-changes__chevron`,children:(0,j.jsx)(y,{icon:i,size:14})}),(0,j.jsx)(`span`,{className:`ui-file-changes__folder`,children:n.name})]}),(0,j.jsx)(c,{className:`ui-file-changes__panel`,children:(0,j.jsx)(F,{nodes:n.children,depth:a+1,onOpenFile:o})})]})},n.path);let{file:r,name:l}=n,u=r.change??`edited`,[d,f]=e(l),m=(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`span`,{className:`ui-file-changes__icon`,children:(0,j.jsx)(y,{icon:M[u],size:14})}),(0,j.jsxs)(`span`,{className:`ui-file-changes__name`,children:[(0,j.jsxs)(`span`,{className:`ui-spoken`,children:[s[u],` `,l]}),(0,j.jsx)(`span`,{className:`ui-file-changes__start`,"aria-hidden":!0,children:d}),(0,j.jsx)(`span`,{"aria-hidden":!0,children:f})]}),(0,j.jsx)(P,{added:r.added,removed:r.removed})]});return(0,j.jsx)(`li`,{children:o===void 0?(0,j.jsx)(`div`,{className:`ui-file-changes__row`,"data-change":u,children:m}):(0,j.jsx)(`button`,{type:`button`,className:`ui-file-changes__row ${t}`,"data-change":u,onClick:()=>o(r),children:m})},r.path)})})}function I({files:e,title:t,onOpenFile:n,className:r,...i}){let a=h(),o=t??s(N,a)(e.length);return(0,j.jsxs)(`section`,{"aria-label":o,...i,className:m(`ui-file-changes ui-lined`,r),children:[(0,j.jsxs)(`div`,{className:`ui-file-changes__head`,children:[(0,j.jsx)(`span`,{className:`ui-file-changes__title`,children:o}),(0,j.jsx)(P,{...A(e)})]}),(0,j.jsx)(F,{nodes:k(e),depth:0,onOpenFile:n})]})}var L={title:{ja:`変更したファイル`,zh:`文件改动`,en:`File changes`},group:`agents`,order:15},R=l({ja:{basic:`基本`,basicNote:`フォルダーは押すと畳めます。開く操作がなければ、ファイルはボタンになりません。`,open:`ファイルを開く`,openNote:`ファイルを押したときに何を開くかは、使う側で決めます。`,opened:`開いたファイル`,nothing:`まだ何も開いていません。`,title:`見出しを変える`,heading:`今回直したファイル`,contract:`契約/2027年度/業務委託契約書.docx`,secrecy:`契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx`,minutes:`議事録/12月定例.md`,draft:`議事録/12月定例_下書き.md`,month:`今月の予定.xlsx`},zh:{basic:`基本用法`,basicNote:`点击文件夹可以收起；没有打开操作时，文件不会变成按钮。`,open:`打开文件`,openNote:`点击文件后打开什么，由使用方决定。`,opened:`打开的文件`,nothing:`还没有打开文件。`,title:`自定标题`,heading:`这次改过的文件`,contract:`合同/2027年度/业务外包合同.docx`,secrecy:`合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx`,minutes:`会议纪要/12月例会.md`,draft:`会议纪要/12月例会_草稿.md`,month:`本月安排.xlsx`},en:{basic:`Basic`,basicNote:`Press a folder to close it; without something to open, the files are not buttons.`,open:`Opening a file`,openNote:`What opens when a file is pressed is up to you.`,opened:`Opened`,nothing:`Nothing has been opened yet.`,title:`A title of your own`,heading:`Files changed this time`,contract:`Contracts/2027/Service agreement.docx`,secrecy:`Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx`,minutes:`Minutes/December meeting.md`,draft:`Minutes/December meeting draft.md`,month:`This month.xlsx`}});function z(){return(0,j.jsx)(I,{style:{width:560},files:[{path:`site/pages/contact/form.tsx`,added:38,removed:12},{path:`site/pages/contact/thanks.tsx`,change:`added`,added:27},{path:`site/styles/form.css`,added:9,removed:4}]})}function B(){let e=_(R),[t,n]=(0,E.useState)();return(0,j.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,gap:`var(--space-5)`,width:560},children:[(0,j.jsx)(I,{files:[{path:e.contract,added:24,removed:9},{path:e.secrecy,change:`added`,added:86},{path:e.minutes,added:12,removed:3},{path:e.draft,change:`deleted`,removed:41},{path:e.month,added:5}],onOpenFile:e=>n(e.path)}),(0,j.jsx)(`p`,{style:{margin:0,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},"aria-live":`polite`,children:t===void 0?e.nothing:(0,j.jsx)(g,{items:[e.opened,t]})})]})}function V(){let e=_(R);return(0,j.jsx)(I,{style:{width:560},title:e.heading,files:[{path:e.minutes,added:12,removed:3}]})}function H(){let e=_(R);return(0,j.jsxs)(f,{children:[(0,j.jsx)(u,{id:`basic`,code:{ja:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}`,zh:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}`,en:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:z}),(0,j.jsx)(u,{id:`openable`,code:{ja:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          { path: "契約/2027年度/業務委託契約書.docx", added: 24, removed: 9 },
          {
            path: "契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx",
            change: "added",
            added: 86,
          },
          { path: "議事録/12月定例.md", added: 12, removed: 3 },
          { path: "議事録/12月定例_下書き.md", change: "deleted", removed: 41 },
          { path: "今月の予定.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "まだ何も開いていません。"
        ) : (
          <Facts items={["開いたファイル", opened]} />
        )}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          { path: "合同/2027年度/业务外包合同.docx", added: 24, removed: 9 },
          {
            path: "合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx",
            change: "added",
            added: 86,
          },
          { path: "会议纪要/12月例会.md", added: 12, removed: 3 },
          { path: "会议纪要/12月例会_草稿.md", change: "deleted", removed: 41 },
          { path: "本月安排.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "还没有打开文件。"
        ) : (
          <Facts items={["打开的文件", opened]} />
        )}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          {
            path: "Contracts/2027/Service agreement.docx",
            added: 24,
            removed: 9,
          },
          {
            path: "Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx",
            change: "added",
            added: 86,
          },
          { path: "Minutes/December meeting.md", added: 12, removed: 3 },
          {
            path: "Minutes/December meeting draft.md",
            change: "deleted",
            removed: 41,
          },
          { path: "This month.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "Nothing has been opened yet."
        ) : (
          <Facts items={["Opened", opened]} />
        )}
      </p>
    </div>
  );
}`},needs:{parts:[`facts`],packages:[]},title:e.open,note:e.openNote,of:B}),(0,j.jsx)(u,{id:`with-title`,code:{ja:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="今回直したファイル"
      files={[{ path: "議事録/12月定例.md", added: 12, removed: 3 }]}
    />
  );
}`,zh:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="这次改过的文件"
      files={[{ path: "会议纪要/12月例会.md", added: 12, removed: 3 }]}
    />
  );
}`,en:`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="Files changed this time"
      files={[{ path: "Minutes/December meeting.md", added: 12, removed: 3 }]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.title,of:V})]})}export{H as default,L as meta};