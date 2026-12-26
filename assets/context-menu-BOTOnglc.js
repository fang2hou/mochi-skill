import{$r as e,Cn as t,Ec as n,En as r,Ga as i,Gn as a,Ha as o,Hn as s,Hs as c,Ic as l,In as u,Jn as d,Ka as f,Kn as p,Lc as m,Mo as h,Ns as g,Oo as _,Rn as v,Sn as y,Tn as b,Un as x,Us as S,Wa as C,Wn as w,Ws as T,as as E,cs as D,es as O,fs as k,ic as A,jo as ee,mn as j,ns as M,o as N,qn as P,rc as F,s as I,sc as L,ti as R,vn as z,wc as B,wn as V,ys as H}from"./index-Ceqs20oN.js";import{t as U}from"./folder-input-w85mv8o-.js";import{t as W}from"./link-xWy4ffqu.js";import{t as G}from"./pencil-DHFee5D4.js";import{t as K}from"./pin-DBRvRBmi.js";import{t as te}from"./trash-YKaST9HN.js";var q=m(l(),1),J=F();function ne(e){let[t,n]=q.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=q.useRef(null),i=q.useRef(null),o=q.useRef(null),s=q.useRef(null),c=q.useRef(!0),l=q.useRef(null),u=_(),d=q.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:r,internalBackdropRef:i,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,J.jsx)(a.Provider,{value:d,children:(0,J.jsx)(P.Provider,{value:void 0,children:(0,J.jsx)(v,{...e})})})}var Y=500,re=q.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{setAnchor:o,actionsRef:s,internalBackdropRef:l,backdropRef:f,positionerRef:m,allowMouseUpTriggerRef:_,initialCursorPointRef:v,rootId:y}=p(!1),{store:b}=d(!1),x=b.useState(`open`),C=b.useState(`disabled`),w=q.useRef(null),k=q.useRef(null),A=E(),j=E(),N=q.useRef(!1),P=q.useRef(null);function F(e,t,n){let r=n.type.startsWith(`touch`);v.current={x:e,y:t},o({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),N.current=!1,s.current?.setOpen(!0,M(O,n)),j.start(Y,()=>{N.current=!0})}function I(e){if(C)return;_.current=!0,ee(e),F(e.clientX,e.clientY,e.nativeEvent);let t=T(w.current);P.current?.abort();let n=new AbortController;P.current=n,t.addEventListener(`mouseup`,e=>{if(_.current=!1,!N.current)return;j.clear(),N.current=!1;let t=S(e);c(m.current,t)||y&&t&&u(t)===y||s.current?.setOpen(!1,M(h,e))},{once:!0,signal:n.signal})}function R(){A.clear(),k.current=null}function z(e){if(C||(_.current=!1,e.touches.length!==1)){R();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};k.current=n,A.start(Y,()=>{F(n.x,n.y,e.nativeEvent)})}function B(e){if(e.touches.length!==1)R();else if(A.isStarted()&&k.current){let t=e.touches[0],n=Math.abs(t.clientX-k.current.x),r=Math.abs(t.clientY-k.current.y);(n>10||r>10)&&R()}}return q.useEffect(()=>()=>{P.current?.abort()},[]),q.useEffect(()=>{function e(e){if(C)return;let t=S(e);(c(w.current,t)||c(l.current,t)||c(f.current,t))&&e.preventDefault()}let t=T(w.current);return D(t,`contextmenu`,e)},[f,C,l]),L(`div`,e,{state:{open:x},ref:[w,t],props:[{onContextMenu:I,onTouchStart:z,onTouchMove:B,onTouchEnd:R,onTouchCancel:R,style:{WebkitTouchCallout:`none`}},a],stateAttributesMapping:g})}),ie=s;function X({children:e,...t}){return(0,J.jsx)(ne,{...t,children:(0,J.jsx)(o,{children:e})})}function Z({ref:e,...t}){return(0,J.jsx)(re,{ref:f(e),...t})}function Q({label:e,container:t,className:n,positionerClassName:r,side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u=12,collisionBoundary:d,collisionAvoidance:f,...p}){let[m,h]=C(l);return(0,J.jsx)(x,{container:i(t),children:(0,J.jsx)(ie,{ref:h,className:A(`ui-menu__positioner`,r,m),side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:u,collisionBoundary:d,collisionAvoidance:f,children:(0,J.jsx)(w,{"aria-label":e,className:A(`ui-menu`,H,n),...p})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=e({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:e}){let i=R($),[a,o]=(0,q.useState)(!1);return(0,J.jsxs)(X,{children:[(0,J.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,J.jsx)(`li`,{}),children:[(0,J.jsx)(k,{icon:B,size:20}),(0,J.jsx)(`span`,{className:`pv-context-menu-row__title`,children:e}),a&&(0,J.jsx)(k,{icon:K})]}),(0,J.jsxs)(Q,{label:i.actionsOf(e),children:[(0,J.jsxs)(z,{children:[(0,J.jsx)(k,{icon:G}),i.rename,(0,J.jsx)(t,{children:`F2`})]}),(0,J.jsxs)(z,{children:[(0,J.jsx)(k,{icon:n}),i.duplicate]}),(0,J.jsxs)(V,{children:[(0,J.jsxs)(r,{children:[(0,J.jsx)(k,{icon:U}),i.move]}),(0,J.jsxs)(b,{children:[(0,J.jsx)(z,{children:i.meetings}),(0,J.jsx)(z,{children:i.planning}),(0,J.jsx)(z,{children:i.research})]})]}),(0,J.jsxs)(j,{checked:a,onCheckedChange:o,children:[(0,J.jsx)(k,{icon:K}),i.pin]}),(0,J.jsx)(y,{}),(0,J.jsxs)(z,{tone:`danger`,children:[(0,J.jsx)(k,{icon:te}),i.remove]})]})]})}function se(){let e=R($),r=[e.file1,e.file2,e.file3];return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(I,{title:e.area,note:e.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
</ContextMenu>`},children:(0,J.jsx)(N,{children:(0,J.jsxs)(X,{children:[(0,J.jsx)(Z,{className:`pv-context-menu-area`,children:e.here}),(0,J.jsxs)(Q,{children:[(0,J.jsxs)(z,{children:[(0,J.jsx)(k,{icon:n}),e.copy,(0,J.jsx)(t,{children:`⌘C`})]}),(0,J.jsxs)(z,{children:[(0,J.jsx)(k,{icon:W}),e.copyLink]}),(0,J.jsxs)(z,{disabled:!0,children:[(0,J.jsx)(k,{icon:G}),e.edit]})]})]})})}),(0,J.jsx)(I,{title:e.scene,note:e.sceneNote,code:{ja:`import {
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
</ul>`},children:(0,J.jsx)(`ul`,{className:`pv-context-menu-list`,children:r.map(e=>(0,J.jsx)(oe,{title:e},e))})})]})}export{se as default,ae as meta};