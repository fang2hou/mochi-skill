import{An as e,Bn as t,Dn as n,En as r,Hn as i,Ic as a,Jn as o,Kn as s,Ls as c,Mc as l,Nc as u,On as d,Ps as f,Qn as p,Sl as m,Sn as h,Tn as g,Vs as _,Xn as ee,Yn as v,Zc as y,Zn as b,_c as x,_n as S,_o as C,ai as w,bn as T,bo as E,cc as te,cl as D,d as O,ec as k,g as A,h as j,js as M,kn as N,ks as ne,l as P,o as re,ol as ie,os as ae,qn as F,qs as oe,rs as se,si as I,ss as ce,ul as L,vc as R,wn as z,xl as le,xn as B,xo as V,yc as H,yo as U}from"./index-BUsSEMs5.js";import{t as ue}from"./folder-input-WKT37cmH.js";import{t as W}from"./pencil-C0sQ7UEW.js";import{t as G}from"./pin-B1gaYe3y.js";var K=m(le(),1),q=l();function de(e){let[t,n]=K.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=K.useRef(null),a=K.useRef(null),o=K.useRef(null),s=K.useRef(null),c=K.useRef(!0),l=K.useRef(null),u=se(),d=K.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:r,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,q.jsx)(v.Provider,{value:d,children:(0,q.jsx)(b.Provider,{value:void 0,children:(0,q.jsx)(i,{...e})})})}var J=500,fe=K.forwardRef(function(e,n){let{render:r,className:i,style:o,...s}=e,{setAnchor:l,actionsRef:u,internalBackdropRef:d,backdropRef:m,positionerRef:h,allowMouseUpTriggerRef:g,initialCursorPointRef:_,rootId:v}=ee(!1),{store:y}=p(!1),b=y.useState(`open`),S=y.useState(`disabled`),C=K.useRef(null),w=K.useRef(null),T=f(),E=f(),D=K.useRef(!1),O=K.useRef(null);function k(e,t,n){let r=n.type.startsWith(`touch`);_.current={x:e,y:t},l({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),D.current=!1,u.current?.setOpen(!0,M(ne,n)),E.start(J,()=>{D.current=!0})}function A(e){if(S)return;g.current=!0,ae(e),k(e.clientX,e.clientY,e.nativeEvent);let n=H(C.current);O.current?.abort();let r=new AbortController;O.current=r,n.addEventListener(`mouseup`,e=>{if(g.current=!1,!D.current)return;E.clear(),D.current=!1;let n=R(e);x(h.current,n)||v&&n&&t(n)===v||u.current?.setOpen(!1,M(ce,e))},{once:!0,signal:r.signal})}function j(){T.clear(),w.current=null}function N(e){if(S||(g.current=!1,e.touches.length!==1)){j();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};w.current=n,T.start(J,()=>{k(n.x,n.y,e.nativeEvent)})}function P(e){if(e.touches.length!==1)j();else if(T.isStarted()&&w.current){let t=e.touches[0],n=Math.abs(t.clientX-w.current.x),r=Math.abs(t.clientY-w.current.y);(n>10||r>10)&&j()}}return K.useEffect(()=>()=>{O.current?.abort()},[]),K.useEffect(()=>{function e(e){if(S)return;let t=R(e);(x(C.current,t)||x(d.current,t)||x(m.current,t))&&e.preventDefault()}let t=H(C.current);return c(t,`contextmenu`,e)},[m,S,d]),a(`div`,e,{state:{open:b},ref:[C,n],props:[{onContextMenu:A,onTouchStart:N,onTouchMove:P,onTouchEnd:j,onTouchCancel:j,style:{WebkitTouchCallout:`none`}},s],stateAttributesMapping:te})}),pe=s;function Y({children:e,...t}){return(0,q.jsx)(de,{...t,children:(0,q.jsx)(C,{children:e})})}function X({ref:e,...t}){return(0,q.jsx)(fe,{ref:V(e),...t})}function Z({label:e,container:t,className:n,positionerClassName:r,side:i,align:a,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=U(l);return(0,q.jsx)(F,{container:E(t),children:(0,q.jsx)(pe,{ref:g,className:u(`ui-menu__positioner`,r,h),side:i,align:a,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,q.jsx)(o,{"aria-label":e,className:u(`ui-menu ui-chrome`,oe,n),...m})})})}var me={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},Q=w({ja:{radio:`一つを選ぶ項目`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function he(){let e=I(Q),[t,r]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:r,children:[(0,q.jsx)(X,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:t?`var(--color-accent)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e.here}),(0,q.jsxs)(Z,{children:[(0,q.jsxs)(B,{children:[(0,q.jsx)(_,{icon:L}),e.copy,(0,q.jsx)(n,{children:`⌘C`})]}),(0,q.jsxs)(B,{children:[(0,q.jsx)(_,{icon:ie}),e.copyLink]}),(0,q.jsxs)(B,{disabled:!0,children:[(0,q.jsx)(_,{icon:W}),e.edit]})]})]})}function ge(){let e=I(Q),[t,n]=(0,K.useState)(`name`);return(0,q.jsxs)(Y,{children:[(0,q.jsx)(X,{render:(0,q.jsx)(k,{tone:`ghost`}),children:e.here}),(0,q.jsx)(Z,{children:(0,q.jsxs)(T,{children:[(0,q.jsx)(h,{children:e.sort}),(0,q.jsxs)(z,{value:t,onValueChange:n,children:[(0,q.jsx)(g,{value:`name`,children:e.byName}),(0,q.jsx)(g,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=I(Q);return(0,q.jsxs)(re,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,q.jsx)($,{title:e.file1}),(0,q.jsx)($,{title:e.file2}),(0,q.jsx)($,{title:e.file3})]})}function $({title:t}){let i=I(Q),[a,o]=(0,K.useState)(!1),[s,c]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:o,children:[(0,q.jsx)(X,{render:(0,q.jsx)(P,{}),children:(0,q.jsxs)(O,{render:(0,q.jsx)(`div`,{}),className:`ui-chrome`,style:{background:a?`var(--color-sunken)`:void 0},children:[(0,q.jsx)(_,{icon:D,size:20}),(0,q.jsx)(`span`,{style:{flex:1,fontWeight:500},children:t}),s&&(0,q.jsx)(_,{icon:G})]})}),(0,q.jsxs)(Z,{label:i.actionsOf(t),children:[(0,q.jsxs)(B,{children:[(0,q.jsx)(_,{icon:W}),i.rename,(0,q.jsx)(n,{children:`F2`})]}),(0,q.jsxs)(B,{children:[(0,q.jsx)(_,{icon:L}),i.duplicate]}),(0,q.jsxs)(d,{children:[(0,q.jsxs)(e,{children:[(0,q.jsx)(_,{icon:ue}),i.move]}),(0,q.jsxs)(N,{children:[(0,q.jsx)(B,{children:i.meetings}),(0,q.jsx)(B,{children:i.planning}),(0,q.jsx)(B,{children:i.research})]})]}),(0,q.jsxs)(S,{checked:s,onCheckedChange:c,children:[(0,q.jsx)(_,{icon:G}),i.pin]}),(0,q.jsx)(r,{}),(0,q.jsxs)(B,{tone:`danger`,children:[(0,q.jsx)(_,{icon:y}),i.remove]})]})]})}function ve(){let e=I(Q);return(0,q.jsxs)(A,{children:[(0,q.jsx)(j,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,q.jsx)(j,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,q.jsx)(j,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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
}`},needs:{parts:[`list`],packages:[]},title:e.scene,note:e.sceneNote,of:_e})]})}export{ve as default,me as meta};