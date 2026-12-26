import{As as e,Bc as t,Bo as n,Cn as r,Dn as i,En as a,Gn as o,Gs as s,Jn as c,Kn as l,Ls as u,On as d,Tn as f,Uc as p,Uo as m,Vc as h,Vn as g,Wo as ee,Xn as _,Yn as te,Zn as ne,_s as v,bn as y,bs as b,d as x,ec as S,el as C,eo as w,fi as T,fs as re,g as E,gc as D,gn as O,h as k,hc as A,io as j,kn as M,l as N,ms as P,nc as F,no as ie,o as ae,qn as oe,ro as se,tc as I,tl as ce,ui as le,wn as L,ws as R,xn as z,yc as B,yn as V,zn as H}from"./index-Cvn0cXzT.js";import{t as U}from"./folder-input-BwEiL7Tz.js";import{t as W}from"./pencil-DU_Oi1Vd.js";import{t as G}from"./pin-CiHMMApE.js";import{t as ue}from"./trash-DKaoSa5L.js";var K=ce(C(),1),q=A();function de(e){let[t,r]=K.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),i=K.useRef(null),a=K.useRef(null),o=K.useRef(null),s=K.useRef(null),l=K.useRef(!0),u=K.useRef(null),d=n(),f=K.useMemo(()=>({anchor:t,setAnchor:r,actionsRef:o,backdropRef:i,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:l,initialCursorPointRef:u,rootId:d}),[t,d]);return(0,q.jsx)(c.Provider,{value:f,children:(0,q.jsx)(_.Provider,{value:void 0,children:(0,q.jsx)(g,{...e})})})}var J=500,fe=K.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{setAnchor:o,actionsRef:c,internalBackdropRef:l,backdropRef:u,positionerRef:d,allowMouseUpTriggerRef:f,initialCursorPointRef:p,rootId:h}=te(!1),{store:g}=ne(!1),_=g.useState(`open`),y=g.useState(`disabled`),x=K.useRef(null),C=K.useRef(null),w=v(),T=v(),E=K.useRef(!1),D=K.useRef(null);function O(e,t,n){let r=n.type.startsWith(`touch`);p.current={x:e,y:t},o({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),E.current=!1,c.current?.setOpen(!0,P(re,n)),T.start(J,()=>{E.current=!0})}function k(e){if(y)return;f.current=!0,m(e),O(e.clientX,e.clientY,e.nativeEvent);let t=F(x.current);D.current?.abort();let n=new AbortController;D.current=n,t.addEventListener(`mouseup`,e=>{if(f.current=!1,!E.current)return;T.clear(),E.current=!1;let t=I(e);S(d.current,t)||h&&t&&H(t)===h||c.current?.setOpen(!1,P(ee,e))},{once:!0,signal:n.signal})}function A(){w.clear(),C.current=null}function j(e){if(y||(f.current=!1,e.touches.length!==1)){A();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};C.current=n,w.start(J,()=>{O(n.x,n.y,e.nativeEvent)})}function M(e){if(e.touches.length!==1)A();else if(w.isStarted()&&C.current){let t=e.touches[0],n=Math.abs(t.clientX-C.current.x),r=Math.abs(t.clientY-C.current.y);(n>10||r>10)&&A()}}return K.useEffect(()=>()=>{D.current?.abort()},[]),K.useEffect(()=>{function e(e){if(y)return;let t=I(e);(S(x.current,t)||S(l.current,t)||S(u.current,t))&&e.preventDefault()}let t=F(x.current);return b(t,`contextmenu`,e)},[u,y,l]),B(`div`,e,{state:{open:_},ref:[x,t],props:[{onContextMenu:k,onTouchStart:j,onTouchMove:M,onTouchEnd:A,onTouchCancel:A,style:{WebkitTouchCallout:`none`}},a],stateAttributesMapping:s})}),pe=o;function Y({children:e,...t}){return(0,q.jsx)(de,{...t,children:(0,q.jsx)(w,{children:e})})}function X({ref:e,...t}){return(0,q.jsx)(fe,{ref:j(e),...t})}function Z({label:t,container:n,className:r,positionerClassName:i,side:a,align:o,sideOffset:s,alignOffset:c,anchor:u,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=ie(u);return(0,q.jsx)(l,{container:se(n),children:(0,q.jsx)(pe,{ref:g,className:D(`ui-menu__positioner`,i,h),side:a,align:o,sideOffset:s,alignOffset:c,anchor:u,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,q.jsx)(oe,{"aria-label":t,className:D(`ui-menu ui-chrome`,e,r),...m})})})}var me={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},Q=le({ja:{radio:`一つを選ぶ項目`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function he(){let e=T(Q),[n,r]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:r,children:[(0,q.jsx)(X,{className:`ui-chrome`,style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:n?`var(--color-accent)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e.here}),(0,q.jsxs)(Z,{children:[(0,q.jsxs)(y,{children:[(0,q.jsx)(R,{icon:p}),e.copy,(0,q.jsx)(a,{children:`⌘C`})]}),(0,q.jsxs)(y,{children:[(0,q.jsx)(R,{icon:t}),e.copyLink]}),(0,q.jsxs)(y,{disabled:!0,children:[(0,q.jsx)(R,{icon:W}),e.edit]})]})]})}function ge(){let e=T(Q),[t,n]=(0,K.useState)(`name`);return(0,q.jsxs)(Y,{children:[(0,q.jsx)(X,{render:(0,q.jsx)(u,{tone:`ghost`}),children:e.here}),(0,q.jsx)(Z,{children:(0,q.jsxs)(V,{children:[(0,q.jsx)(z,{children:e.sort}),(0,q.jsxs)(r,{value:t,onValueChange:n,children:[(0,q.jsx)(L,{value:`name`,children:e.byName}),(0,q.jsx)(L,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=T(Q);return(0,q.jsxs)(ae,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,q.jsx)($,{title:e.file1}),(0,q.jsx)($,{title:e.file2}),(0,q.jsx)($,{title:e.file3})]})}function $({title:e}){let t=T(Q),[n,r]=(0,K.useState)(!1),[o,s]=(0,K.useState)(!1);return(0,q.jsxs)(Y,{onOpenChange:r,children:[(0,q.jsx)(X,{render:(0,q.jsx)(N,{}),children:(0,q.jsxs)(x,{render:(0,q.jsx)(`div`,{}),className:`ui-chrome`,style:{background:n?`var(--color-sunken)`:void 0},children:[(0,q.jsx)(R,{icon:h,size:20}),(0,q.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),o&&(0,q.jsx)(R,{icon:G})]})}),(0,q.jsxs)(Z,{label:t.actionsOf(e),children:[(0,q.jsxs)(y,{children:[(0,q.jsx)(R,{icon:W}),t.rename,(0,q.jsx)(a,{children:`F2`})]}),(0,q.jsxs)(y,{children:[(0,q.jsx)(R,{icon:p}),t.duplicate]}),(0,q.jsxs)(i,{children:[(0,q.jsxs)(M,{children:[(0,q.jsx)(R,{icon:U}),t.move]}),(0,q.jsxs)(d,{children:[(0,q.jsx)(y,{children:t.meetings}),(0,q.jsx)(y,{children:t.planning}),(0,q.jsx)(y,{children:t.research})]})]}),(0,q.jsxs)(O,{checked:o,onCheckedChange:s,children:[(0,q.jsx)(R,{icon:G}),t.pin]}),(0,q.jsx)(f,{}),(0,q.jsxs)(y,{tone:`danger`,children:[(0,q.jsx)(R,{icon:ue}),t.remove]})]})]})}function ve(){let e=T(Q);return(0,q.jsxs)(E,{children:[(0,q.jsx)(k,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.area,note:e.areaNote,of:he}),(0,q.jsx)(k,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[`button`],packages:[]},title:e.radio,of:ge}),(0,q.jsx)(k,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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