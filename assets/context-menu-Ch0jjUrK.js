import{Cn as e,Ec as t,En as n,Ga as r,Gn as i,Hn as a,Hs as o,Ic as s,In as c,Jn as l,Ka as u,Kn as d,Lc as f,Mo as p,No as m,Ns as h,Rn as g,Sn as _,Tn as v,Ua as y,Un as b,Us as x,Wn as S,Ws as C,ei as w,ic as T,ko as E,ls as ee,mn as D,ni as O,o as k,os as A,ps as j,qa as M,qn as N,rc as P,rs as F,s as I,sc as L,ts as te,vn as R,wc as z,wn as B,ys as V}from"./index-tch2V-rW.js";import{t as H}from"./folder-input-DumIEenc.js";import{t as ne}from"./link-B4v9F6pR.js";import{t as U}from"./pencil-BozWSfZ8.js";import{t as W}from"./pin-DNWAxRhf.js";import{t as re}from"./trash-DlqWOwOv.js";var G=f(s(),1),K=P();function q(e){let[t,n]=G.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=G.useRef(null),a=G.useRef(null),o=G.useRef(null),s=G.useRef(null),c=G.useRef(!0),l=G.useRef(null),u=E(),d=G.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:o,backdropRef:r,internalBackdropRef:a,positionerRef:s,allowMouseUpTriggerRef:c,initialCursorPointRef:l,rootId:u}),[t,u]);return(0,K.jsx)(i.Provider,{value:d,children:(0,K.jsx)(N.Provider,{value:void 0,children:(0,K.jsx)(g,{...e})})})}var J=500,Y=G.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{setAnchor:s,actionsRef:u,internalBackdropRef:f,backdropRef:g,positionerRef:_,allowMouseUpTriggerRef:v,initialCursorPointRef:y,rootId:b}=d(!1),{store:S}=l(!1),w=S.useState(`open`),T=S.useState(`disabled`),E=G.useRef(null),D=G.useRef(null),O=A(),k=A(),j=G.useRef(!1),M=G.useRef(null);function N(e,t,n){let r=n.type.startsWith(`touch`);y.current={x:e,y:t},s({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),j.current=!1,u.current?.setOpen(!0,F(te,n)),k.start(J,()=>{j.current=!0})}function P(e){if(T)return;v.current=!0,p(e),N(e.clientX,e.clientY,e.nativeEvent);let t=C(E.current);M.current?.abort();let n=new AbortController;M.current=n,t.addEventListener(`mouseup`,e=>{if(v.current=!1,!j.current)return;k.clear(),j.current=!1;let t=x(e);o(_.current,t)||b&&t&&c(t)===b||u.current?.setOpen(!1,F(m,e))},{once:!0,signal:n.signal})}function I(){O.clear(),D.current=null}function R(e){if(T||(v.current=!1,e.touches.length!==1)){I();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};D.current=n,O.start(J,()=>{N(n.x,n.y,e.nativeEvent)})}function z(e){if(e.touches.length!==1)I();else if(O.isStarted()&&D.current){let t=e.touches[0],n=Math.abs(t.clientX-D.current.x),r=Math.abs(t.clientY-D.current.y);(n>10||r>10)&&I()}}return G.useEffect(()=>()=>{M.current?.abort()},[]),G.useEffect(()=>{function e(e){if(T)return;let t=x(e);(o(E.current,t)||o(f.current,t)||o(g.current,t))&&e.preventDefault()}let t=C(E.current);return ee(t,`contextmenu`,e)},[g,T,f]),L(`div`,e,{state:{open:w},ref:[E,t],props:[{onContextMenu:P,onTouchStart:R,onTouchMove:z,onTouchEnd:I,onTouchCancel:I,style:{WebkitTouchCallout:`none`}},a],stateAttributesMapping:h})}),ie=a;function X({children:e,...t}){return(0,K.jsx)(q,{...t,children:(0,K.jsx)(y,{children:e})})}function Z({ref:e,...t}){return(0,K.jsx)(Y,{ref:M(e),...t})}function Q({label:e,container:t,className:n,positionerClassName:i,side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:d=12,collisionBoundary:f,collisionAvoidance:p,...m}){let[h,g]=r(l);return(0,K.jsx)(b,{container:u(t),children:(0,K.jsx)(ie,{ref:g,className:T(`ui-menu__positioner`,i,h),side:a,align:o,sideOffset:s,alignOffset:c,anchor:l,collisionPadding:d,collisionBoundary:f,collisionAvoidance:p,children:(0,K.jsx)(S,{"aria-label":e,className:T(`ui-menu`,V,n),...m})})})}var ae={title:{ja:`コンテキストメニュー`,zh:`右键菜单`,en:`Context menu`},group:`overlays`,order:7},$=w({ja:{area:`範囲で開く`,areaNote:`右クリックか、タッチ画面では長押しで開きます。`,here:`ここを右クリック`,copy:`コピー`,copyLink:`リンクをコピー`,edit:`編集`,scene:`ファイルの一覧`,sceneNote:`行ごとに自分のメニューがあります。`,file1:`キックオフの議事録`,file2:`来期の計画メモ`,file3:`お客様インタビューのまとめ`,actionsOf:e=>`${e}の操作`,rename:`名前を変更`,duplicate:`複製`,move:`移動`,meetings:`会議`,planning:`企画`,research:`調査`,pin:`上部に固定`,remove:`削除`},zh:{area:`区域`,areaNote:`右键打开，触屏上长按打开。`,here:`在这里点右键`,copy:`复制`,copyLink:`复制链接`,edit:`编辑`,scene:`文件列表`,sceneNote:`列表的每一行都有自己的菜单。`,file1:`启动会纪要`,file2:`下一季度计划备忘`,file3:`客户访谈汇总`,actionsOf:e=>`${e}的操作`,rename:`重命名`,duplicate:`创建副本`,move:`移动`,meetings:`会议`,planning:`策划`,research:`调研`,pin:`固定在顶部`,remove:`删除`},en:{area:`On an area`,areaNote:`Opens on a right click, or a long press on a touch screen.`,here:`Right-click here`,copy:`Copy`,copyLink:`Copy link`,edit:`Edit`,scene:`A list of files`,sceneNote:`Every row has a menu of its own.`,file1:`Kick-off minutes`,file2:`Plans for next quarter`,file3:`Summary of customer interviews`,actionsOf:e=>`Actions for ${e}`,rename:`Rename`,duplicate:`Duplicate`,move:`Move`,meetings:`Meetings`,planning:`Planning`,research:`Research`,pin:`Pin to the top`,remove:`Delete`}});function oe({title:r}){let i=O($),[a,o]=(0,G.useState)(!1);return(0,K.jsxs)(X,{children:[(0,K.jsxs)(Z,{className:`pv-context-menu-row`,render:(0,K.jsx)(`li`,{}),children:[(0,K.jsx)(j,{icon:z,size:20}),(0,K.jsx)(`span`,{className:`pv-context-menu-row__title`,children:r}),a&&(0,K.jsx)(j,{icon:W})]}),(0,K.jsxs)(Q,{label:i.actionsOf(r),children:[(0,K.jsxs)(R,{children:[(0,K.jsx)(j,{icon:U}),i.rename,(0,K.jsx)(e,{children:`F2`})]}),(0,K.jsxs)(R,{children:[(0,K.jsx)(j,{icon:t}),i.duplicate]}),(0,K.jsxs)(B,{children:[(0,K.jsxs)(n,{children:[(0,K.jsx)(j,{icon:H}),i.move]}),(0,K.jsxs)(v,{children:[(0,K.jsx)(R,{children:i.meetings}),(0,K.jsx)(R,{children:i.planning}),(0,K.jsx)(R,{children:i.research})]})]}),(0,K.jsxs)(D,{checked:a,onCheckedChange:o,children:[(0,K.jsx)(j,{icon:W}),i.pin]}),(0,K.jsx)(_,{}),(0,K.jsxs)(R,{tone:`danger`,children:[(0,K.jsx)(j,{icon:re}),i.remove]})]})]})}function se(){let n=O($),r=[n.file1,n.file2,n.file3];return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(I,{title:n.area,note:n.areaNote,code:{ja:`import { Copy, Link, Pencil } from "lucide-react";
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
</ContextMenu>`},children:(0,K.jsx)(k,{children:(0,K.jsxs)(X,{children:[(0,K.jsx)(Z,{className:`pv-context-menu-area`,children:n.here}),(0,K.jsxs)(Q,{children:[(0,K.jsxs)(R,{children:[(0,K.jsx)(j,{icon:t}),n.copy,(0,K.jsx)(e,{children:`⌘C`})]}),(0,K.jsxs)(R,{children:[(0,K.jsx)(j,{icon:ne}),n.copyLink]}),(0,K.jsxs)(R,{disabled:!0,children:[(0,K.jsx)(j,{icon:U}),n.edit]})]})]})})}),(0,K.jsx)(I,{title:n.scene,note:n.sceneNote,code:{ja:`import {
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
</ul>`},children:(0,K.jsx)(`ul`,{className:`pv-context-menu-list`,children:r.map(e=>(0,K.jsx)(oe,{title:e},e))})})]})}export{se as default,ae as meta};