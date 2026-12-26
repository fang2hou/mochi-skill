import{Ii as e,Ls as t,Rs as n,Vc as r,c as i,ci as a,d as o,el as s,f as c,fi as l,g as u,h as d,hc as f,l as p,mc as m,o as h,p as g,ri as _,s as v,si as y,tl as b,u as x,ui as S,ws as C}from"./index-Cvn0cXzT.js";import{t as w}from"./folder-input-BwEiL7Tz.js";import{t as T}from"./trash-DKaoSa5L.js";var E=b(s(),1),D=f(),O={title:{ja:`リスト`,zh:`列表`,en:`List`},group:`layout`,order:9},k=S({ja:{basic:`基本`,compact:`詰めた行`,busy:`読み込み中の行`,columns:`列と見出し`,rowActions:`行の操作`,columnsNote:`見出しと行に同じ列の指定を渡します。`,rowActionsNote:`ボタンには自分の場所があり、文字を隠しません。`,actions:`操作のある一覧`,actionsNote:`ボタンには自分の場所があり、文字を隠しません。削除した行はたたまれて消えます。`,choosing:`選択`,own:`設定の行`,ownNote:`行の中に自分のボタンや切り替えを置けます。`,documents:`文書`,name:`名前`,updated:`更新日`,owner:`担当者`,state:`状態`,move:`移動`,remove:`削除`,undo:`元に戻す`,recent:`最近の文書`,weekly:`週次レポート`,weeklyNote:`毎週月曜日の朝に届きます`,change:`変更`,language:`表示言語`,japanese:`日本語`,terms:`利用規約`,termsNote:`行全体がリンクになります`,d1:`来期の事業計画`,d2:`採用サイトの原稿と写真の差し替えについてのまとめ`,d3:`顧客アンケートの集計`,d4:`オフィス移転の進め方`,d5:`研修資料`,day1:`12月17日`,day2:`12月16日`,day3:`12月12日`,day4:`12月9日`,day5:`12月5日`,sato:`佐藤 美咲`,suzuki:`鈴木 健太`,takahashi:`高橋 彩`,tanaka:`田中 翔`,ito:`伊藤 直樹`,public:`公開中`,draft:`下書き`,check:`要確認`,planning:`企画部`,dev:`開発部`,press:`広報部`},zh:{basic:`基本用法`,compact:`紧凑的行`,busy:`加载中的行`,columns:`分列与表头`,rowActions:`行内操作`,columnsNote:`表头和行使用同一套列设置。`,rowActionsNote:`按钮有自己的位置，不会盖住文字。`,actions:`带操作的列表`,actionsNote:`操作按钮有自己的位置，不会盖住文字。删除时，行会收起。`,choosing:`选择`,own:`设置行`,ownNote:`行内可以放自己的控件。`,documents:`文档`,name:`名称`,updated:`更新日期`,owner:`负责人`,state:`状态`,move:`移动`,remove:`删除`,undo:`撤销`,recent:`最近的文档`,weekly:`每周报告`,weeklyNote:`每周一早上送达`,change:`更改`,language:`显示语言`,japanese:`中文`,terms:`服务条款`,termsNote:`整行都是链接`,d1:`下一季度业务计划`,d2:`关于更换招聘网站文案与照片的汇总`,d3:`客户问卷统计`,d4:`办公室搬迁安排`,d5:`培训资料`,day1:`12 月 17 日`,day2:`12 月 16 日`,day3:`12 月 12 日`,day4:`12 月 9 日`,day5:`12 月 5 日`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,public:`已公开`,draft:`草稿`,check:`待确认`,planning:`策划部`,dev:`研发部`,press:`公关部`},en:{basic:`Basic`,compact:`Compact rows`,busy:`A busy row`,columns:`Columns and a head`,rowActions:`Actions on a row`,columnsNote:`The head and the rows take the same columns.`,rowActionsNote:`The buttons have a place of their own and never cover the text.`,actions:`A list with actions`,actionsNote:`The buttons have a place of their own and never cover the text. A deleted row folds away.`,choosing:`Selection`,own:`Rows of settings`,ownNote:`Put your own controls inside a row.`,documents:`Documents`,name:`Name`,updated:`Updated`,owner:`Owner`,state:`State`,move:`Move`,remove:`Delete`,undo:`Undo`,recent:`Recent documents`,weekly:`Weekly report`,weeklyNote:`Arrives every Monday morning`,change:`Change`,language:`Language`,japanese:`English`,terms:`Terms of use`,termsNote:`The whole row is a link`,d1:`Business plan for next quarter`,d2:`Summary of the new copy and photographs for the careers site`,d3:`Results of the customer survey`,d4:`How we move the office`,d5:`Training material`,day1:`17 Dec`,day2:`16 Dec`,day3:`12 Dec`,day4:`9 Dec`,day5:`5 Dec`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,public:`Published`,draft:`Draft`,check:`To check`,planning:`Planning`,dev:`Engineering`,press:`Communications`}});function A(){let e=l(k);return(0,D.jsxs)(h,{style:{width:320},children:[(0,D.jsx)(p,{children:(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.sato,description:e.planning})})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.suzuki,description:e.dev})})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.takahashi,description:e.press})})})]})}function j(){let e=l(k);return(0,D.jsxs)(`div`,{style:{width:320},children:[(0,D.jsx)(x,{children:e.recent}),(0,D.jsxs)(h,{size:`compact`,children:[(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(C,{icon:r}),(0,D.jsx)(g,{title:e.d1})]})}),(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(C,{icon:r}),(0,D.jsx)(g,{title:e.d2})]})}),(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(C,{icon:r}),(0,D.jsx)(g,{title:e.d3})]})})]})]})}function M(){let e=l(k),[t,n]=(0,E.useState)(`sato`);return(0,D.jsxs)(h,{style:{width:320},children:[(0,D.jsx)(p,{children:(0,D.jsx)(o,{selected:t===`sato`,onClick:()=>n(`sato`),children:(0,D.jsx)(g,{title:e.sato,description:e.planning})})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{selected:t===`suzuki`,onClick:()=>n(`suzuki`),children:(0,D.jsx)(g,{title:e.suzuki,description:e.dev})})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{selected:t===`takahashi`,onClick:()=>n(`takahashi`),children:(0,D.jsx)(g,{title:e.takahashi,description:e.press})})})]})}function N(){let e=l(k);return(0,D.jsxs)(h,{style:{width:320},children:[(0,D.jsx)(p,{children:(0,D.jsx)(o,{busy:!0,children:(0,D.jsx)(g,{title:e.d1})})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.d3})})})]})}var P={columns:`minmax(0, 2fr) 104px minmax(0, 1fr)`,arrow:!0};function F(){let e=l(k);return(0,D.jsxs)(`div`,{style:{width:640},children:[(0,D.jsxs)(i,{...P,children:[(0,D.jsx)(`span`,{children:e.name}),(0,D.jsx)(`span`,{children:e.updated}),(0,D.jsx)(`span`,{children:e.owner})]}),(0,D.jsxs)(h,{divided:!0,...P,children:[(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(g,{title:e.d1}),(0,D.jsx)(v,{className:`ui-tabular`,children:e.day1}),(0,D.jsx)(v,{children:e.sato})]})}),(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(g,{title:e.d3}),(0,D.jsx)(v,{className:`ui-tabular`,children:e.day3}),(0,D.jsx)(v,{children:e.takahashi})]})}),(0,D.jsx)(p,{children:(0,D.jsxs)(o,{children:[(0,D.jsx)(g,{title:e.d4}),(0,D.jsx)(v,{className:`ui-tabular`,children:e.day4}),(0,D.jsx)(v,{children:e.tanaka})]})})]})]})}function I(){let e=l(k);return(0,D.jsxs)(h,{size:`compact`,actions:1,style:{width:320},children:[(0,D.jsxs)(p,{children:[(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.d1})}),(0,D.jsx)(c,{children:(0,D.jsx)(n,{label:e.remove,tone:`plain`,size:`compact`,children:(0,D.jsx)(C,{icon:T})})})]}),(0,D.jsxs)(p,{children:[(0,D.jsx)(o,{children:(0,D.jsx)(g,{title:e.d2})}),(0,D.jsx)(c,{children:(0,D.jsx)(n,{label:e.remove,tone:`plain`,size:`compact`,children:(0,D.jsx)(C,{icon:T})})})]})]})}function L(){let e=l(k);return(0,D.jsx)(_,{style:{width:560},children:(0,D.jsxs)(h,{divided:!0,children:[(0,D.jsx)(p,{children:(0,D.jsxs)(o,{render:(0,D.jsx)(`div`,{}),children:[(0,D.jsx)(g,{title:e.weekly,description:e.weeklyNote}),(0,D.jsx)(t,{tone:`ghost`,size:`small`,children:e.change})]})}),(0,D.jsx)(p,{children:(0,D.jsxs)(o,{render:(0,D.jsx)(`div`,{}),children:[(0,D.jsx)(g,{title:e.language,description:e.japanese}),(0,D.jsx)(t,{tone:`ghost`,size:`small`,children:e.change})]})}),(0,D.jsx)(p,{children:(0,D.jsx)(o,{render:(0,D.jsx)(`a`,{href:`#list`}),children:(0,D.jsx)(g,{title:e.terms,description:e.termsNote})})})]})})}var R={columns:`minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px`,actions:2,arrow:!0};function z(){let r=l(k),s=[{title:r.d1,date:r.day1,owner:r.sato,state:r.public,tone:`success`},{title:r.d2,date:r.day2,owner:r.suzuki,state:r.draft,tone:`neutral`},{title:r.d3,date:r.day3,owner:r.takahashi,state:r.check,tone:`warning`},{title:r.d4,date:r.day4,owner:r.tanaka,state:r.draft,tone:`neutral`},{title:r.d5,date:r.day5,owner:r.ito,state:r.public,tone:`success`}],[u,d]=(0,E.useState)([]),[f,b]=(0,E.useState)(),x=e=>{b(e),window.setTimeout(()=>{d(t=>[...t,e]),b(void 0)},240)};return(0,D.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,D.jsxs)(_,{style:{display:`flex`,flexDirection:`column`,width:860,maxWidth:`100%`,height:380},children:[(0,D.jsx)(y,{children:(0,D.jsx)(a,{children:r.documents})}),(0,D.jsx)(e,{horizontal:!0,header:(0,D.jsxs)(i,{...R,children:[(0,D.jsx)(`span`,{children:r.name}),(0,D.jsx)(`span`,{children:r.updated}),(0,D.jsx)(`span`,{children:r.owner}),(0,D.jsx)(`span`,{children:r.state})]}),children:(0,D.jsx)(h,{divided:!0,...R,children:s.filter(({title:e})=>!u.includes(e)).map(({title:e,date:t,owner:i,state:a,tone:s})=>(0,D.jsxs)(p,{leaving:f===e,children:[(0,D.jsxs)(o,{children:[(0,D.jsx)(g,{title:e}),(0,D.jsx)(v,{className:`ui-tabular`,children:t}),(0,D.jsx)(v,{children:i}),(0,D.jsx)(`span`,{children:(0,D.jsx)(m,{size:`row`,tone:s,children:a})})]}),(0,D.jsxs)(c,{children:[(0,D.jsx)(n,{label:r.move,tone:`plain`,size:`compact`,children:(0,D.jsx)(C,{icon:w})}),(0,D.jsx)(n,{label:r.remove,tone:`plain`,size:`compact`,onClick:()=>x(e),children:(0,D.jsx)(C,{icon:T})})]})]},e))})})]}),(0,D.jsx)(t,{tone:`ghost`,size:`small`,disabled:u.length===0,onClick:()=>d([]),children:r.undo})]})}function B(){let e=l(k);return(0,D.jsxs)(u,{children:[(0,D.jsx)(d,{id:`basic`,code:{ja:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="佐藤 美咲" description="企画部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="鈴木 健太" description="開発部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="高橋 彩" description="広報部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,zh:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="林 晓雯" description="策划部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="陈 宇" description="研发部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="赵 一帆" description="公关部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,en:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="Maya Reed" description="Planning" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Owen Clarke" description="Engineering" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Ines Duarte" description="Communications" />
        </ListRow>
      </ListItem>
    </List>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:A}),(0,D.jsx)(d,{id:`compact`,code:{ja:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>最近の文書</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="来期の事業計画" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="採用サイトの原稿と写真の差し替えについてのまとめ" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="顧客アンケートの集計" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>最近的文档</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="下一季度业务计划" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="关于更换招聘网站文案与照片的汇总" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="客户问卷统计" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>Recent documents</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Business plan for next quarter" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Summary of the new copy and photographs for the careers site" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Results of the customer survey" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.compact,of:j}),(0,D.jsx)(d,{id:`selected`,code:{ja:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="佐藤 美咲" description="企画部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="鈴木 健太" description="開発部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="高橋 彩" description="広報部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,zh:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="林 晓雯" description="策划部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="陈 宇" description="研发部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="赵 一帆" description="公关部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,en:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="Maya Reed" description="Planning" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="Owen Clarke" description="Engineering" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="Ines Duarte" description="Communications" />
        </ListRow>
      </ListItem>
    </List>
  );
}`},needs:{parts:[],packages:[]},title:e.choosing,of:M}),(0,D.jsx)(d,{id:`busy`,code:{ja:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="来期の事業計画" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="顧客アンケートの集計" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,zh:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="下一季度业务计划" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="客户问卷统计" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,en:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="Business plan for next quarter" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Results of the customer survey" />
        </ListRow>
      </ListItem>
    </List>
  );
}`},needs:{parts:[],packages:[]},title:e.busy,of:N}),(0,D.jsx)(d,{id:`columns`,code:{ja:`import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHead {...layout}>
        <span>名前</span>
        <span>更新日</span>
        <span>担当者</span>
      </ListHead>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="来期の事業計画" />
            <ListCell className="ui-tabular">12月17日</ListCell>
            <ListCell>佐藤 美咲</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="顧客アンケートの集計" />
            <ListCell className="ui-tabular">12月12日</ListCell>
            <ListCell>高橋 彩</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="オフィス移転の進め方" />
            <ListCell className="ui-tabular">12月9日</ListCell>
            <ListCell>田中 翔</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,zh:`import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHead {...layout}>
        <span>名称</span>
        <span>更新日期</span>
        <span>负责人</span>
      </ListHead>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="下一季度业务计划" />
            <ListCell className="ui-tabular">12 月 17 日</ListCell>
            <ListCell>林 晓雯</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="客户问卷统计" />
            <ListCell className="ui-tabular">12 月 12 日</ListCell>
            <ListCell>赵 一帆</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="办公室搬迁安排" />
            <ListCell className="ui-tabular">12 月 9 日</ListCell>
            <ListCell>王 思远</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,en:`import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHead {...layout}>
        <span>Name</span>
        <span>Updated</span>
        <span>Owner</span>
      </ListHead>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="Business plan for next quarter" />
            <ListCell className="ui-tabular">17 Dec</ListCell>
            <ListCell>Maya Reed</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="Results of the customer survey" />
            <ListCell className="ui-tabular">12 Dec</ListCell>
            <ListCell>Ines Duarte</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="How we move the office" />
            <ListCell className="ui-tabular">9 Dec</ListCell>
            <ListCell>Theo Lang</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.columns,note:e.columnsNote,of:F}),(0,D.jsx)(d,{id:`actions`,code:{ja:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="来期の事業計画" />
        </ListRow>
        <ListRowActions>
          <IconButton label="削除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="採用サイトの原稿と写真の差し替えについてのまとめ" />
        </ListRow>
        <ListRowActions>
          <IconButton label="削除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="下一季度业务计划" />
        </ListRow>
        <ListRowActions>
          <IconButton label="删除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="关于更换招聘网站文案与照片的汇总" />
        </ListRow>
        <ListRowActions>
          <IconButton label="删除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="Business plan for next quarter" />
        </ListRow>
        <ListRowActions>
          <IconButton label="Delete" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="Summary of the new copy and photographs for the careers site" />
        </ListRow>
        <ListRowActions>
          <IconButton label="Delete" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.rowActions,note:e.rowActionsNote,of:I}),(0,D.jsx)(d,{id:`settings`,code:{ja:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText
              title="週次レポート"
              description="毎週月曜日の朝に届きます"
            />
            <Button tone="ghost" size="small">
              変更
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="表示言語" description="日本語" />
            <Button tone="ghost" size="small">
              変更
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title="利用規約" description="行全体がリンクになります" />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`,zh:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="每周报告" description="每周一早上送达" />
            <Button tone="ghost" size="small">
              更改
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="显示语言" description="中文" />
            <Button tone="ghost" size="small">
              更改
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title="服务条款" description="整行都是链接" />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`,en:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText
              title="Weekly report"
              description="Arrives every Monday morning"
            />
            <Button tone="ghost" size="small">
              Change
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="Language" description="English" />
            <Button tone="ghost" size="small">
              Change
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText
              title="Terms of use"
              description="The whole row is a link"
            />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`},needs:{parts:[`button`,`card`],packages:[]},title:e.own,note:e.ownNote,ground:`desk`,of:L}),(0,D.jsx)(d,{id:`documents`,code:{ja:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "来期の事業計画",
      date: "12月17日",
      owner: "佐藤 美咲",
      state: "公開中",
      tone: "success" as const,
    },
    {
      title: "採用サイトの原稿と写真の差し替えについてのまとめ",
      date: "12月16日",
      owner: "鈴木 健太",
      state: "下書き",
      tone: "neutral" as const,
    },
    {
      title: "顧客アンケートの集計",
      date: "12月12日",
      owner: "高橋 彩",
      state: "要確認",
      tone: "warning" as const,
    },
    {
      title: "オフィス移転の進め方",
      date: "12月9日",
      owner: "田中 翔",
      state: "下書き",
      tone: "neutral" as const,
    },
    {
      title: "研修資料",
      date: "12月5日",
      owner: "伊藤 直樹",
      state: "公開中",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>文書</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHead {...documentColumns}>
              <span>名前</span>
              <span>更新日</span>
              <span>担当者</span>
              <span>状態</span>
            </ListHead>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <span>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </span>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="移動" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="削除"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        元に戻す
      </Button>
    </div>
  );
}`,zh:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "下一季度业务计划",
      date: "12 月 17 日",
      owner: "林 晓雯",
      state: "已公开",
      tone: "success" as const,
    },
    {
      title: "关于更换招聘网站文案与照片的汇总",
      date: "12 月 16 日",
      owner: "陈 宇",
      state: "草稿",
      tone: "neutral" as const,
    },
    {
      title: "客户问卷统计",
      date: "12 月 12 日",
      owner: "赵 一帆",
      state: "待确认",
      tone: "warning" as const,
    },
    {
      title: "办公室搬迁安排",
      date: "12 月 9 日",
      owner: "王 思远",
      state: "草稿",
      tone: "neutral" as const,
    },
    {
      title: "培训资料",
      date: "12 月 5 日",
      owner: "周 可欣",
      state: "已公开",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>文档</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHead {...documentColumns}>
              <span>名称</span>
              <span>更新日期</span>
              <span>负责人</span>
              <span>状态</span>
            </ListHead>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <span>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </span>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="移动" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="删除"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        撤销
      </Button>
    </div>
  );
}`,en:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "Business plan for next quarter",
      date: "17 Dec",
      owner: "Maya Reed",
      state: "Published",
      tone: "success" as const,
    },
    {
      title: "Summary of the new copy and photographs for the careers site",
      date: "16 Dec",
      owner: "Owen Clarke",
      state: "Draft",
      tone: "neutral" as const,
    },
    {
      title: "Results of the customer survey",
      date: "12 Dec",
      owner: "Ines Duarte",
      state: "To check",
      tone: "warning" as const,
    },
    {
      title: "How we move the office",
      date: "9 Dec",
      owner: "Theo Lang",
      state: "Draft",
      tone: "neutral" as const,
    },
    {
      title: "Training material",
      date: "5 Dec",
      owner: "Ruth Okoye",
      state: "Published",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHead {...documentColumns}>
              <span>Name</span>
              <span>Updated</span>
              <span>Owner</span>
              <span>State</span>
            </ListHead>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <span>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </span>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="Move" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="Delete"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        Undo
      </Button>
    </div>
  );
}`},needs:{parts:[`badge`,`button`,`card`,`scroll-area`],packages:[]},title:e.actions,note:e.actionsNote,ground:`desk`,of:z})]})}export{B as default,O as meta};