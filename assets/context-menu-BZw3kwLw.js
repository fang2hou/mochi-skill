import{$s as e,Ba as t,Bn as n,Bs as r,Do as i,Ha as a,Hn as o,Mc as s,Mn as c,Nc as l,Oo as u,Pn as d,Qo as f,Ra as p,Rn as m,Rs as h,Sc as g,Sn as _,Un as v,Va as y,Vn as b,Wn as ee,Xo as te,Yr as x,Zr as S,bc as C,bn as w,cs as T,ec as E,hs as D,is as O,ks as k,mn as A,o as j,rc as M,s as N,ts as P,un as F,vn as I,wo as L,xn as R,yn as z,zn as B,zs as V}from"./index-BK9kha4O.js";import{t as H}from"./folder-input-B_KL9GYN.js";import{t as U}from"./link-BZg2vr-B.js";import{t as W}from"./pencil-BtiHxxpi.js";import{t as G}from"./pin-C4gyUWO3.js";import{t as K}from"./trash-H0wmwjgy.js";var q=l(s(),1),J=e();function ne(e){let[t,n]=q.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=q.useRef(null),i=q.useRef(null),a=q.useRef(null),o=q.useRef(null),s=q.useRef(!0),c=q.useRef(null),l=L(),u=q.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:s,initialCursorPointRef:c,rootId:l}),[t,l]);return(0,J.jsx)(b.Provider,{value:u,children:(0,J.jsx)(v.Provider,{value:void 0,children:(0,J.jsx)(d,{...e})})})}var Y=500,re=q.forwardRef(function(e,t){let{render:n,className:a,style:s,...l}=e,{setAnchor:d,actionsRef:p,internalBackdropRef:m,backdropRef:g,positionerRef:_,allowMouseUpTriggerRef:v,initialCursorPointRef:y,rootId:b}=o(!1),{store:x}=ee(!1),S=x.useState(`open`),C=x.useState(`disabled`),w=q.useRef(null),T=q.useRef(null),E=P(),D=P(),A=q.useRef(!1),j=q.useRef(null);function N(e,t,n){let r=n.type.startsWith(`touch`);y.current={x:e,y:t},d({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),A.current=!1,p.current?.setOpen(!0,f(te,n)),D.start(Y,()=>{A.current=!0})}function F(e){if(C)return;v.current=!0,i(e),N(e.clientX,e.clientY,e.nativeEvent);let t=r(w.current);j.current?.abort();let n=new AbortController;j.current=n,t.addEventListener(`mouseup`,e=>{if(v.current=!1,!A.current)return;D.clear(),A.current=!1;let t=V(e);h(_.current,t)||b&&t&&c(t)===b||p.current?.setOpen(!1,f(u,e))},{once:!0,signal:n.signal})}function I(){E.clear(),T.current=null}function L(e){if(C||(v.current=!1,e.touches.length!==1)){I();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};T.current=n,E.start(Y,()=>{N(n.x,n.y,e.nativeEvent)})}function R(e){if(e.touches.length!==1)I();else if(E.isStarted()&&T.current){let t=e.touches[0],n=Math.abs(t.clientX-T.current.x),r=Math.abs(t.clientY-T.current.y);(n>10||r>10)&&I()}}return q.useEffect(()=>()=>{j.current?.abort()},[]),q.useEffect(()=>{function e(e){if(C)return;let t=V(e);(h(w.current,t)||h(m.current,t)||h(g.current,t))&&e.preventDefault()}let t=r(w.current);return O(t,`contextmenu`,e)},[g,C,m]),M(`div`,e,{state:{open:S},ref:[w,t],props:[{onContextMenu:F,onTouchStart:L,onTouchMove:R,onTouchEnd:I,onTouchCancel:I,style:{WebkitTouchCallout:`none`}},l],stateAttributesMapping:k})}),ie=m;function X({children:e,...t}){return(0,J.jsx)(ne,{...t,children:(0,J.jsx)(p,{children:e})})}function Z({ref:e,...t}){return(0,J.jsx)(re,{ref:a(e),...t})}function Q({label:e,container:r,className:i,positionerClassName:a,side:o,align:s,sideOffset:c,alignOffset:l,anchor:u,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=t(u);return(0,J.jsx)(B,{container:y(r),children:(0,J.jsx)(ie,{ref:g,className:E(`ui-menu__positioner`,a,h),side:o,align:s,sideOffset:c,alignOffset:l,anchor:u,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,J.jsx)(n,{"aria-label":e,className:E(`ui-menu`,D,i),...m})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=x({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:e}){let t=S($),[n,r]=(0,q.useState)(!1);return(0,J.jsxs)(X,{children:[(0,J.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,J.jsx)(`li`,{}),children:[(0,J.jsx)(T,{icon:C,size:20}),(0,J.jsx)(`span`,{className:`pv-context-menu-row__title`,children:e}),n&&(0,J.jsx)(T,{icon:G})]}),(0,J.jsxs)(Q,{label:t.actionsOf(e),children:[(0,J.jsxs)(A,{children:[(0,J.jsx)(T,{icon:W}),t.rename,(0,J.jsx)(z,{children:`F2`})]}),(0,J.jsxs)(A,{children:[(0,J.jsx)(T,{icon:g}),t.duplicate]}),(0,J.jsxs)(w,{children:[(0,J.jsxs)(_,{children:[(0,J.jsx)(T,{icon:H}),t.move]}),(0,J.jsxs)(R,{children:[(0,J.jsx)(A,{children:t.meetings}),(0,J.jsx)(A,{children:t.planning}),(0,J.jsx)(A,{children:t.research})]})]}),(0,J.jsxs)(F,{checked:n,onCheckedChange:r,children:[(0,J.jsx)(T,{icon:G}),t.pin]}),(0,J.jsx)(I,{}),(0,J.jsxs)(A,{tone:`danger`,children:[(0,J.jsx)(T,{icon:K}),t.remove]})]})]})}function se(){let e=S($),t=[e.file1,e.file2,e.file3];return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(N,{title:e.area,note:e.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
</ContextMenu>`},children:(0,J.jsx)(j,{children:(0,J.jsxs)(X,{children:[(0,J.jsx)(Z,{className:`pv-context-menu-area`,children:e.here}),(0,J.jsxs)(Q,{children:[(0,J.jsxs)(A,{children:[(0,J.jsx)(T,{icon:g}),e.copy,(0,J.jsx)(z,{children:`⌘C`})]}),(0,J.jsxs)(A,{children:[(0,J.jsx)(T,{icon:U}),e.copyLink]}),(0,J.jsxs)(A,{disabled:!0,children:[(0,J.jsx)(T,{icon:W}),e.edit]})]})]})})}),(0,J.jsx)(N,{title:e.scene,note:e.sceneNote,code:{ja:`import {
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
</ul>`},children:(0,J.jsx)(`ul`,{className:`pv-context-menu-list`,children:t.map(e=>(0,J.jsx)(oe,{title:e},e))})})]})}export{se as default,ae as meta};