import{Cn as e,Ec as t,Fn as n,Ga as r,Gn as i,Hn as a,Hs as o,Ka as s,Kn as c,Lc as l,Ln as u,Mo as d,No as f,Ns as p,Rc as m,Sn as h,Tn as g,Ua as _,Un as v,Us as y,Vn as b,Wn as x,Ws as S,_n as C,ei as w,ic as T,ko as E,ls as D,ni as O,o as k,os as A,pn as j,ps as M,qa as N,qn as P,rc as F,rs as I,s as L,sc as ee,ts as te,wc as R,wn as z,xn as B,ys as V}from"./index-D3EcfAKz.js";import{t as ne}from"./folder-input-B_WNnAEA.js";import{t as re}from"./link-CXMy2fhu.js";import{t as H}from"./pencil-UnlEo4Ys.js";import{t as U}from"./pin-BjjP48vI.js";import{t as W}from"./trash-Bp3v3qpB.js";var G=m(l(),1),K=F();function q(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=G.useRef(null),i=G.useRef(null),a=G.useRef(null),o=G.useRef(null),s=G.useRef(!0),l=G.useRef(null),d=E(),f=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:s,initialCursorPointRef:l,rootId:d}),[t,d]);return(0,K.jsx)(x.Provider,{value:f,children:(0,K.jsx)(c.Provider,{value:void 0,children:(0,K.jsx)(u,{...e})})})}var J=500,Y=G.forwardRef(function(e,t){let{render:r,className:a,style:s,...c}=e,{setAnchor:l,actionsRef:u,internalBackdropRef:m,backdropRef:h,positionerRef:g,allowMouseUpTriggerRef:_,initialCursorPointRef:v,rootId:b}=i(!1),{store:x}=P(!1),C=x.useState(`open`),w=x.useState(`disabled`),T=G.useRef(null),E=G.useRef(null),O=A(),k=A(),j=G.useRef(!1),M=G.useRef(null);function N(e,t,n){let r=n.type.startsWith(`touch`);v.current={x:e,y:t},l({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),j.current=!1,u.current?.setOpen(!0,I(te,n)),k.start(J,()=>{j.current=!0})}function F(e){if(w)return;_.current=!0,d(e),N(e.clientX,e.clientY,e.nativeEvent);let t=S(T.current);M.current?.abort();let r=new AbortController;M.current=r,t.addEventListener(`mouseup`,e=>{if(_.current=!1,!j.current)return;k.clear(),j.current=!1;let t=y(e);o(g.current,t)||b&&t&&n(t)===b||u.current?.setOpen(!1,I(f,e))},{once:!0,signal:r.signal})}function L(){O.clear(),E.current=null}function R(e){if(w||(_.current=!1,e.touches.length!==1)){L();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};E.current=n,O.start(J,()=>{N(n.x,n.y,e.nativeEvent)})}function z(e){if(e.touches.length!==1)L();else if(O.isStarted()&&E.current){let t=e.touches[0],n=Math.abs(t.clientX-E.current.x),r=Math.abs(t.clientY-E.current.y);(n>10||r>10)&&L()}}return G.useEffect(()=>()=>{M.current?.abort()},[]),G.useEffect(()=>{function e(e){if(w)return;let t=y(e);(o(T.current,t)||o(m.current,t)||o(h.current,t))&&e.preventDefault()}let t=S(T.current);return D(t,`contextmenu`,e)},[h,w,m]),ee(`div`,e,{state:{open:C},ref:[T,t],props:[{onContextMenu:F,onTouchStart:R,onTouchMove:z,onTouchEnd:L,onTouchCancel:L,style:{WebkitTouchCallout:`none`}},c],stateAttributesMapping:p})}),ie=b;function X({children:e,...t}){return(0,K.jsx)(q,{...t,children:(0,K.jsx)(_,{children:e})})}function Z({ref:e,...t}){return(0,K.jsx)(Y,{ref:N(e),...t})}function Q({label:e,container:t,className:n,positionerClassName:i,side:o,align:c,sideOffset:l,alignOffset:u,anchor:d,collisionPadding:f=12,collisionBoundary:p,collisionAvoidance:m,...h}){let[g,_]=r(d);return(0,K.jsx)(a,{container:s(t),children:(0,K.jsx)(ie,{ref:_,className:T(`ui-menu__positioner`,i,g),side:o,align:c,sideOffset:l,alignOffset:u,anchor:d,collisionPadding:f,collisionBoundary:p,collisionAvoidance:m,children:(0,K.jsx)(v,{"aria-label":e,className:T(`ui-menu`,V,n),...h})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=w({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:n}){let r=O($),[i,a]=(0,G.useState)(!1);return(0,K.jsxs)(X,{children:[(0,K.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,K.jsx)(`li`,{}),children:[(0,K.jsx)(M,{icon:R,size:20}),(0,K.jsx)(`span`,{className:`pv-context-menu-row__title`,children:n}),i&&(0,K.jsx)(M,{icon:U})]}),(0,K.jsxs)(Q,{label:r.actionsOf(n),children:[(0,K.jsxs)(C,{children:[(0,K.jsx)(M,{icon:H}),r.rename,(0,K.jsx)(h,{children:`F2`})]}),(0,K.jsxs)(C,{children:[(0,K.jsx)(M,{icon:t}),r.duplicate]}),(0,K.jsxs)(e,{children:[(0,K.jsxs)(g,{children:[(0,K.jsx)(M,{icon:ne}),r.move]}),(0,K.jsxs)(z,{children:[(0,K.jsx)(C,{children:r.meetings}),(0,K.jsx)(C,{children:r.planning}),(0,K.jsx)(C,{children:r.research})]})]}),(0,K.jsxs)(j,{checked:i,onCheckedChange:a,children:[(0,K.jsx)(M,{icon:U}),r.pin]}),(0,K.jsx)(B,{}),(0,K.jsxs)(C,{tone:`danger`,children:[(0,K.jsx)(M,{icon:W}),r.remove]})]})]})}function se(){let e=O($),n=[e.file1,e.file2,e.file3];return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(L,{title:e.area,note:e.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
</ContextMenu>`},children:(0,K.jsx)(k,{children:(0,K.jsxs)(X,{children:[(0,K.jsx)(Z,{className:`pv-context-menu-area`,children:e.here}),(0,K.jsxs)(Q,{children:[(0,K.jsxs)(C,{children:[(0,K.jsx)(M,{icon:t}),e.copy,(0,K.jsx)(h,{children:`⌘C`})]}),(0,K.jsxs)(C,{children:[(0,K.jsx)(M,{icon:re}),e.copyLink]}),(0,K.jsxs)(C,{disabled:!0,children:[(0,K.jsx)(M,{icon:H}),e.edit]})]})]})})}),(0,K.jsx)(L,{title:e.scene,note:e.sceneNote,code:{ja:`import {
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
</ul>`},children:(0,K.jsx)(`ul`,{className:`pv-context-menu-list`,children:n.map(e=>(0,K.jsx)(oe,{title:e},e))})})]})}export{se as default,ae as meta};