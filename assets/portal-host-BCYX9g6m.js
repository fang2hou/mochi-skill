import{t as e}from"./archive-vQW2GMhJ.js";import{t}from"./ellipsis-ByDqrtq7.js";import{t as n}from"./pencil-6xQ1HT5o.js";import{An as r,Br as i,Dc as a,Gr as o,Hr as s,Is as c,Jr as l,Rr as u,Ur as d,Vr as f,Wr as p,Xs as m,Yr as h,Ys as g,ao as _,bn as v,co as y,dl as b,do as x,fl as S,g as C,h as w,hn as T,ii as E,lo as D,ml as O,oi as k,pl as A,so as j,uo as M,vn as N,yi as P}from"./index-Bm6jfikJ.js";var F={name:`picture-in-picture-2`,size:24,node:[[`path`,{d:`M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4`,key:`daa4of`}],[`rect`,{width:`10`,height:`7`,x:`12`,y:`13`,rx:`2`,key:`1nb8gs`}]]};F.node;var I=b(F),L=O(A(),1),R=O(S(),1),z=a(),B={title:{ja:`別ウィンドウ`,zh:`另一个窗口`,en:`Portal host`},group:`overlays`,order:11},V=E({ja:{pip:`小窓に開く`,follows:`ボタンのある文書に開く`,followsNote:`下は iframe です。中の重なる部品はすべて、設定なしでその文書の中に描かれます。`,pipNote:`ボタンを持たない部品も、小窓の中に開きます。`,elapsed:`経過時間`,elapsedText:`開始から24分が過ぎました。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めます。`,back:`戻る`,endIt:`終了する`,actions:`操作`,write:`メモを書く`,later:`あとで確認`,inWindow:`この窓の中に出ます`,hint:`ヒント`,other:`別のドキュメント`,openPip:`小窓で開く`},zh:{pip:`在小窗中`,follows:`跟随触发器所在的文档`,followsNote:`下面是一个 iframe，里面的浮层都渲染在它自己的文档里，无需任何设置。`,pipNote:`没有触发器的浮层也会出现在小窗里。`,elapsed:`已用时间`,elapsedText:`开始至今 24 分钟。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音。`,back:`返回`,endIt:`结束`,actions:`操作`,write:`写备忘`,later:`稍后确认`,inWindow:`显示在这个窗口里`,hint:`提示`,other:`另一个文档`,openPip:`在小窗中打开`},en:{pip:`In a small window`,follows:`In the document of its button`,followsNote:`Below is an iframe. Everything that opens in it is drawn in its own document, with nothing to set up.`,pipNote:`Parts without a button of their own open in the small window too.`,elapsed:`Time elapsed`,elapsedText:`24 minutes since the start.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`The recording stops.`,back:`Back`,endIt:`End`,actions:`Actions`,write:`Write a note`,later:`Check later`,inWindow:`Shown in this window`,hint:`Hint`,other:`Another document`,openPip:`Open in a small window`}});function H(e){e.documentElement.lang=document.documentElement.lang;for(let t of document.querySelectorAll(`style, link[rel="stylesheet"]`))e.head.append(t.cloneNode(!0))}function U(){let a=k(V);return(0,z.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-8)`},children:[(0,z.jsxs)(_,{children:[(0,z.jsx)(M,{render:(0,z.jsx)(g,{tone:`secondary`}),children:a.elapsed}),(0,z.jsxs)(j,{align:`start`,children:[(0,z.jsx)(D,{children:a.elapsed}),(0,z.jsx)(y,{children:a.elapsedText})]})]}),(0,z.jsxs)(u,{children:[(0,z.jsx)(h,{render:(0,z.jsx)(g,{tone:`danger-soft`}),children:a.end}),(0,z.jsxs)(s,{children:[(0,z.jsxs)(o,{children:[(0,z.jsx)(l,{children:a.endTitle}),(0,z.jsx)(d,{children:a.endText}),(0,z.jsx)(f,{})]}),(0,z.jsxs)(p,{children:[(0,z.jsx)(i,{render:(0,z.jsx)(g,{tone:`ghost`}),children:a.back}),(0,z.jsx)(i,{render:(0,z.jsx)(g,{tone:`danger`}),children:a.endIt})]})]})]}),(0,z.jsxs)(T,{children:[(0,z.jsx)(r,{render:(0,z.jsx)(m,{label:a.actions,tooltip:!1,children:(0,z.jsx)(c,{icon:t,size:20})})}),(0,z.jsxs)(N,{children:[(0,z.jsxs)(v,{children:[(0,z.jsx)(c,{icon:n}),a.write]}),(0,z.jsxs)(v,{children:[(0,z.jsx)(c,{icon:e}),a.later]})]})]}),(0,z.jsx)(P,{label:a.inWindow,children:(0,z.jsx)(g,{tone:`ghost`,children:a.hint})})]})}function W(){let e=k(V),[t,n]=(0,L.useState)(null),[r,i]=(0,L.useState)();return(0,L.useEffect)(()=>{let e=t?.contentDocument;e&&(H(e),i(e.body))},[t]),(0,z.jsx)(`iframe`,{ref:n,title:e.other,style:{width:560,maxWidth:`100%`,height:300,border:`1px solid var(--color-border)`,borderRadius:`var(--surface-radius-control)`,cornerShape:`squircle`},children:r&&(0,R.createPortal)((0,z.jsx)(U,{}),r)})}function G(){let e=k(V),[t,n]=(0,L.useState)(),r=`documentPictureInPicture`in window?window.documentPictureInPicture:void 0,i=async()=>{if(r===void 0)return;let e=await r.requestWindow({width:420,height:320});H(e.document),e.addEventListener(`pagehide`,()=>n(void 0)),n(e.document.body)};return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(g,{tone:`secondary`,leading:(0,z.jsx)(c,{icon:I}),disabled:r===void 0||t!==void 0,onClick:()=>void i(),children:e.openPip}),t&&(0,R.createPortal)((0,z.jsx)(x,{container:t,children:(0,z.jsx)(U,{})}),t)]})}function K(){let e=k(V);return(0,z.jsxs)(C,{children:[(0,z.jsx)(w,{id:`in-a-frame`,code:{ja:`import { Archive, MoreHorizontal, Pencil } from "lucide-react";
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
}`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`tooltip`],packages:[`react-dom`]},title:e.follows,note:e.followsNote,of:W}),(0,z.jsx)(w,{id:`picture-in-picture-window`,code:{ja:`import {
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
  const [body, setBody] = useState<HTMLElement>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const pip = await api.requestWindow({ width: 420, height: 320 });
    dress(pip.document);
    pip.addEventListener("pagehide", () => setBody(undefined));
    setBody(pip.document.body);
  };
  return (
    <>
      <Button
        tone="secondary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined || body !== undefined}
        onClick={() => void open()}
      >
        小窓で開く
      </Button>
      {body &&
        createPortal(
          <PortalHost container={body}>
            <Overlays />
          </PortalHost>,
          body,
        )}
    </>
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
  const [body, setBody] = useState<HTMLElement>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const pip = await api.requestWindow({ width: 420, height: 320 });
    dress(pip.document);
    pip.addEventListener("pagehide", () => setBody(undefined));
    setBody(pip.document.body);
  };
  return (
    <>
      <Button
        tone="secondary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined || body !== undefined}
        onClick={() => void open()}
      >
        在小窗中打开
      </Button>
      {body &&
        createPortal(
          <PortalHost container={body}>
            <Overlays />
          </PortalHost>,
          body,
        )}
    </>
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
  const [body, setBody] = useState<HTMLElement>();
  const api =
    "documentPictureInPicture" in window
      ? window.documentPictureInPicture
      : undefined;
  const open = async () => {
    if (api === undefined) return;
    const pip = await api.requestWindow({ width: 420, height: 320 });
    dress(pip.document);
    pip.addEventListener("pagehide", () => setBody(undefined));
    setBody(pip.document.body);
  };
  return (
    <>
      <Button
        tone="secondary"
        leading={<Icon icon={PictureInPicture2} />}
        disabled={api === undefined || body !== undefined}
        onClick={() => void open()}
      >
        Open in a small window
      </Button>
      {body &&
        createPortal(
          <PortalHost container={body}>
            <Overlays />
          </PortalHost>,
          body,
        )}
    </>
  );
}`},needs:{parts:[`button`,`dialog`,`icon`,`menu`,`popover`,`tooltip`],packages:[`react-dom`]},title:e.pip,note:e.pipNote,of:G})]})}export{K as default,B as meta};