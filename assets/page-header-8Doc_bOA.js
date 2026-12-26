import{t as e}from"./book-open-Cs481CJM.js";import{Fs as t,Ps as n,Qc as r,Rc as i,Yc as a,Zc as o,ci as s,dc as c,dr as l,fc as u,fr as d,ui as f,xs as p}from"./index-Bz7w2ZOD.js";import{t as m}from"./settings-D4Dt75zu.js";import{i as h,n as g,r as _,t as v}from"./page-header-C7UL43ZQ.js";var y={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};y.node;var b=a(y),x=r(o(),1),S=u(),C={title:{ja:`ページヘッダー`,zh:`页面标题栏`,en:`Page header`},group:`layout`,order:11},w=s({ja:{basic:`基本`,emptyTitle:`題名がないとき`,loadingTitle:`読み込み中`,narrowTitle:`狭い画面`,places:`決まった位置`,placesNote:`左に題名、中央に行き先、右にいつものボタンを置きます。`,rename:`その場で改名`,renameNote:`題名か鉛筆を押すと編集できます。Enter で保存し、Esc で取り消します。`,narrow:`読み込み中と狭い画面`,narrowNote:`先に題名が省略され、バッジはいつも全体が見えます。`,help:`ヘルプ`,settings:`設定`,title:`導入に向けた打ち合わせ`,knowledge:`ナレッジ`,switch:`画面の切り替え`,all:`すべて`,preparing:`準備中`,untitled:`名称未設定`,long:`来期の採用計画と研修の進め方についての相談`,check:`要確認`},zh:{basic:`基本用法`,emptyTitle:`没有标题时`,loadingTitle:`加载中`,narrowTitle:`窄屏`,places:`位置`,placesNote:`左边是标题，中间是导航，右边是固定按钮。`,rename:`就地改名`,renameNote:`点标题或铅笔即可编辑，按 Enter 保存，按 Esc 取消。`,narrow:`加载与窄屏`,narrowNote:`标题先截断，徽章始终完整。`,help:`帮助`,settings:`设置`,title:`上线准备会`,knowledge:`知识库`,switch:`切换页面`,all:`全部`,preparing:`准备中`,untitled:`未命名`,long:`关于下一季度招聘计划与培训安排的讨论`,check:`待确认`},en:{basic:`Basic`,emptyTitle:`Without a title`,loadingTitle:`Loading`,narrowTitle:`Narrow`,places:`Fixed places`,placesNote:`The title on the left, where to go in the middle, the usual buttons on the right.`,rename:`Renaming in place`,renameNote:`Press the title or the pencil to edit. Enter saves, Esc cancels.`,narrow:`Loading and narrow`,narrowNote:`The title is cut first; the badge always stays whole.`,help:`Help`,settings:`Settings`,title:`Planning the launch`,knowledge:`Knowledge`,switch:`Switch the page`,all:`All`,preparing:`Preparing`,untitled:`Untitled`,long:`Talking through next quarter’s hiring and training plans`,check:`To check`}});function T(){let t=f(w);return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsx)(v,{children:(0,S.jsx)(h,{icon:e,title:t.knowledge})})})}function E(){let r=f(w);return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(v,{children:[(0,S.jsx)(h,{icon:e,title:r.knowledge}),(0,S.jsx)(_,{"aria-label":r.switch,children:(0,S.jsx)(n,{tone:`quiet`,size:`small`,children:r.all})}),(0,S.jsxs)(g,{children:[(0,S.jsx)(t,{label:r.help,tone:`ghost`,children:(0,S.jsx)(p,{icon:b,size:20})}),(0,S.jsx)(t,{label:r.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,S.jsx)(p,{icon:m,size:20})})]})]})})}function D(){let e=f(w),[t,n]=(0,x.useState)(e.title);return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsx)(v,{children:(0,S.jsx)(h,{icon:i,title:t,status:(0,S.jsx)(c,{tone:`accent`,children:e.preparing}),maxLength:100,onRename:n})})})}function O(){let e=f(w),[t,n]=(0,x.useState)(``);return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsx)(v,{children:(0,S.jsx)(h,{icon:i,title:t,placeholder:e.untitled,onRename:n})})})}function k(){return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsx)(v,{children:(0,S.jsx)(h,{icon:i,title:void 0})})})}function A(){let e=f(w);return(0,S.jsx)(`div`,{style:{width:520},children:(0,S.jsxs)(v,{children:[(0,S.jsx)(h,{icon:i,title:e.long,status:(0,S.jsx)(c,{tone:`warning`,children:e.check})}),(0,S.jsxs)(g,{children:[(0,S.jsx)(t,{label:e.help,tone:`ghost`,children:(0,S.jsx)(p,{icon:b,size:20})}),(0,S.jsx)(t,{label:e.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,S.jsx)(p,{icon:m,size:20})})]})]})})}function j(){let e=f(w);return(0,S.jsxs)(d,{children:[(0,S.jsx)(l,{id:`basic`,code:{ja:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="ナレッジ" />
      </PageHeader>
    </div>
  );
}`,zh:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="知识库" />
      </PageHeader>
    </div>
  );
}`,en:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Knowledge" />
      </PageHeader>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,flush:!0,of:T}),(0,S.jsx)(l,{id:`fixed-places`,code:{ja:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="ナレッジ" />
        <PageHeaderNav aria-label="画面の切り替え">
          <Button tone="quiet" size="small">
            すべて
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="ヘルプ" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,zh:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="知识库" />
        <PageHeaderNav aria-label="切换页面">
          <Button tone="quiet" size="small">
            全部
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="帮助" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="设置" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,en:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Knowledge" />
        <PageHeaderNav aria-label="Switch the page">
          <Button tone="quiet" size="small">
            All
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="Help" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Settings" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.places,note:e.placesNote,flush:!0,of:E}),(0,S.jsx)(l,{id:`renaming`,code:{ja:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("導入に向けた打ち合わせ");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="accent">準備中</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("上线准备会");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="accent">准备中</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("Planning the launch");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="accent">Preparing</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`},needs:{parts:[`badge`],packages:[]},title:e.rename,note:e.renameNote,flush:!0,of:D}),(0,S.jsx)(l,{id:`untitled`,code:{ja:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="名称未設定"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="未命名"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="Untitled"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.emptyTitle,flush:!0,of:O}),(0,S.jsx)(l,{id:`loading`,code:{ja:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.loadingTitle,flush:!0,of:k}),(0,S.jsx)(l,{id:`narrow`,code:{ja:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="来期の採用計画と研修の進め方についての相談"
          status={<Badge tone="warning">要確認</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="ヘルプ" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,zh:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="关于下一季度招聘计划与培训安排的讨论"
          status={<Badge tone="warning">待确认</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="帮助" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="设置" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,en:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="Talking through next quarter’s hiring and training plans"
          status={<Badge tone="warning">To check</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="Help" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Settings" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`},needs:{parts:[`badge`],packages:[]},title:e.narrowTitle,note:e.narrowNote,flush:!0,of:A})]})}export{j as default,C as meta};