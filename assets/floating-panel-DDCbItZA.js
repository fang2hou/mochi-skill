import{t as e}from"./letter-b-B0e9abyq.js";import{Fs as t,Ka as n,Mn as r,Nn as i,Ps as a,Qa as o,Qc as s,Qt as c,Wa as l,Yc as u,Yt as d,Zc as f,ci as p,dr as m,en as h,fc as g,fr as _,pc as v,ui as y,un as b,wi as x,xs as S}from"./index-C4WDyg1P.js";import{t as C}from"./trash-C6u78c39.js";var w={name:`highlighter`,size:24,node:[[`path`,{d:`m9 11-6 6v3h9l3-3`,key:`1a3l36`}],[`path`,{d:`m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4`,key:`14a9rk`}]]};w.node;var T=u(w),E={name:`message-square`,size:24,node:[[`path`,{d:`M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z`,key:`18887p`}]]};E.node;var D=u(E),O=s(f(),1),k=g(),A=e=>e!==null&&`nodeType`in e;function j(e){if(e!==null)return A(e)?e:e.contextElement??void 0}function M(e){let t=j(e);return t?.closest(`dialog[open]`)??o(t)}function N(e,t){return A(e)&&t!==null&&`nodeType`in t&&e.contains(t)}function P({open:e,anchor:t,onClose:r,children:i,className:a,style:o,id:s,role:c,label:u,placement:d=`bottom-start`,gap:f=6,holdsDraft:p=!1,takesFocus:m=!1,holdSide:h=!1,container:g}){let _=(0,O.useRef)(null),y=(0,O.useRef)(!1);(0,O.useEffect)(()=>{e&&(y.current=!1)},[e]);let[b=`bottom`,x=`center`]=d.split(`-`);return(0,k.jsx)(l,{open:e,onOpenChange:(e,n)=>{if(e)return;let i=n.reason===`outside-press`;n.reason===`focus-out`||i&&(p||N(t.current,n.event.target))?n.cancel():(y.current=i,r())},children:(0,k.jsx)(n,{ref:_,id:s,role:c??`dialog`,"aria-label":u,className:v(`ui-floating-panel`,a),style:o,container:g??M(t.current),anchor:()=>t.current,side:b,align:x,sideOffset:f,holdSide:h,initialFocus:m?_:!1,finalFocus:()=>{if(y.current)return!1;let e=t.current;return!A(e)||e},children:i})})}var F={title:{ja:`フローティングパネル`,zh:`浮动面板`,en:`Floating panel`},group:`overlays`,order:4},I=p({ja:{app:`アプリ側で開く`,appNote:`開くかどうかと位置はアプリが決めます。Escape で閉じると、フォーカスは元のボタンに戻ります。`,draft:`書きかけを守る`,draftNote:`外側をクリックしても閉じず、入力した内容は失われません。`,menu:`メニューから開く`,menuNote:`フォーカスはボタンに戻らず、パネルの中へ移ります。`,text:`文字の位置に開く`,textNote:`文字を選ぶと、選んだ範囲の上に現れます。`,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,which:`3月の定例会議`,cancel:`キャンセル`,removeIt:`削除する`,saveTemplate:`ひな形として保存`,templateName:`ひな形の名前`,weekly:`週次の定例`,giveUp:`やめる`,save:`保存する`,actions:`操作`,addComment:`コメントを付ける`,comment:`コメント`,commentText:`メニューから開いても、フォーカスはこの面に移ります。`,passage:`見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。文字を選ぶと、その位置に道具が出ます。`,chosen:`選んだ文字`,bold:`太字`,marker:`マーカー`},zh:{app:`由应用控制`,appNote:`是否打开、停在哪里都由应用决定。按 Escape 关闭后，焦点回到原来的按钮。`,draft:`保留草稿`,draftNote:`点击外面不会关闭，输入的内容不会丢。`,menu:`从菜单打开`,menuNote:`焦点进入面板，而不是回到按钮。`,text:`文字位置`,textNote:`选中文字，面板出现在选区上方。`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,which:`3 月例会`,cancel:`取消`,removeIt:`删除`,saveTemplate:`存为模板`,templateName:`模板名称`,weekly:`每周例会`,giveUp:`放弃`,save:`保存`,actions:`操作`,addComment:`添加评论`,comment:`评论`,commentText:`从菜单打开时，焦点也会移到这个面板。`,passage:`报价按 40 名用户、合同一年重新制作。4 月第二周开始上线，头两周只在销售部使用。选中文字，工具就会出现在那里。`,chosen:`选中的文字`,bold:`粗体`,marker:`荧光笔`},en:{app:`Opened by the app`,appNote:`The app decides when it opens and where. Escape closes it and hands the focus back.`,draft:`Keeping a draft`,draftNote:`A click outside does not close it, so nothing you typed is lost.`,menu:`Opened from a menu`,menuNote:`The focus goes into the panel, not back to the button.`,text:`At a piece of text`,textNote:`Select some text and the panel appears above it.`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,which:`The March meeting`,cancel:`Cancel`,removeIt:`Delete`,saveTemplate:`Save as template`,templateName:`Name of the template`,weekly:`Weekly meeting`,giveUp:`Never mind`,save:`Save`,actions:`Actions`,addComment:`Add a comment`,comment:`Comment`,commentText:`Opened from a menu, it still takes the focus.`,passage:`The quote will be redone for 40 users and a one-year contract. We go live in the second week of April; for the first two weeks only Sales will use it. Select some text and the tools appear there.`,chosen:`Selected text`,bold:`Bold`,marker:`Highlight`}});function L(){let e=y(I),[t,n]=(0,O.useState)(!1),r=(0,O.useRef)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(a,{ref:r,tone:`danger-soft`,leading:(0,k.jsx)(S,{icon:C}),"aria-expanded":t,onClick:()=>n(!t),children:e.remove}),(0,k.jsx)(P,{open:t,anchor:r,onClose:()=>n(!1),label:e.removeTitle,children:(0,k.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,k.jsx)(`strong`,{children:e.removeTitle}),(0,k.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e.which}),(0,k.jsxs)(`div`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,k.jsx)(a,{tone:`ghost`,size:`small`,autoFocus:!0,onClick:()=>n(!1),children:e.cancel}),(0,k.jsx)(a,{tone:`danger`,size:`small`,onClick:()=>n(!1),children:e.removeIt})]})]})})]})}function R(){let e=y(I),[t,n]=(0,O.useState)(!1),[o,s]=(0,O.useState)(``),c=(0,O.useRef)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(a,{ref:c,tone:`secondary`,"aria-expanded":t,onClick:()=>n(!t),children:e.saveTemplate}),(0,k.jsx)(P,{open:t,anchor:c,onClose:()=>n(!1),label:e.saveTemplate,placement:`top-start`,holdsDraft:!0,children:(0,k.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,k.jsxs)(r,{children:[(0,k.jsx)(i,{children:e.templateName}),(0,k.jsx)(x,{value:o,placeholder:e.weekly,autoFocus:!0,onValueChange:s})]}),(0,k.jsxs)(`div`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`},children:[(0,k.jsx)(a,{tone:`ghost`,size:`small`,onClick:()=>n(!1),children:e.giveUp}),(0,k.jsx)(a,{tone:`primary`,size:`small`,disabled:o.trim()===``,onClick:()=>n(!1),children:e.save})]})]})})]})}function z(){let e=y(I),[t,n]=(0,O.useState)(!1),r=(0,O.useRef)(null);return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(d,{children:[(0,k.jsx)(b,{ref:r,render:(0,k.jsx)(a,{tone:`secondary`}),children:e.actions}),(0,k.jsx)(c,{align:`start`,children:(0,k.jsxs)(h,{onClick:()=>n(!0),children:[(0,k.jsx)(S,{icon:D}),e.addComment]})})]}),(0,k.jsx)(P,{open:t,anchor:r,onClose:()=>n(!1),label:e.comment,takesFocus:!0,children:(0,k.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-4)`,width:280,padding:`var(--space-6)`},children:[(0,k.jsx)(`strong`,{children:e.comment}),(0,k.jsx)(`span`,{style:{color:`var(--color-text-3)`,fontSize:`var(--text-sm)`},children:e.commentText})]})})]})}function B(){let n=y(I),[r,i]=(0,O.useState)(!1),a=(0,O.useRef)(null),o=(0,O.useRef)(null),s=()=>{let e=document.getSelection();if(e===null||e.isCollapsed||!o.current?.contains(e.anchorNode)){i(!1);return}let t=e.getRangeAt(0).cloneRange();a.current={getBoundingClientRect:()=>t.getBoundingClientRect(),getClientRects:()=>t.getClientRects(),contextElement:o.current},i(!0)};return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{ref:o,onPointerUp:s,onKeyUp:e=>e.key.startsWith(`Arrow`)&&s(),style:{maxWidth:560,margin:0,lineHeight:`26px`},children:n.passage}),(0,k.jsx)(P,{open:r,anchor:a,onClose:()=>i(!1),label:n.chosen,placement:`top`,gap:8,children:(0,k.jsxs)(`div`,{style:{display:`flex`,gap:`var(--control-gap)`},children:[(0,k.jsx)(t,{label:n.bold,size:`small`,onClick:()=>i(!1),children:(0,k.jsx)(S,{icon:e})}),(0,k.jsx)(t,{label:n.marker,size:`small`,onClick:()=>i(!1),children:(0,k.jsx)(S,{icon:T})}),(0,k.jsx)(t,{label:n.comment,size:`small`,onClick:()=>i(!1),children:(0,k.jsx)(S,{icon:D})})]})})]})}function V(){let e=y(I);return(0,k.jsxs)(_,{children:[(0,k.jsx)(m,{id:`confirm`,code:{ja:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function Confirm() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>この会議を削除しますか？</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            3月の定例会議
          </span>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function Confirm() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>要删除这次会议吗？</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            3 月例会
          </span>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function Confirm() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>Delete this meeting?</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            The March meeting
          </span>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.app,note:e.appNote,of:L}),(0,k.jsx)(m,{id:`draft`,code:{ja:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { FloatingPanel } from "./ui/floating-panel";
import { Input } from "./ui/input";

export function Draft() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <Field>
            <FieldLabel>ひな形の名前</FieldLabel>
            <Input
              value={name}
              placeholder="週次の定例"
              autoFocus
              onValueChange={setName}
            />
          </Field>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`,zh:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { FloatingPanel } from "./ui/floating-panel";
import { Input } from "./ui/input";

export function Draft() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <Field>
            <FieldLabel>模板名称</FieldLabel>
            <Input
              value={name}
              placeholder="每周例会"
              autoFocus
              onValueChange={setName}
            />
          </Field>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`,en:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { FloatingPanel } from "./ui/floating-panel";
import { Input } from "./ui/input";

export function Draft() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <Field>
            <FieldLabel>Name of the template</FieldLabel>
            <Input
              value={name}
              placeholder="Weekly meeting"
              autoFocus
              onValueChange={setName}
            />
          </Field>
          <div
            style={{
              display: "grid",
              gridAutoFlow: "column",
              gridAutoColumns: "minmax(0, 1fr)",
              gap: "var(--space-4)",
            }}
          >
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
        </div>
      </FloatingPanel>
    </>
  );
}`},needs:{parts:[`button`,`field`,`input`],packages:[]},title:e.draft,note:e.draftNote,of:R}),(0,k.jsx)(m,{id:`from-menu`,code:{ja:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function FromMenu() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>コメント</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            メニューから開いても、フォーカスはこの面に移ります。
          </span>
        </div>
      </FloatingPanel>
    </>
  );
}`,zh:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function FromMenu() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>评论</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            从菜单打开时，焦点也会移到这个面板。
          </span>
        </div>
      </FloatingPanel>
    </>
  );
}`,en:`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function FromMenu() {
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
        <div
          style={{
            display: "grid",
            gap: "var(--space-4)",
            width: 280,
            padding: "var(--space-6)",
          }}
        >
          <strong>Comment</strong>
          <span
            style={{ color: "var(--color-text-3)", fontSize: "var(--text-sm)" }}
          >
            Opened from a menu, it still takes the focus.
          </span>
        </div>
      </FloatingPanel>
    </>
  );
}`},needs:{parts:[`button`,`icon`,`menu`],packages:[]},title:e.menu,note:e.menuNote,of:z}),(0,k.jsx)(m,{id:`at-text`,code:{ja:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function AtText() {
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
        style={{ maxWidth: 560, margin: 0, lineHeight: "26px" }}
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
        <div style={{ display: "flex", gap: "var(--control-gap)" }}>
          <IconButton label="太字" size="small" onClick={() => setOpen(false)}>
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
}`,zh:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function AtText() {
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
        style={{ maxWidth: 560, margin: 0, lineHeight: "26px" }}
      >
        报价按 40 名用户、合同一年重新制作。4
        月第二周开始上线，头两周只在销售部使用。选中文字，工具就会出现在那里。
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="选中的文字"
        placement="top"
        gap={8}
      >
        <div style={{ display: "flex", gap: "var(--control-gap)" }}>
          <IconButton label="粗体" size="small" onClick={() => setOpen(false)}>
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label="荧光笔"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton label="评论" size="small" onClick={() => setOpen(false)}>
            <Icon icon={MessageSquare} />
          </IconButton>
        </div>
      </FloatingPanel>
    </>
  );
}`,en:`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { FloatingPanel } from "./ui/floating-panel";
import { Icon } from "./ui/icon";

export function AtText() {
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
        style={{ maxWidth: 560, margin: 0, lineHeight: "26px" }}
      >
        The quote will be redone for 40 users and a one-year contract. We go
        live in the second week of April; for the first two weeks only Sales
        will use it. Select some text and the tools appear there.
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="Selected text"
        placement="top"
        gap={8}
      >
        <div style={{ display: "flex", gap: "var(--control-gap)" }}>
          <IconButton label="Bold" size="small" onClick={() => setOpen(false)}>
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
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.text,note:e.textNote,of:B})]})}export{V as default,F as meta};