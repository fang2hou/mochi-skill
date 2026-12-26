import{t as e}from"./letter-b-DfqDCeRr.js";import{$t as t,Gc as n,Ha as r,Jt as i,Kc as a,Ms as o,Ns as s,Uc as c,Wa as l,Xa as u,Zt as d,ci as f,dc as p,ln as m,mr as h,oi as g,pr as _,uc as v,ys as y}from"./index-D9v0Er-k.js";import{t as b}from"./trash-CXcvdFM7.js";/* empty css               */var x={name:`highlighter`,size:24,node:[[`path`,{d:`m9 11-6 6v3h9l3-3`,key:`1a3l36`}],[`path`,{d:`m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4`,key:`14a9rk`}]]};x.node;var S=c(x),C={name:`message-square`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]};C.node;var w=c(C),T=a(n(),1),E=v(),D=e=>e!==null&&`nodeType`in e;function O(e){if(e!==null)return D(e)?e:e.contextElement??void 0}function k(e){let t=O(e);return t?.closest(`dialog[open]`)??u(t)}function A(e,t){return D(e)&&t!==null&&`nodeType`in t&&e.contains(t)}function j({open:e,anchor:t,onClose:n,children:i,className:a,id:o,role:s,label:c,placement:u=`bottom-start`,gap:d=6,holdsDraft:f=!1,takesFocus:m=!1,holdSide:h=!1,container:g}){let _=(0,T.useRef)(null),v=(0,T.useRef)(!1);(0,T.useEffect)(()=>{e&&(v.current=!1)},[e]);let[y=`bottom`,b=`center`]=u.split(`-`);return(0,E.jsx)(r,{open:e,onOpenChange:(e,r)=>{if(e)return;let i=r.reason===`outside-press`;r.reason===`focus-out`||i&&(f||A(t.current,r.event.target))?r.cancel():(v.current=i,n())},children:(0,E.jsx)(l,{ref:_,id:o,role:s??`dialog`,"aria-label":c,className:p(`ui-floating-panel`,a),container:g??k(t.current),anchor:()=>t.current,side:y,align:b,sideOffset:d,holdSide:h,initialFocus:m?_:!1,finalFocus:()=>{if(v.current)return!1;let e=t.current;return!D(e)||e},children:i})})}var M={title:{ja:`フローティングパネル`,zh:`浮动面板`,en:`Floating panel`},group:`overlays`,order:4},N=g({ja:{app:`アプリ側で開く`,appNote:`開くかどうかと位置はアプリが決めます。Escape で閉じると、フォーカスは元のボタンに戻ります。`,draft:`書きかけを守る`,draftNote:`外側をクリックしても閉じず、入力した内容は失われません。`,menu:`メニューから開く`,menuNote:`フォーカスはボタンに戻らず、パネルの中へ移ります。`,text:`文字の位置に開く`,textNote:`文字を選ぶと、選んだ範囲の上に現れます。`,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,which:`3月の定例会議`,cancel:`キャンセル`,removeIt:`削除する`,saveTemplate:`ひな形として保存`,templateName:`ひな形の名前`,weekly:`週次の定例`,giveUp:`やめる`,save:`保存する`,actions:`操作`,addComment:`コメントを付ける`,comment:`コメント`,commentText:`メニューから開いても、フォーカスはこの面に移ります。`,passage:`見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。文字を選ぶと、その位置に道具が出ます。`,chosen:`選んだ文字`,bold:`太字`,marker:`マーカー`},zh:{app:`由应用控制`,appNote:`是否打开、停在哪里都由应用决定。按 Escape 关闭后，焦点回到原来的按钮。`,draft:`保留草稿`,draftNote:`点击外面不会关闭，输入的内容不会丢。`,menu:`从菜单打开`,menuNote:`焦点进入面板，而不是回到按钮。`,text:`文字位置`,textNote:`选中文字，面板出现在选区上方。`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,which:`3 月例会`,cancel:`取消`,removeIt:`删除`,saveTemplate:`存为模板`,templateName:`模板名称`,weekly:`每周例会`,giveUp:`放弃`,save:`保存`,actions:`操作`,addComment:`添加评论`,comment:`评论`,commentText:`从菜单打开时，焦点也会移到这个面板。`,passage:`报价按 40 名用户、合同一年重新制作。4 月第二周开始上线，头两周只在销售部使用。选中文字，工具就会出现在那里。`,chosen:`选中的文字`,bold:`粗体`,marker:`荧光笔`},en:{app:`Opened by the app`,appNote:`The app decides when it opens and where. Escape closes it and hands the focus back.`,draft:`Keeping a draft`,draftNote:`A click outside does not close it, so nothing you typed is lost.`,menu:`Opened from a menu`,menuNote:`The focus goes into the panel, not back to the button.`,text:`At a piece of text`,textNote:`Select some text and the panel appears above it.`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,which:`The March meeting`,cancel:`Cancel`,removeIt:`Delete`,saveTemplate:`Save as template`,templateName:`Name of the template`,weekly:`Weekly meeting`,giveUp:`Never mind`,save:`Save`,actions:`Actions`,addComment:`Add a comment`,comment:`Comment`,commentText:`Opened from a menu, it still takes the focus.`,passage:`The quote will be redone for 40 users and a one-year contract. We go live in the second week of April; for the first two weeks only Sales will use it. Select some text and the tools appear there.`,chosen:`Selected text`,bold:`Bold`,marker:`Highlight`}});function P(){let e=f(N),[t,n]=(0,T.useState)(!1),r=(0,T.useRef)(null);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(o,{ref:r,tone:`danger-soft`,leading:(0,E.jsx)(y,{icon:b}),"aria-expanded":t,onClick:()=>n(!t),children:e.remove}),(0,E.jsxs)(j,{open:t,anchor:r,onClose:()=>n(!1),label:e.removeTitle,className:`pv-floating-panel`,children:[(0,E.jsx)(`strong`,{children:e.removeTitle}),(0,E.jsx)(`span`,{className:`pv-overlay-note`,children:e.which}),(0,E.jsxs)(`div`,{className:`pv-floating-panel__actions`,children:[(0,E.jsx)(o,{tone:`ghost`,size:`small`,autoFocus:!0,onClick:()=>n(!1),children:e.cancel}),(0,E.jsx)(o,{tone:`danger`,size:`small`,onClick:()=>n(!1),children:e.removeIt})]})]})]})}function F(){let e=f(N),[t,n]=(0,T.useState)(!1),[r,i]=(0,T.useState)(``),a=(0,T.useRef)(null);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(o,{ref:a,tone:`secondary`,"aria-expanded":t,onClick:()=>n(!t),children:e.saveTemplate}),(0,E.jsxs)(j,{open:t,anchor:a,onClose:()=>n(!1),label:e.saveTemplate,placement:`top-start`,holdsDraft:!0,className:`pv-floating-panel`,children:[(0,E.jsxs)(`label`,{className:`pv-overlay-field`,children:[(0,E.jsx)(`span`,{className:`pv-overlay-field__label`,children:e.templateName}),(0,E.jsx)(`input`,{className:`pv-overlay-input`,value:r,placeholder:e.weekly,autoFocus:!0,onChange:e=>i(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`pv-floating-panel__actions`,children:[(0,E.jsx)(o,{tone:`ghost`,size:`small`,onClick:()=>n(!1),children:e.giveUp}),(0,E.jsx)(o,{tone:`primary`,size:`small`,disabled:r.trim()===``,onClick:()=>n(!1),children:e.save})]})]})]})}function I(){let e=f(N),[n,r]=(0,T.useState)(!1),a=(0,T.useRef)(null);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(i,{children:[(0,E.jsx)(m,{ref:a,render:(0,E.jsx)(o,{tone:`secondary`}),children:e.actions}),(0,E.jsx)(d,{align:`start`,children:(0,E.jsxs)(t,{onClick:()=>r(!0),children:[(0,E.jsx)(y,{icon:w}),e.addComment]})})]}),(0,E.jsxs)(j,{open:n,anchor:a,onClose:()=>r(!1),label:e.comment,takesFocus:!0,className:`pv-floating-panel`,children:[(0,E.jsx)(`strong`,{children:e.comment}),(0,E.jsx)(`span`,{className:`pv-overlay-note`,children:e.commentText})]})]})}function L(){let t=f(N),[n,r]=(0,T.useState)(!1),i=(0,T.useRef)(null),a=(0,T.useRef)(null),o=()=>{let e=document.getSelection();if(e===null||e.isCollapsed||!a.current?.contains(e.anchorNode)){r(!1);return}let t=e.getRangeAt(0).cloneRange();i.current={getBoundingClientRect:()=>t.getBoundingClientRect(),getClientRects:()=>t.getClientRects(),contextElement:a.current},r(!0)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{ref:a,className:`pv-floating-text`,onPointerUp:o,onKeyUp:e=>e.key.startsWith(`Arrow`)&&o(),children:t.passage}),(0,E.jsx)(j,{open:n,anchor:i,onClose:()=>r(!1),label:t.chosen,placement:`top`,gap:8,children:(0,E.jsxs)(`div`,{className:`pv-floating-tools`,children:[(0,E.jsx)(s,{label:t.bold,size:`small`,onClick:()=>r(!1),children:(0,E.jsx)(y,{icon:e})}),(0,E.jsx)(s,{label:t.marker,size:`small`,onClick:()=>r(!1),children:(0,E.jsx)(y,{icon:S})}),(0,E.jsx)(s,{label:t.comment,size:`small`,onClick:()=>r(!1),children:(0,E.jsx)(y,{icon:w})})]})})]})}function R(){let e=f(N);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(h,{title:e.app,props:[`open`,`anchor`],note:e.appNote,code:{ja:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        会議を削除
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="この会議を削除しますか？"
      >
        <strong>この会議を削除しますか？</strong>
        <span>3月の定例会議</span>
        <div>
          <Button
            tone="ghost"
            size="small"
            autoFocus
            onClick={() => setOpen(false)}
          >
            キャンセル
          </Button>
          <Button tone="danger" size="small" onClick={() => setOpen(false)}>
            削除する
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Confirm />`,zh:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        删除会议
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="要删除这次会议吗？"
      >
        <strong>要删除这次会议吗？</strong>
        <span>3 月例会</span>
        <div>
          <Button
            tone="ghost"
            size="small"
            autoFocus
            onClick={() => setOpen(false)}
          >
            取消
          </Button>
          <Button tone="danger" size="small" onClick={() => setOpen(false)}>
            删除
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Confirm />`,en:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Delete meeting
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="Delete this meeting?"
      >
        <strong>Delete this meeting?</strong>
        <span>The March meeting</span>
        <div>
          <Button
            tone="ghost"
            size="small"
            autoFocus
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button tone="danger" size="small" onClick={() => setOpen(false)}>
            Delete
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Confirm />`},children:(0,E.jsx)(_,{children:(0,E.jsx)(P,{})})}),(0,E.jsx)(h,{title:e.draft,props:[`holdsDraft`],note:e.draftNote,code:{ja:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";

function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        ひな形として保存
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="ひな形として保存"
        placement="top-start"
        holdsDraft
      >
        <label>
          <span>ひな形の名前</span>
          <input
            value={name}
            placeholder="週次の定例"
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div>
          <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
            やめる
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={name.trim() === ""}
            onClick={() => setOpen(false)}
          >
            保存する
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Draft />`,zh:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";

function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        存为模板
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="存为模板"
        placement="top-start"
        holdsDraft
      >
        <label>
          <span>模板名称</span>
          <input
            value={name}
            placeholder="每周例会"
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div>
          <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
            放弃
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={name.trim() === ""}
            onClick={() => setOpen(false)}
          >
            保存
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Draft />`,en:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";

function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Save as template
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="Save as template"
        placement="top-start"
        holdsDraft
      >
        <label>
          <span>Name of the template</span>
          <input
            value={name}
            placeholder="Weekly meeting"
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div>
          <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
            Never mind
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={name.trim() === ""}
            onClick={() => setOpen(false)}
          >
            Save
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

<Draft />`},children:(0,E.jsx)(_,{children:(0,E.jsx)(F,{})})}),(0,E.jsx)(h,{title:e.menu,props:[`takesFocus`],note:e.menuNote,code:{ja:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            コメントを付ける
          </MenuItem>
        </MenuContent>
      </Menu>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="コメント"
        takesFocus
      >
        <strong>コメント</strong>
        <span>メニューから開いても、フォーカスはこの面に移ります。</span>
      </FloatingPanel>
    </>
  );
}

<FromMenu />`,zh:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            添加评论
          </MenuItem>
        </MenuContent>
      </Menu>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="评论"
        takesFocus
      >
        <strong>评论</strong>
        <span>从菜单打开时，焦点也会移到这个面板。</span>
      </FloatingPanel>
    </>
  );
}

<FromMenu />`,en:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          Actions
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            Add a comment
          </MenuItem>
        </MenuContent>
      </Menu>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="Comment"
        takesFocus
      >
        <strong>Comment</strong>
        <span>Opened from a menu, it still takes the focus.</span>
      </FloatingPanel>
    </>
  );
}

<FromMenu />`},children:(0,E.jsx)(_,{children:(0,E.jsx)(I,{})})}),(0,E.jsx)(h,{title:e.text,note:e.textNote,code:{ja:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
      >
        見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。文字を選ぶと、その位置に道具が出ます。
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="選んだ文字"
        placement="top"
        gap={8}
      >
        <div>
          <IconButton
            label="太字"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label="マーカー"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton
            label="コメント"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={MessageSquare} />
          </IconButton>
        </div>
      </FloatingPanel>
    </>
  );
}

<AtText />`,zh:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
      >
        报价按 40 名用户、合同一年重新制作。4 月第二周开始上线，头两周只在销售部使用。选中文字，工具就会出现在那里。
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="选中的文字"
        placement="top"
        gap={8}
      >
        <div>
          <IconButton
            label="粗体"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label="荧光笔"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton
            label="评论"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={MessageSquare} />
          </IconButton>
        </div>
      </FloatingPanel>
    </>
  );
}

<AtText />`,en:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
      >
        The quote will be redone for 40 users and a one-year contract. We go live in the second week of April; for the first two weeks only Sales will use it. Select some text and the tools appear there.
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="Selected text"
        placement="top"
        gap={8}
      >
        <div>
          <IconButton
            label="Bold"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label="Highlight"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton
            label="Comment"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={MessageSquare} />
          </IconButton>
        </div>
      </FloatingPanel>
    </>
  );
}

<AtText />`},children:(0,E.jsx)(_,{children:(0,E.jsx)(L,{})})})]})}export{R as default,M as meta};