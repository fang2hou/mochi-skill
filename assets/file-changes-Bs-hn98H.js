import{Ac as e,Bi as t,Ds as n,Fc as r,Lc as i,Rc as a,Ui as o,Xt as s,Yt as c,Zt as l,ei as u,ic as d,mr as f,ni as p,ps as m,rc as h,s as g,vr as _,zi as v}from"./index-D3EcfAKz.js";var y={name:`file-pen`,size:24,node:[[`path`,{d:`M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34`,key:`o6klzx`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z`,key:`zhnas1`}]],aliases:[`file-edit`]};y.node;var b=r(y),x={name:`file-plus`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M9 15h6`,key:`cctwl0`}],[`path`,{d:`M12 18v-6`,key:`17g6i2`}]]};x.node;var S=r(x),C={name:`file-x`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`m14.5 12.5-5 5`,key:`b62r18`}],[`path`,{d:`m9.5 12.5 5 5`,key:`1rk7el`}]]};C.node;var w=r(C),T=a(i(),1),E=()=>({folders:new Map,files:[]});function D(e,t){return[...[...e.folders].map(([e,n])=>{let r=t===``?e:`${t}/${e}`,i=D(n,r),[a]=i;return i.length===1&&a?.kind===`folder`?{...a,name:`${e}/${a.name}`}:{kind:`folder`,name:e,path:r,children:i}}),...e.files]}function O(e){let t=E();for(let n of e){let e=n.path.split(`/`).filter(e=>e!==``),r=e.pop()??n.path,i=t;for(let t of e){let e=i.folders.get(t)??E();i.folders.set(t,e),i=e}i.files.push({kind:`file`,name:r,file:n})}return D(t,``)}var k=e=>({added:e.reduce((e,t)=>e+(t.added??0),0),removed:e.reduce((e,t)=>e+(t.removed??0),0)}),A=h(),j={added:S,edited:b,deleted:w},M={ja:e=>`${e}件のファイルを変更`,zh:e=>`更改了 ${e} 个文件`,"zh-Hant":e=>`變更了 ${e} 個檔案`,ko:e=>`파일 ${e}개 변경`,en:e=>e===1?`Changed 1 file`:`Changed ${e} files`};function N({added:e=0,removed:n=0}){let r=t({ja:{added:`追加された行`,removed:`削除された行`},zh:{added:`新增行数`,removed:`删除行数`},"zh-Hant":{added:`新增行數`,removed:`刪除行數`},ko:{added:`추가된 줄`,removed:`삭제된 줄`},en:{added:`Lines added`,removed:`Lines removed`}});return(0,A.jsxs)(`span`,{className:`ui-file-changes__lines ui-tabular`,children:[e>0&&(0,A.jsxs)(`span`,{"data-lines":`added`,children:[(0,A.jsxs)(`span`,{className:`ui-spoken`,children:[r.added,` `]}),(0,A.jsx)(`span`,{"aria-hidden":!0,children:`+`}),e]}),` `,n>0&&(0,A.jsxs)(`span`,{"data-lines":`removed`,children:[(0,A.jsxs)(`span`,{className:`ui-spoken`,children:[r.removed,` `]}),(0,A.jsx)(`span`,{"aria-hidden":!0,children:`−`}),n]})]})}function P({nodes:r,depth:i,onOpenFile:a}){let o=t({ja:{added:`追加`,edited:`編集`,deleted:`削除`},zh:{added:`新增`,edited:`修改`,deleted:`删除`},"zh-Hant":{added:`新增`,edited:`修改`,deleted:`刪除`},ko:{added:`추가`,edited:`수정`,deleted:`삭제`},en:{added:`Added`,edited:`Edited`,deleted:`Deleted`}});return(0,A.jsx)(`ul`,{className:`ui-file-changes__branch`,style:{"--tree-depth":i},children:r.map(t=>{if(t.kind===`folder`)return(0,A.jsx)(`li`,{children:(0,A.jsxs)(c,{defaultOpen:!0,children:[(0,A.jsxs)(l,{render:(0,A.jsx)(`button`,{type:`button`,className:`ui-file-changes__row ${n}`}),children:[(0,A.jsx)(`span`,{className:`ui-file-changes__chevron`,children:(0,A.jsx)(m,{icon:e,size:14})}),(0,A.jsx)(`span`,{className:`ui-file-changes__folder`,children:t.name})]}),(0,A.jsx)(s,{className:`ui-file-changes__panel`,children:(0,A.jsx)(P,{nodes:t.children,depth:i+1,onOpenFile:a})})]})},t.path);let{file:r,name:u}=t,d=r.change??`edited`,[p,h]=f(u),g=(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`span`,{className:`ui-file-changes__icon`,children:(0,A.jsx)(m,{icon:j[d],size:14})}),(0,A.jsxs)(`span`,{className:`ui-file-changes__name`,children:[(0,A.jsxs)(`span`,{className:`ui-spoken`,children:[o[d],` `,u]}),(0,A.jsx)(`span`,{className:`ui-file-changes__start`,"aria-hidden":!0,children:p}),(0,A.jsx)(`span`,{"aria-hidden":!0,children:h})]}),(0,A.jsx)(N,{added:r.added,removed:r.removed})]});return(0,A.jsx)(`li`,{children:a===void 0?(0,A.jsx)(`div`,{className:`ui-file-changes__row`,"data-change":d,children:g}):(0,A.jsx)(`button`,{type:`button`,className:`ui-file-changes__row ${n}`,"data-change":d,onClick:()=>a(r),children:g})},r.path)})})}function F({files:e,title:t,onOpenFile:n,className:r,...i}){let a=v(),s=t??o(M,a)(e.length);return(0,A.jsxs)(`section`,{"aria-label":s,...i,className:d(`ui-file-changes ui-lined`,r),children:[(0,A.jsxs)(`div`,{className:`ui-file-changes__head`,children:[(0,A.jsx)(`span`,{className:`ui-file-changes__title`,children:s}),(0,A.jsx)(N,{...k(e)})]}),(0,A.jsx)(P,{nodes:O(e),depth:0,onOpenFile:n})]})}var I={title:{ja:`変更したファイル`,zh:`文件改动`,en:`File changes`},group:`agents`,order:15},L=u({ja:{documents:`書類の変更`,documentsNote:`フォルダーは押すと畳めます。ファイルを押したときに何を開くかは、使う側で決めます。`,opened:`開いたファイル`,nothing:`まだ何も開いていません。`,site:`押せない一覧`,siteNote:`見せるだけのときは、ファイルはボタンになりません。`,files:[{path:`契約/2027年度/業務委託契約書.docx`,added:24,removed:9},{path:`契約/2027年度/秘密保持契約書_みなと工業_改訂版_第4版.docx`,change:`added`,added:86},{path:`議事録/12月定例.md`,added:12,removed:3},{path:`議事録/12月定例_下書き.md`,change:`deleted`,removed:41},{path:`今月の予定.xlsx`,added:5}]},zh:{documents:`文档改动`,documentsNote:`点击文件夹可以收起。点击文件后打开什么，由使用方决定。`,opened:`打开的文件`,nothing:`还没有打开文件。`,site:`只看不点的列表`,siteNote:`只用来展示时，文件不会变成按钮。`,files:[{path:`合同/2027年度/业务外包合同.docx`,added:24,removed:9},{path:`合同/2027年度/保密协议_海港工业股份有限公司_修订稿_第4版.docx`,change:`added`,added:86},{path:`会议纪要/12月例会.md`,added:12,removed:3},{path:`会议纪要/12月例会_草稿.md`,change:`deleted`,removed:41},{path:`本月安排.xlsx`,added:5}]},en:{documents:`Changed documents`,documentsNote:`Press a folder to close it. What opens when a file is pressed is up to you.`,opened:`Opened`,nothing:`Nothing has been opened yet.`,site:`A list to look at`,siteNote:`Without something to open, the files are not buttons.`,files:[{path:`Contracts/2027/Service agreement.docx`,added:24,removed:9},{path:`Contracts/2027/Confidentiality agreement Harbour Works revised v4.docx`,change:`added`,added:86},{path:`Minutes/December meeting.md`,added:12,removed:3},{path:`Minutes/December meeting draft.md`,change:`deleted`,removed:41},{path:`This month.xlsx`,added:5}]}}),R=[{path:`site/pages/contact/form.tsx`,added:38,removed:12},{path:`site/pages/contact/thanks.tsx`,change:`added`,added:27},{path:`site/styles/form.css`,added:9,removed:4}];function z(){let e=p(L),[t,n]=(0,T.useState)();return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(g,{title:e.documents,props:[`files`,`onOpenFile`],note:e.documentsNote,code:{ja:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

const [opened, setOpened] = useState<string>();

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
        <p aria-live="polite">
          {opened === undefined ? (
            "まだ何も開いていません。"
          ) : (
            <Facts items={["開いたファイル", opened]} />
          )}
        </p>`,zh:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

const [opened, setOpened] = useState<string>();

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
        <p aria-live="polite">
          {opened === undefined ? (
            "还没有打开文件。"
          ) : (
            <Facts items={["打开的文件", opened]} />
          )}
        </p>`,en:`import { useState } from "react";
import { Facts } from "./ui/facts";
import { FileChanges } from "./ui/file-changes";

const [opened, setOpened] = useState<string>();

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
        <p aria-live="polite">
          {opened === undefined ? (
            "Nothing has been opened yet."
          ) : (
            <Facts items={["Opened", opened]} />
          )}
        </p>`},children:[(0,A.jsx)(F,{files:e.files,onOpenFile:e=>n(e.path)}),(0,A.jsx)(`p`,{className:`pv-file-changes-opened`,"aria-live":`polite`,children:t===void 0?e.nothing:(0,A.jsx)(_,{items:[e.opened,t]})})]}),(0,A.jsx)(g,{title:e.site,props:[`files`],note:e.siteNote,code:{ja:`import { type ChangedFile, FileChanges } from "./ui/file-changes";

const siteFiles: readonly ChangedFile[] = [
  { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
  { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
  { path: "site/styles/form.css", added: 9, removed: 4 },
];

<FileChanges files={siteFiles} />`,zh:`import { type ChangedFile, FileChanges } from "./ui/file-changes";

const siteFiles: readonly ChangedFile[] = [
  { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
  { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
  { path: "site/styles/form.css", added: 9, removed: 4 },
];

<FileChanges files={siteFiles} />`,en:`import { type ChangedFile, FileChanges } from "./ui/file-changes";

const siteFiles: readonly ChangedFile[] = [
  { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
  { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
  { path: "site/styles/form.css", added: 9, removed: 4 },
];

<FileChanges files={siteFiles} />`},children:(0,A.jsx)(F,{files:R})})]})}export{z as default,I as meta};