import{Gc as e,Jr as t,Kc as n,Kr as r,Ms as i,Uc as a,Ur as o,Xr as s,Yr as c,ci as l,ft as u,ht as d,mr as f,mt as p,oi as m,pr as h,pt as g,qr as _,uc as v,ys as y}from"./index-xfvUetMA.js";import{t as b}from"./trash-Wz27dcSB.js";var x={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};x.node;var S=a(x),C=n(e(),1),w=v(),T={title:{ja:`確認ダイアログ`,zh:`确认对话框`,en:`Alert dialog`},group:`overlays`,order:2},E=m({ja:{confirm:`確認を一行で`,confirmNote:`フォーカスは初めにキャンセルに置かれ、背景をクリックしても閉じません。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めて、議事録の作成を始めます。`,endIt:`終了する`,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,removeText:`議事録と録音も削除され、元に戻せません。`,removeIt:`削除する`,overwrite:`上書きして保存`,overwriteTitle:`ほかの人の変更を上書きしますか？`,overwriteText:`3分前に、別の参加者がこのメモを書き換えています。`,overwriteIt:`上書きする`,parts:`部品を組み合わせる`,partsNote:`AlertDialog の各部品で、自由に組み立てられます。`,discard:`下書きを破棄`,discardTitle:`下書きを破棄しますか？`,discardText:`書きかけのメモは保存されていません。`,backToEdit:`編集に戻る`,discardIt:`破棄する`},zh:{confirm:`一行即可的确认`,confirmNote:`焦点先落在取消上，点击背景不会关闭。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音，并开始整理会议纪要。`,endIt:`结束`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,removeText:`会议纪要和录音也会一并删除，无法恢复。`,removeIt:`删除`,overwrite:`覆盖并保存`,overwriteTitle:`要覆盖别人的更改吗？`,overwriteText:`3 分钟前，另一位参会人改过这份备忘。`,overwriteIt:`覆盖`,parts:`自由组合`,partsNote:`用 AlertDialog 的各个部件自行搭配。`,discard:`放弃草稿`,discardTitle:`要放弃草稿吗？`,discardText:`写到一半的备忘还没有保存。`,backToEdit:`继续编辑`,discardIt:`放弃`},en:{confirm:`A confirmation in one line`,confirmNote:`The focus starts on Cancel, and a click on the backdrop does not close it.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`The recording stops and the minutes are written.`,endIt:`End`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,removeText:`The minutes and the recording go with it. This cannot be undone.`,removeIt:`Delete`,overwrite:`Save over it`,overwriteTitle:`Overwrite someone else’s changes?`,overwriteText:`Another guest changed this note three minutes ago.`,overwriteIt:`Overwrite`,parts:`Built from its parts`,partsNote:`Put the parts of AlertDialog together as you need.`,discard:`Discard draft`,discardTitle:`Discard the draft?`,discardText:`The note you began has not been saved.`,backToEdit:`Keep editing`,discardIt:`Discard`}});function D({tone:e,locks:t=!1}){let n=l(E),[r,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(!o)return;let e=window.setTimeout(()=>{s(!1),a(!1)},2e3);return()=>window.clearTimeout(e)},[o]);let c={primary:{trigger:n.end,title:n.endTitle,body:n.endText,confirm:n.endIt,icon:S},danger:{trigger:n.remove,title:n.removeTitle,body:n.removeText,confirm:n.removeIt,icon:b},warning:{trigger:n.overwrite,title:n.overwriteTitle,body:n.overwriteText,confirm:n.overwriteIt,icon:void 0}}[e];return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(i,{tone:e===`primary`?`secondary`:`${e}-soft`,onClick:()=>a(!0),children:c.trigger}),(0,w.jsx)(d,{open:r,tone:e,icon:c.icon,title:c.title,body:c.body,confirmLabel:c.confirm,locked:o,onCancel:()=>a(!1),onConfirm:()=>t?s(!0):a(!1)})]})}function O(){let e=l(E);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(f,{title:e.confirm,props:[`ConfirmDialog`],note:e.confirmNote,code:{ja:`import { LogOut, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

function Confirm({
  tone,
  locks = false,
}: {
  readonly tone: "primary" | "danger" | "warning";
  readonly locks?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  const copy = {
    primary: {
      trigger: "会議を終了",
      title: "会議を終了しますか？",
      body: "録音を止めて、議事録の作成を始めます。",
      confirm: "終了する",
      icon: LogOut,
    },
    danger: {
      trigger: "会議を削除",
      title: "この会議を削除しますか？",
      body: "議事録と録音も削除され、元に戻せません。",
      confirm: "削除する",
      icon: Trash2,
    },
    warning: {
      trigger: "上書きして保存",
      title: "ほかの人の変更を上書きしますか？",
      body: "3分前に、別の参加者がこのメモを書き換えています。",
      confirm: "上書きする",
      icon: undefined,
    },
  }[tone];
  return (
    <>
      <Button
        tone={tone === "primary" ? "secondary" : \`\${tone}-soft\`}
        onClick={() => setOpen(true)}
      >
        {copy.trigger}
      </Button>
      <ConfirmDialog
        open={open}
        tone={tone}
        icon={copy.icon}
        title={copy.title}
        body={copy.body}
        confirmLabel={copy.confirm}
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => (locks ? setRunning(true) : setOpen(false))}
      />
    </>
  );
}

<Confirm tone="primary" />
<Confirm tone="danger" />
<Confirm tone="warning" />

<Confirm tone="danger" locks />`,zh:`import { LogOut, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

function Confirm({
  tone,
  locks = false,
}: {
  readonly tone: "primary" | "danger" | "warning";
  readonly locks?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  const copy = {
    primary: {
      trigger: "结束会议",
      title: "要结束会议吗？",
      body: "将停止录音，并开始整理会议纪要。",
      confirm: "结束",
      icon: LogOut,
    },
    danger: {
      trigger: "删除会议",
      title: "要删除这次会议吗？",
      body: "会议纪要和录音也会一并删除，无法恢复。",
      confirm: "删除",
      icon: Trash2,
    },
    warning: {
      trigger: "覆盖并保存",
      title: "要覆盖别人的更改吗？",
      body: "3 分钟前，另一位参会人改过这份备忘。",
      confirm: "覆盖",
      icon: undefined,
    },
  }[tone];
  return (
    <>
      <Button
        tone={tone === "primary" ? "secondary" : \`\${tone}-soft\`}
        onClick={() => setOpen(true)}
      >
        {copy.trigger}
      </Button>
      <ConfirmDialog
        open={open}
        tone={tone}
        icon={copy.icon}
        title={copy.title}
        body={copy.body}
        confirmLabel={copy.confirm}
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => (locks ? setRunning(true) : setOpen(false))}
      />
    </>
  );
}

<Confirm tone="primary" />
<Confirm tone="danger" />
<Confirm tone="warning" />

<Confirm tone="danger" locks />`,en:`import { LogOut, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

function Confirm({
  tone,
  locks = false,
}: {
  readonly tone: "primary" | "danger" | "warning";
  readonly locks?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  const copy = {
    primary: {
      trigger: "End meeting",
      title: "End the meeting?",
      body: "The recording stops and the minutes are written.",
      confirm: "End",
      icon: LogOut,
    },
    danger: {
      trigger: "Delete meeting",
      title: "Delete this meeting?",
      body: "The minutes and the recording go with it. This cannot be undone.",
      confirm: "Delete",
      icon: Trash2,
    },
    warning: {
      trigger: "Save over it",
      title: "Overwrite someone else’s changes?",
      body: "Another guest changed this note three minutes ago.",
      confirm: "Overwrite",
      icon: undefined,
    },
  }[tone];
  return (
    <>
      <Button
        tone={tone === "primary" ? "secondary" : \`\${tone}-soft\`}
        onClick={() => setOpen(true)}
      >
        {copy.trigger}
      </Button>
      <ConfirmDialog
        open={open}
        tone={tone}
        icon={copy.icon}
        title={copy.title}
        body={copy.body}
        confirmLabel={copy.confirm}
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => (locks ? setRunning(true) : setOpen(false))}
      />
    </>
  );
}

<Confirm tone="primary" />
<Confirm tone="danger" />
<Confirm tone="warning" />

<Confirm tone="danger" locks />`},children:[(0,w.jsxs)(h,{name:`tone`,children:[(0,w.jsx)(D,{tone:`primary`}),(0,w.jsx)(D,{tone:`danger`}),(0,w.jsx)(D,{tone:`warning`})]}),(0,w.jsx)(h,{name:`locked`,children:(0,w.jsx)(D,{tone:`danger`,locks:!0})})]}),(0,w.jsx)(f,{title:e.parts,note:e.partsNote,code:{ja:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="secondary" />}>
    下書きを破棄
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon tone="danger">
        <Icon icon={Trash2} size={20} />
      </AlertDialogIcon>
      <AlertDialogTitle>下書きを破棄しますか？</AlertDialogTitle>
      <AlertDialogDescription>書きかけのメモは保存されていません。</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button tone="ghost" />}>
        編集に戻る
      </AlertDialogClose>
      <AlertDialogClose render={<Button tone="danger" />}>
        破棄する
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,zh:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="secondary" />}>
    放弃草稿
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon tone="danger">
        <Icon icon={Trash2} size={20} />
      </AlertDialogIcon>
      <AlertDialogTitle>要放弃草稿吗？</AlertDialogTitle>
      <AlertDialogDescription>写到一半的备忘还没有保存。</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button tone="ghost" />}>
        继续编辑
      </AlertDialogClose>
      <AlertDialogClose render={<Button tone="danger" />}>
        放弃
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,en:`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

<AlertDialog>
  <AlertDialogTrigger render={<Button tone="secondary" />}>
    Discard draft
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogIcon tone="danger">
        <Icon icon={Trash2} size={20} />
      </AlertDialogIcon>
      <AlertDialogTitle>Discard the draft?</AlertDialogTitle>
      <AlertDialogDescription>The note you began has not been saved.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogClose render={<Button tone="ghost" />}>
        Keep editing
      </AlertDialogClose>
      <AlertDialogClose render={<Button tone="danger" />}>
        Discard
      </AlertDialogClose>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`},children:(0,w.jsx)(h,{children:(0,w.jsxs)(u,{children:[(0,w.jsx)(p,{render:(0,w.jsx)(i,{tone:`secondary`}),children:e.discard}),(0,w.jsxs)(g,{children:[(0,w.jsxs)(t,{children:[(0,w.jsx)(c,{tone:`danger`,children:(0,w.jsx)(y,{icon:b,size:20})}),(0,w.jsx)(s,{children:e.discardTitle}),(0,w.jsx)(r,{children:e.discardText})]}),(0,w.jsxs)(_,{children:[(0,w.jsx)(o,{render:(0,w.jsx)(i,{tone:`ghost`}),children:e.backToEdit}),(0,w.jsx)(o,{render:(0,w.jsx)(i,{tone:`danger`}),children:e.discardIt})]})]})]})})})]})}export{O as default,T as meta};