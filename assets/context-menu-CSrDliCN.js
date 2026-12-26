import{$o as e,An as t,As as n,Bn as r,Dn as i,Ds as a,En as o,Hn as s,Jn as c,Kn as l,Ls as u,Mc as d,Ns as f,Oc as p,On as m,Qn as h,Sn as g,Tn as _,Ts as ee,Us as v,Xn as te,Xs as y,Yn as b,Zn as x,_n as S,_o as C,ai as w,bn as T,d as E,g as D,gl as O,go as k,h as A,hc as j,hl as M,ho as N,ic as ne,il as P,kc as F,kn as re,l as ie,mc as I,nl as L,ns as ae,o as oe,pc as R,po as se,qn as ce,rs as le,si as z,tl as ue,wn as B,xn as V}from"./index-CP-9kgOF.js";import{t as H}from"./folder-input-D8LEhtP1.js";import{t as U}from"./pencil-BiE7PpeK.js";import{t as W}from"./pin-D-xYBA3q.js";import{t as de}from"./trash-BQnY4fyx.js";var G=O(M(),1),K=p();function fe(t){let[n,r]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),i=G.useRef(null),a=G.useRef(null),o=G.useRef(null),c=G.useRef(null),l=G.useRef(!0),u=G.useRef(null),d=e(),f=G.useMemo(()=>({anchor:n,setAnchor:r,actionsRef:o,backdropRef:i,internalBackdropRef:a,positionerRef:c,allowMouseUpTriggerRef:l,initialCursorPointRef:u,rootId:d}),[n,d]);return(0,K.jsx)(b.Provider,{value:f,children:(0,K.jsx)(x.Provider,{value:void 0,children:(0,K.jsx)(s,{...t})})})}var q=500,pe=G.forwardRef(function(e,t){let{render:i,className:o,style:s,...c}=e,{setAnchor:l,actionsRef:u,internalBackdropRef:p,backdropRef:m,positionerRef:g,allowMouseUpTriggerRef:_,initialCursorPointRef:v,rootId:y}=te(!1),{store:b}=h(!1),x=b.useState(`open`),S=b.useState(`disabled`),C=G.useRef(null),w=G.useRef(null),T=n(),E=n(),D=G.useRef(!1),O=G.useRef(null);function k(e,t,n){let r=n.type.startsWith(`touch`);v.current={x:e,y:t},l({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),D.current=!1,u.current?.setOpen(!0,a(ee,n)),E.start(q,()=>{D.current=!0})}function A(e){if(S)return;_.current=!0,ae(e),k(e.clientX,e.clientY,e.nativeEvent);let t=j(C.current);O.current?.abort();let n=new AbortController;O.current=n,t.addEventListener(`mouseup`,e=>{if(_.current=!1,!D.current)return;E.clear(),D.current=!1;let t=I(e);R(g.current,t)||y&&t&&r(t)===y||u.current?.setOpen(!1,a(le,e))},{once:!0,signal:n.signal})}function M(){T.clear(),w.current=null}function N(e){if(S||(_.current=!1,e.touches.length!==1)){M();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};w.current=n,T.start(q,()=>{k(n.x,n.y,e.nativeEvent)})}function P(e){if(e.touches.length!==1)M();else if(T.isStarted()&&w.current){let t=e.touches[0],n=Math.abs(t.clientX-w.current.x),r=Math.abs(t.clientY-w.current.y);(n>10||r>10)&&M()}}return G.useEffect(()=>()=>{O.current?.abort()},[]),G.useEffect(()=>{function e(e){if(S)return;let t=I(e);(R(C.current,t)||R(p.current,t)||R(m.current,t))&&e.preventDefault()}let t=j(C.current);return f(t,`contextmenu`,e)},[m,S,p]),d(`div`,e,{state:{open:x},ref:[C,t],props:[{onContextMenu:A,onTouchStart:N,onTouchMove:P,onTouchEnd:M,onTouchCancel:M,style:{WebkitTouchCallout:`none`}},c],stateAttributesMapping:ne})}),me=l;function J({children:e,...t}){return(0,K.jsx)(fe,{...t,children:(0,K.jsx)(se,{children:e})})}function Y({ref:e,...t}){return(0,K.jsx)(pe,{ref:C(e),...t})}function X({label:e,container:t,className:n,positionerClassName:r,side:i,align:a,sideOffset:o,alignOffset:s,anchor:l,collisionPadding:u=12,collisionBoundary:d,collisionAvoidance:f,...p}){let[m,h]=N(l);return(0,K.jsx)(ce,{container:k(t),children:(0,K.jsx)(me,{ref:h,className:F(`ui-menu__positioner`,r,m),side:i,align:a,sideOffset:o,alignOffset:s,anchor:l,collisionPadding:u,collisionBoundary:d,collisionAvoidance:f,children:(0,K.jsx)(c,{"aria-label":e,className:F(`ui-menu ui-chrome`,v,n),...p})})})}var he={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},Z=w({ja:{radio:`一つを選ぶ項目`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function Q(){let e=z(Z),[t,n]=(0,G.useState)(!1);return(0,K.jsxs)(J,{onOpenChange:n,children:[(0,K.jsx)(Y,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:t?`var(--color-accent)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e.here}),(0,K.jsxs)(X,{children:[(0,K.jsxs)(V,{children:[(0,K.jsx)(u,{icon:P}),e.copy,(0,K.jsx)(i,{children:`⌘C`})]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(u,{icon:ue}),e.copyLink]}),(0,K.jsxs)(V,{disabled:!0,children:[(0,K.jsx)(u,{icon:U}),e.edit]})]})]})}function ge(){let e=z(Z),[t,n]=(0,G.useState)(`name`);return(0,K.jsxs)(J,{children:[(0,K.jsx)(Y,{render:(0,K.jsx)(y,{tone:`ghost`}),children:e.here}),(0,K.jsx)(X,{children:(0,K.jsxs)(T,{children:[(0,K.jsx)(g,{children:e.sort}),(0,K.jsxs)(B,{value:t,onValueChange:n,children:[(0,K.jsx)(_,{value:`name`,children:e.byName}),(0,K.jsx)(_,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=z(Z);return(0,K.jsxs)(oe,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,K.jsx)($,{title:e.file1}),(0,K.jsx)($,{title:e.file2}),(0,K.jsx)($,{title:e.file3})]})}function $({title:e}){let n=z(Z),[r,a]=(0,G.useState)(!1),[s,c]=(0,G.useState)(!1);return(0,K.jsxs)(J,{onOpenChange:a,children:[(0,K.jsx)(Y,{render:(0,K.jsx)(ie,{}),children:(0,K.jsxs)(E,{render:(0,K.jsx)(`div`,{}),className:`ui-chrome`,style:{background:r?`var(--color-sunken)`:void 0},children:[(0,K.jsx)(u,{icon:L,size:20}),(0,K.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),s&&(0,K.jsx)(u,{icon:W})]})}),(0,K.jsxs)(X,{label:n.actionsOf(e),children:[(0,K.jsxs)(V,{children:[(0,K.jsx)(u,{icon:U}),n.rename,(0,K.jsx)(i,{children:`F2`})]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(u,{icon:P}),n.duplicate]}),(0,K.jsxs)(m,{children:[(0,K.jsxs)(t,{children:[(0,K.jsx)(u,{icon:H}),n.move]}),(0,K.jsxs)(re,{children:[(0,K.jsx)(V,{children:n.meetings}),(0,K.jsx)(V,{children:n.planning}),(0,K.jsx)(V,{children:n.research})]})]}),(0,K.jsxs)(S,{checked:s,onCheckedChange:c,children:[(0,K.jsx)(u,{icon:W}),n.pin]}),(0,K.jsx)(o,{}),(0,K.jsxs)(V,{tone:`danger`,children:[(0,K.jsx)(u,{icon:de}),n.remove]})]})]})}function ve(){let e=z(Z);return(0,K.jsxs)(D,{children:[(0,K.jsx)(A,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
        className="ui-chrome"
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
        className="ui-chrome"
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
        className="ui-chrome"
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
}`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:Q}),(0,K.jsx)(A,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,K.jsx)(A,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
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
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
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
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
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
}`},needs:{parts:[`list`],packages:[]},title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,he as meta};