import{$t as e,Ac as t,An as n,Dn as r,En as i,Fo as a,Hc as o,Io as s,Ja as c,Js as l,Ka as u,Ks as d,Ls as f,Mo as p,Oc as m,On as h,Qt as g,Ss as _,Tn as v,Uc as y,Xa as b,Ya as x,Yt as S,ai as C,an as w,bn as T,cc as E,cn as D,cr as O,dc as ee,en as k,fs as te,gs as A,i as j,in as M,is as ne,kn as N,ks as P,l as re,ls as F,nn as ie,on as ae,os as I,qs as L,ri as oe,rn as R,s as se,sc as ce,sn as le,sr as z,vn as ue,wn as B}from"./index-6cQKwXtY.js";import{t as V}from"./folder-input-BhZPsWVY.js";import{t as H}from"./link-BPkCm_oK.js";import{t as U}from"./pencil-CIv9P4Zd.js";import{t as W}from"./pin-Bc6q5DAB.js";import{t as de}from"./trash-dXnlp4ML.js";var G=y(o(),1),K=ce();function fe(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),i=G.useRef(null),a=G.useRef(null),o=G.useRef(null),s=G.useRef(null),c=G.useRef(!0),l=G.useRef(null),u=p(),d=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:i,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,K.jsx)(r.Provider,{value:d,children:(0,K.jsx)(N.Provider,{value:void 0,children:(0,K.jsx)(T,{...e})})})}var q=500,pe=G.forwardRef(function(e,t){let{render:r,className:i,style:o,...c}=e,{setAnchor:u,actionsRef:p,internalBackdropRef:m,backdropRef:g,positionerRef:_,allowMouseUpTriggerRef:v,initialCursorPointRef:y,rootId:b}=h(!1),{store:x}=n(!1),S=x.useState(`open`),C=x.useState(`disabled`),w=G.useRef(null),T=G.useRef(null),E=F(),D=F(),O=G.useRef(!1),k=G.useRef(null);function A(e,t,n){let r=n.type.startsWith(`touch`);y.current={x:e,y:t},u({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),O.current=!1,p.current?.setOpen(!0,I(ne,n)),D.start(q,()=>{O.current=!0})}function j(e){if(C)return;v.current=!0,a(e),A(e.clientX,e.clientY,e.nativeEvent);let t=l(w.current);k.current?.abort();let n=new AbortController;k.current=n,t.addEventListener(`mouseup`,e=>{if(v.current=!1,!O.current)return;D.clear(),O.current=!1;let t=L(e);d(_.current,t)||b&&t&&ue(t)===b||p.current?.setOpen(!1,I(s,e))},{once:!0,signal:n.signal})}function M(){E.clear(),T.current=null}function N(e){if(C||(v.current=!1,e.touches.length!==1)){M();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};T.current=n,E.start(q,()=>{A(n.x,n.y,e.nativeEvent)})}function P(e){if(e.touches.length!==1)M();else if(E.isStarted()&&T.current){let t=e.touches[0],n=Math.abs(t.clientX-T.current.x),r=Math.abs(t.clientY-T.current.y);(n>10||r>10)&&M()}}return G.useEffect(()=>()=>{k.current?.abort()},[]),G.useEffect(()=>{function e(e){if(C)return;let t=L(e);(d(w.current,t)||d(m.current,t)||d(g.current,t))&&e.preventDefault()}let t=l(w.current);return te(t,`contextmenu`,e)},[g,C,m]),ee(`div`,e,{state:{open:S},ref:[w,t],props:[{onContextMenu:j,onTouchStart:N,onTouchMove:P,onTouchEnd:M,onTouchCancel:M,style:{WebkitTouchCallout:`none`}},c],stateAttributesMapping:f})}),J=B;function Y({children:e,...t}){return(0,K.jsx)(fe,{...t,children:(0,K.jsx)(u,{children:e})})}function X({ref:e,...t}){return(0,K.jsx)(pe,{ref:b(e),...t})}function Z({label:e,container:t,className:n,positionerClassName:r,side:a,align:o,sideOffset:s,alignOffset:l,anchor:u,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=c(u);return(0,K.jsx)(v,{container:x(t),children:(0,K.jsx)(J,{ref:g,className:E(`ui-menu__positioner`,r,h),side:a,align:o,sideOffset:s,alignOffset:l,anchor:u,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,K.jsx)(i,{"aria-label":e,className:E(`ui-menu`,_,n),...m})})})}var me={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},Q=oe({ja:{radio:`一つを選ぶ項目`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function he(){let n=C(Q),[r,i]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:i,children:[(0,K.jsx)(X,{style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:r?`var(--color-accent)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-sm)`,userSelect:`none`},children:n.here}),(0,K.jsxs)(Z,{children:[(0,K.jsxs)(e,{children:[(0,K.jsx)(A,{icon:t}),n.copy,(0,K.jsx)(w,{children:`⌘C`})]}),(0,K.jsxs)(e,{children:[(0,K.jsx)(A,{icon:H}),n.copyLink]}),(0,K.jsxs)(e,{disabled:!0,children:[(0,K.jsx)(A,{icon:U}),n.edit]})]})]})}function ge(){let e=C(Q),[t,n]=(0,G.useState)(`name`);return(0,K.jsxs)(Y,{children:[(0,K.jsx)(X,{render:(0,K.jsx)(P,{tone:`ghost`}),children:e.here}),(0,K.jsx)(Z,{children:(0,K.jsxs)(g,{children:[(0,K.jsx)(k,{children:e.sort}),(0,K.jsxs)(ie,{value:t,onValueChange:n,children:[(0,K.jsx)(R,{value:`name`,children:e.byName}),(0,K.jsx)(R,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=C(Q);return(0,K.jsxs)(j,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,K.jsx)($,{title:e.file1}),(0,K.jsx)($,{title:e.file2}),(0,K.jsx)($,{title:e.file3})]})}function $({title:n}){let r=C(Q),[i,a]=(0,G.useState)(!1),[o,s]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:a,children:[(0,K.jsx)(X,{render:(0,K.jsx)(se,{}),children:(0,K.jsxs)(re,{render:(0,K.jsx)(`div`,{}),style:{background:i?`var(--color-sunken)`:void 0,userSelect:`none`},children:[(0,K.jsx)(A,{icon:m,size:20}),(0,K.jsx)(`span`,{style:{flex:1,fontWeight:500},children:n}),o&&(0,K.jsx)(A,{icon:W})]})}),(0,K.jsxs)(Z,{label:r.actionsOf(n),children:[(0,K.jsxs)(e,{children:[(0,K.jsx)(A,{icon:U}),r.rename,(0,K.jsx)(w,{children:`F2`})]}),(0,K.jsxs)(e,{children:[(0,K.jsx)(A,{icon:t}),r.duplicate]}),(0,K.jsxs)(ae,{children:[(0,K.jsxs)(D,{children:[(0,K.jsx)(A,{icon:V}),r.move]}),(0,K.jsxs)(le,{children:[(0,K.jsx)(e,{children:r.meetings}),(0,K.jsx)(e,{children:r.planning}),(0,K.jsx)(e,{children:r.research})]})]}),(0,K.jsxs)(S,{checked:o,onCheckedChange:s,children:[(0,K.jsx)(A,{icon:W}),r.pin]}),(0,K.jsx)(M,{}),(0,K.jsxs)(e,{tone:`danger`,children:[(0,K.jsx)(A,{icon:de}),r.remove]})]})]})}function ve(){let e=C(Q);return(0,K.jsxs)(O,{children:[(0,K.jsx)(z,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-sm)",
          userSelect: "none",
        }}
      >
        ここを右クリック
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          コピー
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          リンクをコピー
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          編集
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-sm)",
          userSelect: "none",
        }}
      >
        在这里点右键
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          复制
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          复制链接
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          编辑
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-sm)",
          userSelect: "none",
        }}
      >
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          Copy
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          Copy link
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          Edit
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`},needs:[],title:e.area,note:e.areaNote,of:he}),(0,K.jsx)(z,{id:`radio-items`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        ここを右クリック
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>並び順</ContextMenuLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">名前順</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">日付順</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        在这里点右键
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>排序方式</ContextMenuLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">按日期</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Sort by</ContextMenuLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">Date</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`},needs:[`button`],title:e.radio,of:ge}),(0,K.jsx)(z,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="キックオフの議事録" />
      <FileRow title="来期の計画メモ" />
      <FileRow title="お客様インタビューのまとめ" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          style={{
            background: open ? "var(--color-sunken)" : undefined,
            userSelect: "none",
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`\${title}の操作\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          名前を変更
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          複製
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            移動
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>会議</ContextMenuItem>
            <ContextMenuItem>企画</ContextMenuItem>
            <ContextMenuItem>調査</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          上部に固定
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          削除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,zh:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="启动会纪要" />
      <FileRow title="下一季度计划备忘" />
      <FileRow title="客户访谈汇总" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          style={{
            background: open ? "var(--color-sunken)" : undefined,
            userSelect: "none",
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`\${title}的操作\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          重命名
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          创建副本
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            移动
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>会议</ContextMenuItem>
            <ContextMenuItem>策划</ContextMenuItem>
            <ContextMenuItem>调研</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          固定在顶部
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,en:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="Kick-off minutes" />
      <FileRow title="Plans for next quarter" />
      <FileRow title="Summary of customer interviews" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          style={{
            background: open ? "var(--color-sunken)" : undefined,
            userSelect: "none",
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`Actions for \${title}\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          Rename
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          Duplicate
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            Move
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Meetings</ContextMenuItem>
            <ContextMenuItem>Planning</ContextMenuItem>
            <ContextMenuItem>Research</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          Pin to the top
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`},needs:[`list`],title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,me as meta};