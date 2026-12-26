import{t as e}from"./letter-b-CH5OyrmH.js";import{n as t,t as n}from"./strikethrough-DAgliNmR.js";import{t as r}from"./link-Qo180cRJ.js";import{t as i}from"./list-CNLRU6J7.js";import{Ar as a,Dr as o,Ms as s,Ns as c,Or as l,Uc as u,ci as d,jr as f,kr as p,mr as m,oi as h,pr as g,uc as _,ys as v}from"./index-DxttYhgb.js";import{t as y}from"./ellipsis-Cr0WpzaF.js";import{n as b,t as x}from"./undo-2-nVSqYH8H.js";import{t as S}from"./share-2-B4JKHX2K.js";var C={name:`list-ordered`,size:24,node:[[`path`,{d:`M11 5h10`,key:`1cz7ny`}],[`path`,{d:`M11 12h10`,key:`1438ji`}],[`path`,{d:`M11 19h10`,key:`11t30w`}],[`path`,{d:`M4 4h1v5`,key:`10yrso`}],[`path`,{d:`M4 9h2`,key:`r1h2o0`}],[`path`,{d:`M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`,key:`xtkcd5`}]]};C.node;var w=u(C),T=_(),E={title:{ja:`ツールチップ`,zh:`文字提示`,en:`Tooltip`},group:`overlays`,order:5},D=h({ja:{placing:`向きとそろえ方`,top:`上に表示`,right:`右に表示`,bottom:`下に表示`,left:`左に表示`,start:`先頭にそろえる`,center:`中央にそろえる`,end:`末尾にそろえる`,copyShared:`共有リンクをコピー`,share:`共有`,content:`中身`,shortcut:`ショートカット`,undo:`元に戻す`,redo:`やり直す`,long:`長い文`,longText:`共有すると、リンクを知っている全員がこの議事録を閲覧できるようになります。編集はできません。`,shareIt:`共有する`,disabled:`無効`,never:`表示されません`,noHint:`ヒントなし`,clipped:`途中で切れない`,clippedNote:`左のボタンの簡易な名前表示は枠で切れます。右の Tooltip は枠の外に出て、画面の端も避けます。`,inScroll:`スクロールする枠`,weekly:`週次定例のメモ`,moreActions:`その他の操作`,atEdge:`画面の端`,notifyAll:`この会議の参加者全員に通知を送ります`,edgeButton:`右端のボタン`,scene:`編集画面のツールバー`,sceneNote:`最初の一つは 400 ms 待って現れ、隣のボタンではすぐに出ます。`,format:`書式`,bold:`太字`,italic:`斜体`,strike:`取り消し線`,link:`リンクを挿入`,bullets:`箇条書き`,numbers:`番号付きリスト`,parts:`部品で組む`,saving:`保存の状態`,savedAgo:`3分前に自動保存しました`},zh:{placing:`方向与对齐`,top:`显示在上方`,right:`显示在右侧`,bottom:`显示在下方`,left:`显示在左侧`,start:`对齐起点`,center:`居中对齐`,end:`对齐终点`,copyShared:`复制分享链接`,share:`分享`,content:`内容`,shortcut:`快捷键`,undo:`撤销`,redo:`重做`,long:`长文案`,longText:`分享后，知道链接的人都能查看这份纪要，但不能编辑。`,shareIt:`分享`,disabled:`禁用`,never:`不会显示`,noHint:`没有提示`,clipped:`不被裁切`,clippedNote:`左边按钮自带的提示会被容器裁掉；右边的 Tooltip 能越过容器，也会避开窗口边缘。`,inScroll:`滚动容器`,weekly:`每周例会备忘`,moreActions:`更多操作`,atEdge:`视口边缘`,notifyAll:`向这次会议的所有参会人发送通知`,edgeButton:`最右侧的按钮`,scene:`编辑器工具栏`,sceneNote:`第一个提示等 400 ms 才出现，移到相邻按钮则立即显示。`,format:`格式`,bold:`粗体`,italic:`斜体`,strike:`删除线`,link:`插入链接`,bullets:`项目符号`,numbers:`编号列表`,parts:`组合部件`,saving:`保存状态`,savedAgo:`3 分钟前已自动保存`},en:{placing:`Side and alignment`,top:`Shown above`,right:`Shown on the right`,bottom:`Shown below`,left:`Shown on the left`,start:`Aligned to the start`,center:`Aligned to the centre`,end:`Aligned to the end`,copyShared:`Copy the shared link`,share:`Share`,content:`Content`,shortcut:`Shortcut`,undo:`Undo`,redo:`Redo`,long:`Longer text`,longText:`Once shared, anyone with the link can read these minutes. They cannot edit them.`,shareIt:`Share`,disabled:`Disabled`,never:`Never shown`,noHint:`No hint`,clipped:`Never cut off`,clippedNote:`The simple label on the left is cut off by its box. The Tooltip on the right leaves the box and keeps clear of the window’s edge.`,inScroll:`In a scrolling box`,weekly:`Weekly meeting notes`,moreActions:`More actions`,atEdge:`At the edge`,notifyAll:`Notifies everyone in this meeting`,edgeButton:`Button at the edge`,scene:`Toolbar of an editor`,sceneNote:`The first one waits 400 ms; on the buttons beside it the next appears at once.`,format:`Formatting`,bold:`Bold`,italic:`Italic`,strike:`Strikethrough`,link:`Insert link`,bullets:`Bulleted list`,numbers:`Numbered list`,parts:`From its parts`,saving:`State of saving`,savedAgo:`Saved three minutes ago`}});function O(){let u=d(D),h=[[`top`,u.top],[`right`,u.right],[`bottom`,u.bottom],[`left`,u.left]],_=[[`start`,u.start],[`center`,u.center],[`end`,u.end]],C=[[e,u.bold,`⌘B`],[t,u.italic,`⌘I`],[n,u.strike,`⌘⇧X`],[r,u.link,`⌘K`]],E=[[i,u.bullets,`⌘⇧8`],[w,u.numbers,`⌘⇧7`]];return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(m,{title:u.placing,props:[`side`,`align`],code:{ja:`import { Share2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, type TooltipAlign, type TooltipSide } from "./ui/tooltip";

const sides: readonly (readonly [TooltipSide, string])[] = [
  ["top", "上に表示"],
  ["right", "右に表示"],
  ["bottom", "下に表示"],
  ["left", "左に表示"],
];
const aligns: readonly (readonly [TooltipAlign, string])[] = [
  ["start", "先頭にそろえる"],
  ["center", "中央にそろえる"],
  ["end", "末尾にそろえる"],
];

{sides.map(([side, label]) => (
  <Tooltip key={side} label={label} side={side}>
    <Button tone="secondary">{side}</Button>
  </Tooltip>
))}

{aligns.map(([align, label]) => (
  <Tooltip key={align} label={label} align={align}>
    <Button tone="secondary">{align}</Button>
  </Tooltip>
))}

<Tooltip label="共有リンクをコピー" open side="right">
  <IconButton label="共有" tooltip={false} tone="secondary">
    <Icon icon={Share2} size={20} />
  </IconButton>
</Tooltip>`,zh:`import { Share2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, type TooltipAlign, type TooltipSide } from "./ui/tooltip";

const sides: readonly (readonly [TooltipSide, string])[] = [
  ["top", "显示在上方"],
  ["right", "显示在右侧"],
  ["bottom", "显示在下方"],
  ["left", "显示在左侧"],
];
const aligns: readonly (readonly [TooltipAlign, string])[] = [
  ["start", "对齐起点"],
  ["center", "居中对齐"],
  ["end", "对齐终点"],
];

{sides.map(([side, label]) => (
  <Tooltip key={side} label={label} side={side}>
    <Button tone="secondary">{side}</Button>
  </Tooltip>
))}

{aligns.map(([align, label]) => (
  <Tooltip key={align} label={label} align={align}>
    <Button tone="secondary">{align}</Button>
  </Tooltip>
))}

<Tooltip label="复制分享链接" open side="right">
  <IconButton label="分享" tooltip={false} tone="secondary">
    <Icon icon={Share2} size={20} />
  </IconButton>
</Tooltip>`,en:`import { Share2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, type TooltipAlign, type TooltipSide } from "./ui/tooltip";

const sides: readonly (readonly [TooltipSide, string])[] = [
  ["top", "Shown above"],
  ["right", "Shown on the right"],
  ["bottom", "Shown below"],
  ["left", "Shown on the left"],
];
const aligns: readonly (readonly [TooltipAlign, string])[] = [
  ["start", "Aligned to the start"],
  ["center", "Aligned to the centre"],
  ["end", "Aligned to the end"],
];

{sides.map(([side, label]) => (
  <Tooltip key={side} label={label} side={side}>
    <Button tone="secondary">{side}</Button>
  </Tooltip>
))}

{aligns.map(([align, label]) => (
  <Tooltip key={align} label={label} align={align}>
    <Button tone="secondary">{align}</Button>
  </Tooltip>
))}

<Tooltip label="Copy the shared link" open side="right">
  <IconButton label="Share" tooltip={false} tone="secondary">
    <Icon icon={Share2} size={20} />
  </IconButton>
</Tooltip>`},children:[(0,T.jsx)(g,{name:`side`,children:h.map(([e,t])=>(0,T.jsx)(o,{label:t,side:e,children:(0,T.jsx)(s,{tone:`secondary`,children:e})},e))}),(0,T.jsx)(g,{name:`align`,children:_.map(([e,t])=>(0,T.jsx)(o,{label:t,align:e,children:(0,T.jsx)(s,{tone:`secondary`,children:e})},e))}),(0,T.jsx)(g,{name:`open`,children:(0,T.jsx)(o,{label:u.copyShared,open:!0,side:`right`,children:(0,T.jsx)(c,{label:u.share,tooltip:!1,tone:`secondary`,children:(0,T.jsx)(v,{icon:S,size:20})})})})]}),(0,T.jsxs)(m,{title:u.content,code:{ja:`import { Redo2, Share2, Undo2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<Tooltip label="元に戻す" shortcut="⌘Z">
  <IconButton label="元に戻す" tooltip={false} tone="secondary">
    <Icon icon={Undo2} size={20} />
  </IconButton>
</Tooltip>
<Tooltip label="やり直す" shortcut="⌘⇧Z">
  <IconButton label="やり直す" tooltip={false} tone="secondary">
    <Icon icon={Redo2} size={20} />
  </IconButton>
</Tooltip>

<Tooltip label="共有すると、リンクを知っている全員がこの議事録を閲覧できるようになります。編集はできません。">
  <Button tone="secondary" leading={<Icon icon={Share2} />}>
    共有する
  </Button>
</Tooltip>

<Tooltip label="表示されません" disabled>
  <Button tone="ghost">ヒントなし</Button>
</Tooltip>`,zh:`import { Redo2, Share2, Undo2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<Tooltip label="撤销" shortcut="⌘Z">
  <IconButton label="撤销" tooltip={false} tone="secondary">
    <Icon icon={Undo2} size={20} />
  </IconButton>
</Tooltip>
<Tooltip label="重做" shortcut="⌘⇧Z">
  <IconButton label="重做" tooltip={false} tone="secondary">
    <Icon icon={Redo2} size={20} />
  </IconButton>
</Tooltip>

<Tooltip label="分享后，知道链接的人都能查看这份纪要，但不能编辑。">
  <Button tone="secondary" leading={<Icon icon={Share2} />}>
    分享
  </Button>
</Tooltip>

<Tooltip label="不会显示" disabled>
  <Button tone="ghost">没有提示</Button>
</Tooltip>`,en:`import { Redo2, Share2, Undo2 } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<Tooltip label="Undo" shortcut="⌘Z">
  <IconButton label="Undo" tooltip={false} tone="secondary">
    <Icon icon={Undo2} size={20} />
  </IconButton>
</Tooltip>
<Tooltip label="Redo" shortcut="⌘⇧Z">
  <IconButton label="Redo" tooltip={false} tone="secondary">
    <Icon icon={Redo2} size={20} />
  </IconButton>
</Tooltip>

<Tooltip label="Once shared, anyone with the link can read these minutes. They cannot edit them.">
  <Button tone="secondary" leading={<Icon icon={Share2} />}>
    Share
  </Button>
</Tooltip>

<Tooltip label="Never shown" disabled>
  <Button tone="ghost">No hint</Button>
</Tooltip>`},children:[(0,T.jsxs)(g,{label:u.shortcut,children:[(0,T.jsx)(o,{label:u.undo,shortcut:`⌘Z`,children:(0,T.jsx)(c,{label:u.undo,tooltip:!1,tone:`secondary`,children:(0,T.jsx)(v,{icon:x,size:20})})}),(0,T.jsx)(o,{label:u.redo,shortcut:`⌘⇧Z`,children:(0,T.jsx)(c,{label:u.redo,tooltip:!1,tone:`secondary`,children:(0,T.jsx)(v,{icon:b,size:20})})})]}),(0,T.jsx)(g,{label:u.long,children:(0,T.jsx)(o,{label:u.longText,children:(0,T.jsx)(s,{tone:`secondary`,leading:(0,T.jsx)(v,{icon:S}),children:u.shareIt})})}),(0,T.jsx)(g,{label:u.disabled,children:(0,T.jsx)(o,{label:u.never,disabled:!0,children:(0,T.jsx)(s,{tone:`ghost`,children:u.noHint})})})]}),(0,T.jsxs)(m,{title:u.clipped,note:u.clippedNote,code:{ja:`import { MoreHorizontal } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<div>
  <span>週次定例のメモ</span>
  <IconButton label="その他の操作">
    <Icon icon={MoreHorizontal} size={20} />
  </IconButton>
</div>
<div>
  <span>週次定例のメモ</span>
  <Tooltip label="その他の操作">
    <IconButton label="その他の操作" tooltip={false}>
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
  </Tooltip>
</div>

<div>
  <Tooltip label="この会議の参加者全員に通知を送ります" side="right">
    <Button tone="secondary">右端のボタン</Button>
  </Tooltip>
</div>`,zh:`import { MoreHorizontal } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<div>
  <span>每周例会备忘</span>
  <IconButton label="更多操作">
    <Icon icon={MoreHorizontal} size={20} />
  </IconButton>
</div>
<div>
  <span>每周例会备忘</span>
  <Tooltip label="更多操作">
    <IconButton label="更多操作" tooltip={false}>
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
  </Tooltip>
</div>

<div>
  <Tooltip label="向这次会议的所有参会人发送通知" side="right">
    <Button tone="secondary">最右侧的按钮</Button>
  </Tooltip>
</div>`,en:`import { MoreHorizontal } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

<div>
  <span>Weekly meeting notes</span>
  <IconButton label="More actions">
    <Icon icon={MoreHorizontal} size={20} />
  </IconButton>
</div>
<div>
  <span>Weekly meeting notes</span>
  <Tooltip label="More actions">
    <IconButton label="More actions" tooltip={false}>
      <Icon icon={MoreHorizontal} size={20} />
    </IconButton>
  </Tooltip>
</div>

<div>
  <Tooltip label="Notifies everyone in this meeting" side="right">
    <Button tone="secondary">Button at the edge</Button>
  </Tooltip>
</div>`},children:[(0,T.jsxs)(g,{label:u.inScroll,children:[(0,T.jsxs)(`div`,{className:`pv-tooltip-clip`,children:[(0,T.jsx)(`span`,{className:`pv-tooltip-clip__name`,children:u.weekly}),(0,T.jsx)(c,{label:u.moreActions,children:(0,T.jsx)(v,{icon:y,size:20})})]}),(0,T.jsxs)(`div`,{className:`pv-tooltip-clip`,children:[(0,T.jsx)(`span`,{className:`pv-tooltip-clip__name`,children:u.weekly}),(0,T.jsx)(o,{label:u.moreActions,children:(0,T.jsx)(c,{label:u.moreActions,tooltip:!1,children:(0,T.jsx)(v,{icon:y,size:20})})})]})]}),(0,T.jsx)(g,{label:u.atEdge,children:(0,T.jsx)(`div`,{className:`pv-tooltip-edge`,children:(0,T.jsx)(o,{label:u.notifyAll,side:`right`,children:(0,T.jsx)(s,{tone:`secondary`,children:u.edgeButton})})})})]}),(0,T.jsxs)(m,{title:u.scene,props:[`TooltipProvider`],note:u.sceneNote,code:{ja:`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Strikethrough,
} from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "./ui/tooltip";

const formats = [
  [Bold, "太字", "⌘B"],
  [Italic, "斜体", "⌘I"],
  [Strikethrough, "取り消し線", "⌘⇧X"],
  [Link, "リンクを挿入", "⌘K"],
] as const;
const lists = [
  [List, "箇条書き", "⌘⇧8"],
  [ListOrdered, "番号付きリスト", "⌘⇧7"],
] as const;

<TooltipProvider>
  <div
    role="toolbar"
    aria-label="書式"
  >
    {formats.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
    <span />
    {lists.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>

<TooltipRoot>
  <TooltipTrigger render={<Button tone="ghost" />}>
    保存の状態
  </TooltipTrigger>
  <TooltipContent side="top" align="start">
    3分前に自動保存しました
  </TooltipContent>
</TooltipRoot>`,zh:`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Strikethrough,
} from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "./ui/tooltip";

const formats = [
  [Bold, "粗体", "⌘B"],
  [Italic, "斜体", "⌘I"],
  [Strikethrough, "删除线", "⌘⇧X"],
  [Link, "插入链接", "⌘K"],
] as const;
const lists = [
  [List, "项目符号", "⌘⇧8"],
  [ListOrdered, "编号列表", "⌘⇧7"],
] as const;

<TooltipProvider>
  <div
    role="toolbar"
    aria-label="格式"
  >
    {formats.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
    <span />
    {lists.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>

<TooltipRoot>
  <TooltipTrigger render={<Button tone="ghost" />}>
    保存状态
  </TooltipTrigger>
  <TooltipContent side="top" align="start">
    3 分钟前已自动保存
  </TooltipContent>
</TooltipRoot>`,en:`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Strikethrough,
} from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "./ui/tooltip";

const formats = [
  [Bold, "Bold", "⌘B"],
  [Italic, "Italic", "⌘I"],
  [Strikethrough, "Strikethrough", "⌘⇧X"],
  [Link, "Insert link", "⌘K"],
] as const;
const lists = [
  [List, "Bulleted list", "⌘⇧8"],
  [ListOrdered, "Numbered list", "⌘⇧7"],
] as const;

<TooltipProvider>
  <div
    role="toolbar"
    aria-label="Formatting"
  >
    {formats.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
    <span />
    {lists.map(([icon, label, shortcut]) => (
      <Tooltip key={label} label={label} shortcut={shortcut}>
        <IconButton label={label} tooltip={false} size="small">
          <Icon icon={icon} />
        </IconButton>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>

<TooltipRoot>
  <TooltipTrigger render={<Button tone="ghost" />}>
    State of saving
  </TooltipTrigger>
  <TooltipContent side="top" align="start">
    Saved three minutes ago
  </TooltipContent>
</TooltipRoot>`},children:[(0,T.jsx)(g,{children:(0,T.jsx)(p,{children:(0,T.jsxs)(`div`,{className:`pv-tooltip-bar`,role:`toolbar`,"aria-label":u.format,children:[C.map(([e,t,n])=>(0,T.jsx)(o,{label:t,shortcut:n,children:(0,T.jsx)(c,{label:t,tooltip:!1,size:`small`,children:(0,T.jsx)(v,{icon:e})})},t)),(0,T.jsx)(`span`,{className:`pv-tooltip-bar__rule`}),E.map(([e,t,n])=>(0,T.jsx)(o,{label:t,shortcut:n,children:(0,T.jsx)(c,{label:t,tooltip:!1,size:`small`,children:(0,T.jsx)(v,{icon:e})})},t))]})})}),(0,T.jsx)(g,{label:u.parts,children:(0,T.jsxs)(a,{children:[(0,T.jsx)(f,{render:(0,T.jsx)(s,{tone:`ghost`}),children:u.saving}),(0,T.jsx)(l,{side:`top`,align:`start`,children:u.savedAgo})]})})]})]})}export{O as default,E as meta};