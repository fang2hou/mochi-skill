import{$a as e,$t as t,An as n,Bs as r,Dn as i,En as a,Fo as o,Gc as s,Kc as c,Ms as l,Nc as u,On as d,Qa as f,Qt as p,Ro as m,Tn as h,Ts as g,Xs as _,Ya as v,Ys as y,Yt as b,Za as x,Zs as S,an as C,bn as w,ci as T,cn as E,cr as D,dc as O,en as k,fs as A,hs as ee,i as j,in as M,jc as N,kn as P,l as F,ls as I,mc as te,nn as ne,oi as re,on as ie,rn as L,s as ae,sn as oe,sr as R,ss as se,uc as ce,vn as le,wn as ue,ys as z,zo as B}from"./index-DzGmfpB3.js";import{t as V}from"./folder-input-Ci6QQS9x.js";import{t as H}from"./link-DePZSVSN.js";import{t as U}from"./pencil-BAo9We5M.js";import{t as W}from"./pin-D9tZfsAK.js";import{t as de}from"./trash-9TgUwa_1.js";var G=c(s(),1),K=ce();function fe(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=G.useRef(null),a=G.useRef(null),s=G.useRef(null),c=G.useRef(null),l=G.useRef(!0),u=G.useRef(null),d=o(),f=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:s,backdropRef:r,internalBackdropRef:a,positionerRef:c,allowMouseUpTriggerRef:l,initialCursorPointRef:u,rootId:d}),[t,d]);return(0,K.jsx)(i.Provider,{value:f,children:(0,K.jsx)(P.Provider,{value:void 0,children:(0,K.jsx)(w,{...e})})})}var q=500,J=G.forwardRef(function(e,t){let{render:i,className:a,style:o,...s}=e,{setAnchor:c,actionsRef:l,internalBackdropRef:u,backdropRef:f,positionerRef:p,allowMouseUpTriggerRef:h,initialCursorPointRef:g,rootId:v}=d(!1),{store:b}=n(!1),x=b.useState(`open`),C=b.useState(`disabled`),w=G.useRef(null),T=G.useRef(null),E=A(),D=A(),O=G.useRef(!1),k=G.useRef(null);function j(e,t,n){let r=n.type.startsWith(`touch`);g.current={x:e,y:t},c({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),O.current=!1,l.current?.setOpen(!0,I(se,n)),D.start(q,()=>{O.current=!0})}function M(e){if(C)return;h.current=!0,m(e),j(e.clientX,e.clientY,e.nativeEvent);let t=S(w.current);k.current?.abort();let n=new AbortController;k.current=n,t.addEventListener(`mouseup`,e=>{if(h.current=!1,!O.current)return;D.clear(),O.current=!1;let t=_(e);y(p.current,t)||v&&t&&le(t)===v||l.current?.setOpen(!1,I(B,e))},{once:!0,signal:n.signal})}function N(){E.clear(),T.current=null}function P(e){if(C||(h.current=!1,e.touches.length!==1)){N();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};T.current=n,E.start(q,()=>{j(n.x,n.y,e.nativeEvent)})}function F(e){if(e.touches.length!==1)N();else if(E.isStarted()&&T.current){let t=e.touches[0],n=Math.abs(t.clientX-T.current.x),r=Math.abs(t.clientY-T.current.y);(n>10||r>10)&&N()}}return G.useEffect(()=>()=>{k.current?.abort()},[]),G.useEffect(()=>{function e(e){if(C)return;let t=_(e);(y(w.current,t)||y(u.current,t)||y(f.current,t))&&e.preventDefault()}let t=S(w.current);return ee(t,`contextmenu`,e)},[f,C,u]),te(`div`,e,{state:{open:x},ref:[w,t],props:[{onContextMenu:M,onTouchStart:P,onTouchMove:F,onTouchEnd:N,onTouchCancel:N,style:{WebkitTouchCallout:`none`}},s],stateAttributesMapping:r})}),pe=ue;function Y({children:e,...t}){return(0,K.jsx)(fe,{...t,children:(0,K.jsx)(v,{children:e})})}function X({ref:t,...n}){return(0,K.jsx)(J,{ref:e(t),...n})}function Z({label:e,container:t,className:n,positionerClassName:r,side:i,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u=12,collisionBoundary:d,collisionAvoidance:p,...m}){let[_,v]=x(l);return(0,K.jsx)(h,{container:f(t),children:(0,K.jsx)(pe,{ref:v,className:O(`ui-menu__positioner`,r,_),side:i,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u,collisionBoundary:d,collisionAvoidance:p,children:(0,K.jsx)(a,{"aria-label":e,className:O(`ui-menu`,g,n),...m})})})}var me={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},Q=re({ja:{radio:`一つを選ぶ項目`,sort:`並び順`,byName:`名前順`,byDate:`日付順`,area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{radio:`单选项`,sort:`排序方式`,byName:`按名称`,byDate:`按日期`,area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{radio:`Radio items`,sort:`Sort by`,byName:`Name`,byDate:`Date`,area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function he(){let e=T(Q),[n,r]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:r,children:[(0,K.jsx)(X,{style:{display:`grid`,placeItems:`center`,width:420,maxWidth:`100%`,height:140,border:`1px dashed var(--color-border-strong)`,borderColor:n?`var(--color-accent)`:void 0,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`,color:`var(--color-text-3)`,fontSize:`var(--text-sm)`,userSelect:`none`},children:e.here}),(0,K.jsxs)(Z,{children:[(0,K.jsxs)(t,{children:[(0,K.jsx)(z,{icon:u}),e.copy,(0,K.jsx)(C,{children:`⌘C`})]}),(0,K.jsxs)(t,{children:[(0,K.jsx)(z,{icon:H}),e.copyLink]}),(0,K.jsxs)(t,{disabled:!0,children:[(0,K.jsx)(z,{icon:U}),e.edit]})]})]})}function ge(){let e=T(Q),[t,n]=(0,G.useState)(`name`);return(0,K.jsxs)(Y,{children:[(0,K.jsx)(X,{render:(0,K.jsx)(l,{tone:`ghost`}),children:e.here}),(0,K.jsx)(Z,{children:(0,K.jsxs)(p,{children:[(0,K.jsx)(k,{children:e.sort}),(0,K.jsxs)(ne,{value:t,onValueChange:n,children:[(0,K.jsx)(L,{value:`name`,children:e.byName}),(0,K.jsx)(L,{value:`date`,children:e.byDate})]})]})})]})}function _e(){let e=T(Q);return(0,K.jsxs)(j,{size:`compact`,style:{width:420,maxWidth:`100%`,padding:`var(--space-2)`,border:`1px solid var(--color-border)`,borderRadius:`var(--radius-button-group)`,cornerShape:`squircle`},children:[(0,K.jsx)($,{title:e.file1}),(0,K.jsx)($,{title:e.file2}),(0,K.jsx)($,{title:e.file3})]})}function $({title:e}){let n=T(Q),[r,i]=(0,G.useState)(!1),[a,o]=(0,G.useState)(!1);return(0,K.jsxs)(Y,{onOpenChange:i,children:[(0,K.jsx)(X,{render:(0,K.jsx)(ae,{}),children:(0,K.jsxs)(F,{render:(0,K.jsx)(`div`,{}),style:{background:r?`var(--color-sunken)`:void 0,userSelect:`none`},children:[(0,K.jsx)(z,{icon:N,size:20}),(0,K.jsx)(`span`,{style:{flex:1,fontWeight:500},children:e}),a&&(0,K.jsx)(z,{icon:W})]})}),(0,K.jsxs)(Z,{label:n.actionsOf(e),children:[(0,K.jsxs)(t,{children:[(0,K.jsx)(z,{icon:U}),n.rename,(0,K.jsx)(C,{children:`F2`})]}),(0,K.jsxs)(t,{children:[(0,K.jsx)(z,{icon:u}),n.duplicate]}),(0,K.jsxs)(ie,{children:[(0,K.jsxs)(E,{children:[(0,K.jsx)(z,{icon:V}),n.move]}),(0,K.jsxs)(oe,{children:[(0,K.jsx)(t,{children:n.meetings}),(0,K.jsx)(t,{children:n.planning}),(0,K.jsx)(t,{children:n.research})]})]}),(0,K.jsxs)(b,{checked:a,onCheckedChange:o,children:[(0,K.jsx)(z,{icon:W}),n.pin]}),(0,K.jsx)(M,{}),(0,K.jsxs)(t,{tone:`danger`,children:[(0,K.jsx)(z,{icon:de}),n.remove]})]})]})}function ve(){let e=T(Q);return(0,K.jsxs)(D,{children:[(0,K.jsx)(R,{id:`basic`,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
}`},needs:[],title:e.area,note:e.areaNote,of:he}),(0,K.jsx)(R,{id:`radio-items`,code:{ja:`import { useState } from "react";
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
}`},needs:[`button`],title:e.radio,of:ge}),(0,K.jsx)(R,{id:`file-list`,code:{ja:`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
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
      <ContextMenuContent label={\`\${title}\\u306E\\u64CD\\u4F5C\`}>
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
      <ContextMenuContent label={\`\${title}\\u7684\\u64CD\\u4F5C\`}>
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