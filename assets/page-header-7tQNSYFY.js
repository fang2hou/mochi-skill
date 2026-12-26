import{t as e}from"./book-open-CHTtWND7.js";import{Dc as t,Hc as n,Os as r,Vc as i,ac as a,hs as o,ii as s,ks as c,ni as l,oc as u,s as d,zc as f}from"./index-DhEqkKWZ.js";import{t as p}from"./settings-CKdrgl-Y.js";import{i as m,n as h,r as g,t as _}from"./page-header-DuqeKgIl.js";var v={name:`circle-question-mark`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5`,key:`1k8m61`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`help-circle`,`circle-help`]};v.node;var y=f(v),b=n(i(),1),x=u(),S={title:{ja:`ページヘッダー`,zh:`页面标题栏`,en:`Page header`},group:`layout`,order:11},C=l({ja:{places:`決まった位置`,placesNote:`左に題名、中央に行き先、右にいつものボタンを置きます。`,rename:`その場で改名`,renameNote:`題名か鉛筆を押すと編集できます。Enter で保存し、Esc で取り消します。`,narrow:`読み込み中と狭い画面`,narrowNote:`先に題名が省略され、バッジはいつも全体が見えます。`,help:`ヘルプ`,settings:`設定`,title:`導入に向けた打ち合わせ`,knowledge:`ナレッジ`,switch:`画面の切り替え`,all:`すべて`,preparing:`準備中`,untitled:`名称未設定`,long:`来期の採用計画と研修の進め方についての相談`,check:`要確認`},zh:{places:`位置`,placesNote:`左边是标题，中间是导航，右边是固定按钮。`,rename:`就地改名`,renameNote:`点标题或铅笔即可编辑，按 Enter 保存，按 Esc 取消。`,narrow:`加载与窄屏`,narrowNote:`标题先截断，徽章始终完整。`,help:`帮助`,settings:`设置`,title:`上线准备会`,knowledge:`知识库`,switch:`切换页面`,all:`全部`,preparing:`准备中`,untitled:`未命名`,long:`关于下一季度招聘计划与培训安排的讨论`,check:`待确认`},en:{places:`Fixed places`,placesNote:`The title on the left, where to go in the middle, the usual buttons on the right.`,rename:`Renaming in place`,renameNote:`Press the title or the pencil to edit. Enter saves, Esc cancels.`,narrow:`Loading and narrow`,narrowNote:`The title is cut first; the badge always stays whole.`,help:`Help`,settings:`Settings`,title:`Planning the launch`,knowledge:`Knowledge`,switch:`Switch the page`,all:`All`,preparing:`Preparing`,untitled:`Untitled`,long:`Talking through next quarter’s hiring and training plans`,check:`To check`}});function w(){let e=s(C);return(0,x.jsxs)(h,{children:[(0,x.jsx)(c,{label:e.help,tone:`ghost`,children:(0,x.jsx)(o,{icon:y,size:20})}),(0,x.jsx)(c,{label:e.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,x.jsx)(o,{icon:p,size:20})})]})}function T(){let n=s(C),[i,o]=(0,b.useState)(n.title),[c,l]=(0,b.useState)(``);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(d,{title:n.places,note:n.placesNote,code:{ja:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="ヘルプ" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="設定" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={BookOpen} title="ナレッジ" />
    <PageHeaderNav aria-label="画面の切り替え">
      <Button tone="quiet" size="small">
        すべて
      </Button>
    </PageHeaderNav>
    <Actions />
  </PageHeader>
</div>`,zh:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="帮助" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="设置" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={BookOpen} title="知识库" />
    <PageHeaderNav aria-label="切换页面">
      <Button tone="quiet" size="small">
        全部
      </Button>
    </PageHeaderNav>
    <Actions />
  </PageHeader>
</div>`,en:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="Help" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="Settings" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={BookOpen} title="Knowledge" />
    <PageHeaderNav aria-label="Switch the page">
      <Button tone="quiet" size="small">
        All
      </Button>
    </PageHeaderNav>
    <Actions />
  </PageHeader>
</div>`},children:(0,x.jsx)(`div`,{className:`pv-header-frame`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(m,{icon:e,title:n.knowledge}),(0,x.jsx)(g,{"aria-label":n.switch,children:(0,x.jsx)(r,{tone:`quiet`,size:`small`,children:n.all})}),(0,x.jsx)(w,{})]})})}),(0,x.jsx)(d,{title:n.rename,props:[`onRename`],note:n.renameNote,code:{ja:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="ヘルプ" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="設定" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

const [title, setTitle] = useState("導入に向けた打ち合わせ");
const [empty, setEmpty] = useState("");

<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={title}
      status={<Badge tone="accent">準備中</Badge>}
      maxLength={100}
      onRename={setTitle}
    />
    <Actions />
  </PageHeader>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={empty}
      placeholder="名称未設定"
      onRename={setEmpty}
    />
    <Actions />
  </PageHeader>
</div>`,zh:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="帮助" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="设置" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

const [title, setTitle] = useState("上线准备会");
const [empty, setEmpty] = useState("");

<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={title}
      status={<Badge tone="accent">准备中</Badge>}
      maxLength={100}
      onRename={setTitle}
    />
    <Actions />
  </PageHeader>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={empty}
      placeholder="未命名"
      onRename={setEmpty}
    />
    <Actions />
  </PageHeader>
</div>`,en:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="Help" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="Settings" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

const [title, setTitle] = useState("Planning the launch");
const [empty, setEmpty] = useState("");

<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={title}
      status={<Badge tone="accent">Preparing</Badge>}
      maxLength={100}
      onRename={setTitle}
    />
    <Actions />
  </PageHeader>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title={empty}
      placeholder="Untitled"
      onRename={setEmpty}
    />
    <Actions />
  </PageHeader>
</div>`},children:(0,x.jsxs)(`div`,{className:`pv-header-frame`,children:[(0,x.jsxs)(_,{children:[(0,x.jsx)(m,{icon:t,title:i,status:(0,x.jsx)(a,{tone:`accent`,children:n.preparing}),maxLength:100,onRename:o}),(0,x.jsx)(w,{})]}),(0,x.jsxs)(_,{children:[(0,x.jsx)(m,{icon:t,title:c,placeholder:n.untitled,onRename:l}),(0,x.jsx)(w,{})]})]})}),(0,x.jsxs)(d,{title:n.narrow,note:n.narrowNote,code:{ja:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="ヘルプ" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="設定" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={FileText} title={undefined} />
    <Actions />
  </PageHeader>
</div>
<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title="来期の採用計画と研修の進め方についての相談"
      status={<Badge tone="warning">要確認</Badge>}
    />
    <Actions />
  </PageHeader>
</div>`,zh:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="帮助" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="设置" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={FileText} title={undefined} />
    <Actions />
  </PageHeader>
</div>
<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title="关于下一季度招聘计划与培训安排的讨论"
      status={<Badge tone="warning">待确认</Badge>}
    />
    <Actions />
  </PageHeader>
</div>`,en:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="Help" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="Settings" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

<div>
  <PageHeader>
    <PageTitle icon={FileText} title={undefined} />
    <Actions />
  </PageHeader>
</div>
<div>
  <PageHeader>
    <PageTitle
      icon={FileText}
      title="Talking through next quarter’s hiring and training plans"
      status={<Badge tone="warning">To check</Badge>}
    />
    <Actions />
  </PageHeader>
</div>`},children:[(0,x.jsx)(`div`,{className:`pv-header-frame`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(m,{icon:t,title:void 0}),(0,x.jsx)(w,{})]})}),(0,x.jsx)(`div`,{className:`pv-header-frame pv-header-frame--narrow`,children:(0,x.jsxs)(_,{children:[(0,x.jsx)(m,{icon:t,title:n.long,status:(0,x.jsx)(a,{tone:`warning`,children:n.check})}),(0,x.jsx)(w,{})]})})]})]})}export{T as default,S as meta};