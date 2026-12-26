import{t as e}from"./archive-4tvJ2nGq.js";import{t}from"./ellipsis-DbN7NqmS.js";import{t as n}from"./pencil-Dpn5-rMM.js";import{t as r}from"./picture-in-picture-2-LwKFh4eK.js";import{Br as i,Cl as a,Gr as o,Hr as s,Hs as c,Kr as l,Mr as u,Nc as d,Si as f,Sl as p,Ur as m,Wr as h,Xr as g,Zr as _,_n as v,_o as y,ci as b,do as x,g as S,go as C,h as w,ho as T,kn as E,mn as D,mo as O,nc as k,oi as A,po as j,qr as M,tc as N,ui as P,xl as F,yn as I}from"./index-B076_Xk3.js";var L=a(p(),1),R=a(F(),1),z=d(),B={title:{ja:`別ウィンドウ`,zh:`另一个窗口`,en:`Portal host`},group:`overlays`,order:11},V=A({ja:{pip:`いつも手前に出る小窓`,follows:`ボタンのある文書に開く`,followsNote:`下は iframe です。中の重なる部品はすべて、設定なしでその文書の中に描かれます。`,pipNote:`ページの一部を、ほかのウィンドウより手前に残る小窓へ移します。メニューもヒントもダイアログも、後ろのページではなく小窓の中に開きます。`,elapsed:`経過時間`,elapsedText:`開始から24分が過ぎました。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めます。`,back:`戻る`,endIt:`終了する`,actions:`操作`,write:`メモを書く`,later:`あとで確認`,inWindow:`この窓の中に出ます`,hint:`ヒント`,other:`別のドキュメント`,openPip:`小窓で開く`,closePip:`ページに戻す`,away:`小窓に出ています`,missing:`このブラウザーは小窓に対応していません。`},zh:{pip:`始终在最前的小窗`,follows:`跟随触发器所在的文档`,followsNote:`下面是一个 iframe，里面的浮层都渲染在它自己的文档里，无需任何设置。`,pipNote:`把页面的一部分移到始终在最前的小窗里。菜单、提示和对话框都在小窗里打开，而不是在后面的页面里。`,elapsed:`已用时间`,elapsedText:`开始至今 24 分钟。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音。`,back:`返回`,endIt:`结束`,actions:`操作`,write:`写备忘`,later:`稍后确认`,inWindow:`显示在这个窗口里`,hint:`提示`,other:`另一个文档`,openPip:`在小窗中打开`,closePip:`放回页面`,away:`正在小窗中显示`,missing:`这个浏览器不支持小窗。`},en:{pip:`A small window that stays in front`,follows:`In the document of its button`,followsNote:`Below is an iframe. Everything that opens in it is drawn in its own document, with nothing to set up.`,pipNote:`A part of the page moves into a small window in front of all others. Its menus, tips and dialogs open there, not in the page behind.`,elapsed:`Time elapsed`,elapsedText:`24 minutes since the start.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`The recording stops.`,back:`Back`,endIt:`End`,actions:`Actions`,write:`Write a note`,later:`Check later`,inWindow:`Shown in this window`,hint:`Hint`,other:`Another document`,openPip:`Open in a small window`,closePip:`Bring back to the page`,away:`Shown in the small window`,missing:`This browser has no such windows.`}});function H(e){e.documentElement.lang=document.documentElement.lang;for(let t of document.querySelectorAll(`style, link[rel="stylesheet"]`))e.head.append(t.cloneNode(!0))}function U(){let r=b(V);return(0,z.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-8)`},children:[(0,z.jsxs)(x,{children:[(0,z.jsx)(C,{render:(0,z.jsx)(N,{tone:`secondary`}),children:r.elapsed}),(0,z.jsxs)(j,{align:`start`,children:[(0,z.jsx)(T,{children:r.elapsed}),(0,z.jsx)(O,{children:r.elapsedText})]})]}),(0,z.jsxs)(i,{children:[(0,z.jsx)(_,{render:(0,z.jsx)(N,{tone:`danger-soft`}),children:r.end}),(0,z.jsxs)(h,{children:[(0,z.jsxs)(M,{children:[(0,z.jsx)(g,{children:r.endTitle}),(0,z.jsx)(o,{children:r.endText}),(0,z.jsx)(m,{})]}),(0,z.jsxs)(l,{children:[(0,z.jsx)(s,{render:(0,z.jsx)(N,{tone:`ghost`}),children:r.back}),(0,z.jsx)(s,{render:(0,z.jsx)(N,{tone:`danger`}),children:r.endIt})]})]})]}),(0,z.jsxs)(D,{children:[(0,z.jsx)(E,{render:(0,z.jsx)(k,{label:r.actions,tooltip:!1,children:(0,z.jsx)(c,{icon:t,size:20})})}),(0,z.jsxs)(v,{children:[(0,z.jsxs)(I,{children:[(0,z.jsx)(c,{icon:n}),r.write]}),(0,z.jsxs)(I,{children:[(0,z.jsx)(c,{icon:e}),r.later]})]})]}),(0,z.jsx)(f,{label:r.inWindow,children:(0,z.jsx)(N,{tone:`ghost`,children:r.hint})})]})}function W(){let e=b(V),[t,n]=(0,L.useState)(null),[r,i]=(0,L.useState)();return(0,L.useEffect)(()=>{let e=t?.contentDocument;e&&(H(e),i(e.body))},[t]),(0,z.jsx)(`iframe`,{ref:n,title:e.other,style:{width:560,maxWidth:`100%`,height:300,border:`1px solid var(--color-border)`,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`},children:r&&(0,R.createPortal)((0,z.jsx)(U,{}),r)})}function G(){let e=b(V),[t,n]=(0,L.useState)(),i=`documentPictureInPicture`in window?window.documentPictureInPicture:void 0,a=async()=>{if(i===void 0)return;let e=await i.requestWindow({width:420,height:320});H(e.document),e.addEventListener(`pagehide`,()=>n(void 0)),n(e)};return(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`center`,gap:`var(--space-8)`,width:460},children:[(0,z.jsx)(N,{tone:`primary`,leading:(0,z.jsx)(c,{icon:r}),disabled:i===void 0,onClick:()=>t?t.close():void a(),children:(0,z.jsx)(u,{current:t?e.closePip:e.openPip,variants:[e.openPip,e.closePip],align:`center`})}),(0,z.jsx)(P,{tone:`subtle`,radius:`control`,style:{display:`grid`,placeItems:`center`,width:`100%`,minHeight:144,color:`var(--color-text-2)`},children:t?e.away:(0,z.jsx)(U,{})}),i===void 0&&(0,z.jsx)(`span`,{children:e.missing}),t&&(0,R.createPortal)((0,z.jsx)(y,{container:t.document.body,children:(0,z.jsx)(U,{})}),t.document.body)]})}function K(){let e=b(V);return(0,z.jsxs)(S,{children:[(0,z.jsx)(w,{id:`picture-in-picture-window`,code:{ja:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { StableText } from "./ui/stable-text";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          経過時間
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>経過時間</PopoverTitle>
          <PopoverDescription>開始から24分が過ぎました。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          会議を終了
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>会議を終了しますか？</DialogTitle>
            <DialogDescription>録音を止めます。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>戻る</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              終了する
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            メモを書く
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            あとで確認
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="この窓の中に出ます">
        <Button tone="ghost">ヒント</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <StableText
          current={small ? "ページに戻す" : "小窓で開く"}
          variants={["小窓で開く", "ページに戻す"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "小窓に出ています" : <Overlays />}
      </Surface>
      {api === undefined && (
        <span>このブラウザーは小窓に対応していません。</span>
      )}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,zh:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { StableText } from "./ui/stable-text";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          已用时间
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>已用时间</PopoverTitle>
          <PopoverDescription>开始至今 24 分钟。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          结束会议
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>要结束会议吗？</DialogTitle>
            <DialogDescription>将停止录音。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>返回</DialogClose>
            <DialogClose render={<Button tone="danger" />}>结束</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            写备忘
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            稍后确认
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="显示在这个窗口里">
        <Button tone="ghost">提示</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <StableText
          current={small ? "放回页面" : "在小窗中打开"}
          variants={["在小窗中打开", "放回页面"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "正在小窗中显示" : <Overlays />}
      </Surface>
      {api === undefined && <span>这个浏览器不支持小窗。</span>}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`,en:`import {
  Archive,
  MoreHorizontal,
  Pencil,
  PictureInPicture2,
} from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { PortalHost } from "./ui/portal-host";
import { StableText } from "./ui/stable-text";
import { Surface } from "./ui/surface";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Time elapsed
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Time elapsed</PopoverTitle>
          <PopoverDescription>24 minutes since the start.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          End meeting
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End the meeting?</DialogTitle>
            <DialogDescription>The recording stops.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Back</DialogClose>
            <DialogClose render={<Button tone="danger" />}>End</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Write a note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Check later
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="Shown in this window">
        <Button tone="ghost">Hint</Button>
      </Tooltip>
    </div>
  );
}

export function PictureInPictureWindow() {
  const [small, setSmall] = useState<Window>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const opened = await api.requestWindow({ width: 420, height: 320 });
    dress(opened.document);
    opened.addEventListener("pagehide", () => setSmall(undefined));
    setSmall(opened);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 460,
      }}
    >
      <Button
        tone="primary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined}
        onClick={() => (small ? small.close() : void open())}
      >
        <StableText
          current={small ? "Bring back to the page" : "Open in a small window"}
          variants={["Open in a small window", "Bring back to the page"]}
          align="center"
        />
      </Button>
      <Surface
        tone="subtle"
        radius="control"
        style={{
          display: "grid",
          placeItems: "center",
          width: "100%",
          minHeight: 144,
          color: "var(--color-text-2)",
        }}
      >
        {small ? "Shown in the small window" : <Overlays />}
      </Surface>
      {api === undefined && <span>This browser has no such windows.</span>}
      {small &&
        createPortal(
          <PortalHost container={small.document.body}>
            <Overlays />
          </PortalHost>,
          small.document.body,
        )}
    </div>
  );
}`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`stable-text`,`surface`,`tooltip`],packages:[`react-dom`]},title:e.pip,note:e.pipNote,of:G}),(0,z.jsx)(w,{id:`in-a-frame`,code:{ja:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          経過時間
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>経過時間</PopoverTitle>
          <PopoverDescription>開始から24分が過ぎました。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          会議を終了
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>会議を終了しますか？</DialogTitle>
            <DialogDescription>録音を止めます。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>戻る</DialogClose>
            <DialogClose render={<Button tone="danger" />}>
              終了する
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            メモを書く
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            あとで確認
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="この窓の中に出ます">
        <Button tone="ghost">ヒント</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="別のドキュメント"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`,zh:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          已用时间
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>已用时间</PopoverTitle>
          <PopoverDescription>开始至今 24 分钟。</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          结束会议
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>要结束会议吗？</DialogTitle>
            <DialogDescription>将停止录音。</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>返回</DialogClose>
            <DialogClose render={<Button tone="danger" />}>结束</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="操作" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            写备忘
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            稍后确认
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="显示在这个窗口里">
        <Button tone="ghost">提示</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="另一个文档"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`,en:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";
import { Tooltip } from "./ui/tooltip";

function dress(target: Document) {
  target.documentElement.lang = document.documentElement.lang;
  for (const sheet of document.querySelectorAll(
    'style, link[rel="stylesheet"]',
  ))
    target.head.append(sheet.cloneNode(true));
}

function Overlays() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-4)",
        padding: "var(--space-8)",
      }}
    >
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Time elapsed
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Time elapsed</PopoverTitle>
          <PopoverDescription>24 minutes since the start.</PopoverDescription>
        </PopoverContent>
      </Popover>
      <Dialog>
        <DialogTrigger render={<Button tone="danger-soft" />}>
          End meeting
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>End the meeting?</DialogTitle>
            <DialogDescription>The recording stops.</DialogDescription>
            <DialogCloseButton />
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button tone="ghost" />}>Back</DialogClose>
            <DialogClose render={<Button tone="danger" />}>End</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Menu>
        <MenuTrigger
          render={
            <IconButton label="Actions" tooltip={false}>
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
          }
        />
        <MenuContent>
          <MenuItem>
            <Icon icon={Pencil} />
            Write a note
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Check later
          </MenuItem>
        </MenuContent>
      </Menu>
      <Tooltip label="Shown in this window">
        <Button tone="ghost">Hint</Button>
      </Tooltip>
    </div>
  );
}

export function InAFrame() {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [body, setBody] = useState<HTMLElement>();
  useEffect(() => {
    const inner = frame?.contentDocument;
    if (!inner) return;
    dress(inner);
    setBody(inner.body);
  }, [frame]);
  return (
    <iframe
      ref={setFrame}
      title="Another document"
      style={{
        width: 560,
        maxWidth: "100%",
        height: 300,
        border: "1px solid var(--color-border)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
      }}
    >
      {body && createPortal(<Overlays />, body)}
    </iframe>
  );
}`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`tooltip`],packages:[`react-dom`]},title:e.follows,note:e.followsNote,of:W})]})}export{K as default,B as meta};