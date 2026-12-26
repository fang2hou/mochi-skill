import{$a as e,$t as t,An as n,Bs as r,Dn as i,En as a,Fo as o,Gc as s,Kc as c,Nc as l,On as u,Qa as d,Ro as f,Tn as p,Ts as m,Xs as h,Ya as g,Ys as _,Yt as v,Za as y,Zs as b,an as x,bn as S,ci as C,cn as w,dc as T,fs as E,hs as D,in as O,jc as k,kn as A,ls as j,mc as M,mr as N,oi as P,on as F,pr as I,sn as L,ss as R,uc as z,vn as B,wn as V,ys as H,zo as U}from"./index-xfvUetMA.js";import{t as W}from"./folder-input-SEzHeKDn.js";import{t as ee}from"./link-sLoQicSP.js";import{t as G}from"./pencil-D4p5tBm2.js";import{t as K}from"./pin-Dc9q7j0S.js";import{t as te}from"./trash-Wz27dcSB.js";var q=c(s(),1),J=z();function ne(e){let[t,n]=q.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=q.useRef(null),a=q.useRef(null),s=q.useRef(null),c=q.useRef(null),l=q.useRef(!0),u=q.useRef(null),d=o(),f=q.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:s,backdropRef:r,internalBackdropRef:a,positionerRef:c,allowMouseUpTriggerRef:l,initialCursorPointRef:u,rootId:d}),[t,d]);return(0,J.jsx)(i.Provider,{value:f,children:(0,J.jsx)(A.Provider,{value:void 0,children:(0,J.jsx)(S,{...e})})})}var Y=500,re=q.forwardRef(function(e,t){let{render:i,className:a,style:o,...s}=e,{setAnchor:c,actionsRef:l,internalBackdropRef:d,backdropRef:p,positionerRef:m,allowMouseUpTriggerRef:g,initialCursorPointRef:v,rootId:y}=u(!1),{store:x}=n(!1),S=x.useState(`open`),C=x.useState(`disabled`),w=q.useRef(null),T=q.useRef(null),O=E(),k=E(),A=q.useRef(!1),N=q.useRef(null);function P(e,t,n){let r=n.type.startsWith(`touch`);v.current={x:e,y:t},c({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),A.current=!1,l.current?.setOpen(!0,j(R,n)),k.start(Y,()=>{A.current=!0})}function F(e){if(C)return;g.current=!0,f(e),P(e.clientX,e.clientY,e.nativeEvent);let t=b(w.current);N.current?.abort();let n=new AbortController;N.current=n,t.addEventListener(`mouseup`,e=>{if(g.current=!1,!A.current)return;k.clear(),A.current=!1;let t=h(e);_(m.current,t)||y&&t&&B(t)===y||l.current?.setOpen(!1,j(U,e))},{once:!0,signal:n.signal})}function I(){O.clear(),T.current=null}function L(e){if(C||(g.current=!1,e.touches.length!==1)){I();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};T.current=n,O.start(Y,()=>{P(n.x,n.y,e.nativeEvent)})}function z(e){if(e.touches.length!==1)I();else if(O.isStarted()&&T.current){let t=e.touches[0],n=Math.abs(t.clientX-T.current.x),r=Math.abs(t.clientY-T.current.y);(n>10||r>10)&&I()}}return q.useEffect(()=>()=>{N.current?.abort()},[]),q.useEffect(()=>{function e(e){if(C)return;let t=h(e);(_(w.current,t)||_(d.current,t)||_(p.current,t))&&e.preventDefault()}let t=b(w.current);return D(t,`contextmenu`,e)},[p,C,d]),M(`div`,e,{state:{open:S},ref:[w,t],props:[{onContextMenu:F,onTouchStart:L,onTouchMove:z,onTouchEnd:I,onTouchCancel:I,style:{WebkitTouchCallout:`none`}},s],stateAttributesMapping:r})}),ie=V;function X({children:e,...t}){return(0,J.jsx)(ne,{...t,children:(0,J.jsx)(g,{children:e})})}function Z({ref:t,...n}){return(0,J.jsx)(re,{ref:e(t),...n})}function Q({label:e,container:t,className:n,positionerClassName:r,side:i,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u=12,collisionBoundary:f,collisionAvoidance:h,...g}){let[_,v]=y(l);return(0,J.jsx)(p,{container:d(t),children:(0,J.jsx)(ie,{ref:v,className:T(`ui-menu__positioner`,r,_),side:i,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u,collisionBoundary:f,collisionAvoidance:h,children:(0,J.jsx)(a,{"aria-label":e,className:T(`ui-menu`,m,n),...g})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=P({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:e}){let n=C($),[r,i]=(0,q.useState)(!1);return(0,J.jsxs)(X,{children:[(0,J.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,J.jsx)(`li`,{}),children:[(0,J.jsx)(H,{icon:k,size:20}),(0,J.jsx)(`span`,{className:`pv-context-menu-row__title`,children:e}),r&&(0,J.jsx)(H,{icon:K})]}),(0,J.jsxs)(Q,{label:n.actionsOf(e),children:[(0,J.jsxs)(t,{children:[(0,J.jsx)(H,{icon:G}),n.rename,(0,J.jsx)(x,{children:`F2`})]}),(0,J.jsxs)(t,{children:[(0,J.jsx)(H,{icon:l}),n.duplicate]}),(0,J.jsxs)(F,{children:[(0,J.jsxs)(w,{children:[(0,J.jsx)(H,{icon:W}),n.move]}),(0,J.jsxs)(L,{children:[(0,J.jsx)(t,{children:n.meetings}),(0,J.jsx)(t,{children:n.planning}),(0,J.jsx)(t,{children:n.research})]})]}),(0,J.jsxs)(v,{checked:r,onCheckedChange:i,children:[(0,J.jsx)(H,{icon:K}),n.pin]}),(0,J.jsx)(O,{}),(0,J.jsxs)(t,{tone:`danger`,children:[(0,J.jsx)(H,{icon:te}),n.remove]})]})]})}function se(){let e=C($),n=[e.file1,e.file2,e.file3];return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(N,{title:e.area,note:e.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

<ContextMenu>
  <ContextMenuTrigger>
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
</ContextMenu>`,zh:`import { Copy, Link, Pencil } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

<ContextMenu>
  <ContextMenuTrigger>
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
</ContextMenu>`,en:`import { Copy, Link, Pencil } from "lucide-react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

<ContextMenu>
  <ContextMenuTrigger>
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
</ContextMenu>`},children:(0,J.jsx)(I,{children:(0,J.jsxs)(X,{children:[(0,J.jsx)(Z,{className:`pv-context-menu-area`,children:e.here}),(0,J.jsxs)(Q,{children:[(0,J.jsxs)(t,{children:[(0,J.jsx)(H,{icon:l}),e.copy,(0,J.jsx)(x,{children:`⌘C`})]}),(0,J.jsxs)(t,{children:[(0,J.jsx)(H,{icon:ee}),e.copyLink]}),(0,J.jsxs)(t,{disabled:!0,children:[(0,J.jsx)(H,{icon:G}),e.edit]})]})]})})}),(0,J.jsx)(N,{title:e.scene,note:e.sceneNote,code:{ja:`import {
  Copy,
  FileText,
  FolderInput,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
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

function FileRow({ title }: { readonly title: string }) {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<li />}>
        <Icon icon={FileText} size={20} />
        <span>{title}</span>
        {pinned && <Icon icon={Pin} />}
      </ContextMenuTrigger>
      <ContextMenuContent label={(title) => \`\${title}\\u306E\\u64CD\\u4F5C\`(title)}>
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
}

const files = ["キックオフの議事録", "来期の計画メモ", "お客様インタビューのまとめ"] as const;

<ul>
  {files.map((title) => (
    <FileRow key={title} title={title} />
  ))}
</ul>`,zh:`import {
  Copy,
  FileText,
  FolderInput,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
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

function FileRow({ title }: { readonly title: string }) {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<li />}>
        <Icon icon={FileText} size={20} />
        <span>{title}</span>
        {pinned && <Icon icon={Pin} />}
      </ContextMenuTrigger>
      <ContextMenuContent label={(title) => \`\${title}\\u7684\\u64CD\\u4F5C\`(title)}>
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
}

const files = ["启动会纪要", "下一季度计划备忘", "客户访谈汇总"] as const;

<ul>
  {files.map((title) => (
    <FileRow key={title} title={title} />
  ))}
</ul>`,en:`import {
  Copy,
  FileText,
  FolderInput,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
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

function FileRow({ title }: { readonly title: string }) {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<li />}>
        <Icon icon={FileText} size={20} />
        <span>{title}</span>
        {pinned && <Icon icon={Pin} />}
      </ContextMenuTrigger>
      <ContextMenuContent label={(title) => \`Actions for \${title}\`(title)}>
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
}

const files = ["Kick-off minutes", "Plans for next quarter", "Summary of customer interviews"] as const;

<ul>
  {files.map((title) => (
    <FileRow key={title} title={title} />
  ))}
</ul>`},children:(0,J.jsx)(`ul`,{className:`pv-context-menu-list`,children:n.map(e=>(0,J.jsx)(oe,{title:e},e))})})]})}export{se as default,ae as meta};