import{Cn as e,Dc as t,Fn as n,Fo as r,Ga as i,Gn as a,Gs as o,Hc as s,Hn as c,Is as l,Ja as u,Kn as d,Ks as f,Ln as p,Po as m,Sn as h,Tn as g,Un as _,Vc as v,Vn as y,Wn as b,Ya as x,_n as S,as as C,cs as w,ds as T,hs as E,ii as D,jo as O,kc as k,ni as A,o as j,oc as M,pn as N,qa as P,qn as F,qs as I,rs as L,s as R,sc as z,uc as B,wn as V,xn as H,xs as U}from"./index-DhEqkKWZ.js";import{t as W}from"./folder-input-DkBklBKD.js";import{t as ee}from"./link-EX3lkBec.js";import{t as G}from"./pencil-Cy2RMyZF.js";import{t as K}from"./pin-B019fHHk.js";import{t as te}from"./trash-BhgzOXJe.js";var q=s(v(),1),J=M();function ne(e){let[t,n]=q.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=q.useRef(null),i=q.useRef(null),a=q.useRef(null),o=q.useRef(null),s=q.useRef(!0),c=q.useRef(null),l=O(),u=q.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:s,initialCursorPointRef:c,rootId:l}),[t,l]);return(0,J.jsx)(b.Provider,{value:u,children:(0,J.jsx)(d.Provider,{value:void 0,children:(0,J.jsx)(p,{...e})})})}var Y=500,re=q.forwardRef(function(e,t){let{render:i,className:s,style:c,...u}=e,{setAnchor:d,actionsRef:p,internalBackdropRef:h,backdropRef:g,positionerRef:_,allowMouseUpTriggerRef:v,initialCursorPointRef:y,rootId:b}=a(!1),{store:x}=F(!1),S=x.useState(`open`),E=x.useState(`disabled`),D=q.useRef(null),O=q.useRef(null),k=w(),A=w(),j=q.useRef(!1),M=q.useRef(null);function N(e,t,n){let r=n.type.startsWith(`touch`);y.current={x:e,y:t},d({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),j.current=!1,p.current?.setOpen(!0,C(L,n)),A.start(Y,()=>{j.current=!0})}function P(e){if(E)return;v.current=!0,m(e),N(e.clientX,e.clientY,e.nativeEvent);let t=I(D.current);M.current?.abort();let i=new AbortController;M.current=i,t.addEventListener(`mouseup`,e=>{if(v.current=!1,!j.current)return;A.clear(),j.current=!1;let t=f(e);o(_.current,t)||b&&t&&n(t)===b||p.current?.setOpen(!1,C(r,e))},{once:!0,signal:i.signal})}function R(){k.clear(),O.current=null}function z(e){if(E||(v.current=!1,e.touches.length!==1)){R();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};O.current=n,k.start(Y,()=>{N(n.x,n.y,e.nativeEvent)})}function V(e){if(e.touches.length!==1)R();else if(k.isStarted()&&O.current){let t=e.touches[0],n=Math.abs(t.clientX-O.current.x),r=Math.abs(t.clientY-O.current.y);(n>10||r>10)&&R()}}return q.useEffect(()=>()=>{M.current?.abort()},[]),q.useEffect(()=>{function e(e){if(E)return;let t=f(e);(o(D.current,t)||o(h.current,t)||o(g.current,t))&&e.preventDefault()}let t=I(D.current);return T(t,`contextmenu`,e)},[g,E,h]),B(`div`,e,{state:{open:S},ref:[D,t],props:[{onContextMenu:P,onTouchStart:z,onTouchMove:V,onTouchEnd:R,onTouchCancel:R,style:{WebkitTouchCallout:`none`}},u],stateAttributesMapping:l})}),ie=y;function X({children:e,...t}){return(0,J.jsx)(ne,{...t,children:(0,J.jsx)(i,{children:e})})}function Z({ref:e,...t}){return(0,J.jsx)(re,{ref:x(e),...t})}function Q({label:e,container:t,className:n,positionerClassName:r,side:i,align:a,sideOffset:o,alignOffset:s,anchor:l,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=P(l);return(0,J.jsx)(c,{container:u(t),children:(0,J.jsx)(ie,{ref:g,className:z(`ui-menu__positioner`,r,h),side:i,align:a,sideOffset:o,alignOffset:s,anchor:l,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,J.jsx)(_,{"aria-label":e,className:z(`ui-menu`,U,n),...m})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=A({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:n}){let r=D($),[i,a]=(0,q.useState)(!1);return(0,J.jsxs)(X,{children:[(0,J.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,J.jsx)(`li`,{}),children:[(0,J.jsx)(E,{icon:t,size:20}),(0,J.jsx)(`span`,{className:`pv-context-menu-row__title`,children:n}),i&&(0,J.jsx)(E,{icon:K})]}),(0,J.jsxs)(Q,{label:r.actionsOf(n),children:[(0,J.jsxs)(S,{children:[(0,J.jsx)(E,{icon:G}),r.rename,(0,J.jsx)(h,{children:`F2`})]}),(0,J.jsxs)(S,{children:[(0,J.jsx)(E,{icon:k}),r.duplicate]}),(0,J.jsxs)(e,{children:[(0,J.jsxs)(g,{children:[(0,J.jsx)(E,{icon:W}),r.move]}),(0,J.jsxs)(V,{children:[(0,J.jsx)(S,{children:r.meetings}),(0,J.jsx)(S,{children:r.planning}),(0,J.jsx)(S,{children:r.research})]})]}),(0,J.jsxs)(N,{checked:i,onCheckedChange:a,children:[(0,J.jsx)(E,{icon:K}),r.pin]}),(0,J.jsx)(H,{}),(0,J.jsxs)(S,{tone:`danger`,children:[(0,J.jsx)(E,{icon:te}),r.remove]})]})]})}function se(){let e=D($),t=[e.file1,e.file2,e.file3];return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(R,{title:e.area,note:e.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
</ContextMenu>`},children:(0,J.jsx)(j,{children:(0,J.jsxs)(X,{children:[(0,J.jsx)(Z,{className:`pv-context-menu-area`,children:e.here}),(0,J.jsxs)(Q,{children:[(0,J.jsxs)(S,{children:[(0,J.jsx)(E,{icon:k}),e.copy,(0,J.jsx)(h,{children:`⌘C`})]}),(0,J.jsxs)(S,{children:[(0,J.jsx)(E,{icon:ee}),e.copyLink]}),(0,J.jsxs)(S,{disabled:!0,children:[(0,J.jsx)(E,{icon:G}),e.edit]})]})]})})}),(0,J.jsx)(R,{title:e.scene,note:e.sceneNote,code:{ja:`import {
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