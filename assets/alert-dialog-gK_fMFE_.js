import{Jr as e,Ps as t,Qc as n,Qr as r,Wr as i,Xr as a,Yc as o,Yr as s,Zc as c,ci as l,dr as u,fc as d,fr as f,ft as p,ht as m,mt as h,pt as g,qr as _,ui as v,xs as y}from"./index-Bz7w2ZOD.js";import{t as b}from"./trash-BxwXeKmb.js";var x={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};x.node;var S=o(x),C=n(c(),1),w=d(),T={title:{ja:`確認ダイアログ`,zh:`确认对话框`,en:`Alert dialog`},group:`overlays`,order:2},E=l({ja:{danger:`取り返しのつかない操作`,warning:`注意が必要な操作`,locked:`処理中は閉じない`,lockedNote:`処理が終わるまで、ダイアログは閉じず、ボタンも押せません。`,confirm:`確認を一行で`,confirmNote:`フォーカスは初めにキャンセルに置かれ、背景をクリックしても閉じません。`,end:`会議を終了`,endTitle:`会議を終了しますか？`,endText:`録音を止めて、議事録の作成を始めます。`,endIt:`終了する`,remove:`会議を削除`,removeTitle:`この会議を削除しますか？`,removeText:`議事録と録音も削除され、元に戻せません。`,removeIt:`削除する`,overwrite:`上書きして保存`,overwriteTitle:`ほかの人の変更を上書きしますか？`,overwriteText:`3分前に、別の参加者がこのメモを書き換えています。`,overwriteIt:`上書きする`,parts:`部品を組み合わせる`,partsNote:`AlertDialog の各部品で、自由に組み立てられます。`,discard:`下書きを破棄`,discardTitle:`下書きを破棄しますか？`,discardText:`書きかけのメモは保存されていません。`,backToEdit:`編集に戻る`,discardIt:`破棄する`},zh:{danger:`无法撤销的操作`,warning:`需要留意的操作`,locked:`处理中不能关闭`,lockedNote:`处理完成之前，对话框不会关闭，按钮也按不了。`,confirm:`一行即可的确认`,confirmNote:`焦点先落在取消上，点击背景不会关闭。`,end:`结束会议`,endTitle:`要结束会议吗？`,endText:`将停止录音，并开始整理会议纪要。`,endIt:`结束`,remove:`删除会议`,removeTitle:`要删除这次会议吗？`,removeText:`会议纪要和录音也会一并删除，无法恢复。`,removeIt:`删除`,overwrite:`覆盖并保存`,overwriteTitle:`要覆盖别人的更改吗？`,overwriteText:`3 分钟前，另一位参会人改过这份备忘。`,overwriteIt:`覆盖`,parts:`自由组合`,partsNote:`用 AlertDialog 的各个部件自行搭配。`,discard:`放弃草稿`,discardTitle:`要放弃草稿吗？`,discardText:`写到一半的备忘还没有保存。`,backToEdit:`继续编辑`,discardIt:`放弃`},en:{danger:`What cannot be undone`,warning:`What needs care`,locked:`Locked while it works`,lockedNote:`Until the work is done, the dialog stays and its buttons rest.`,confirm:`A confirmation in one line`,confirmNote:`The focus starts on Cancel, and a click on the backdrop does not close it.`,end:`End meeting`,endTitle:`End the meeting?`,endText:`The recording stops and the minutes are written.`,endIt:`End`,remove:`Delete meeting`,removeTitle:`Delete this meeting?`,removeText:`The minutes and the recording go with it. This cannot be undone.`,removeIt:`Delete`,overwrite:`Save over it`,overwriteTitle:`Overwrite someone else’s changes?`,overwriteText:`Another guest changed this note three minutes ago.`,overwriteIt:`Overwrite`,parts:`Built from its parts`,partsNote:`Put the parts of AlertDialog together as you need.`,discard:`Discard draft`,discardTitle:`Discard the draft?`,discardText:`The note you began has not been saved.`,backToEdit:`Keep editing`,discardIt:`Discard`}});function D(){let e=v(E),[n,r]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(t,{tone:`secondary`,onClick:()=>r(!0),children:e.end}),(0,w.jsx)(m,{open:n,icon:S,title:e.endTitle,body:e.endText,confirmLabel:e.endIt,onCancel:()=>r(!1),onConfirm:()=>r(!1)})]})}function O(){let e=v(E),[n,r]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(t,{tone:`danger-soft`,onClick:()=>r(!0),children:e.remove}),(0,w.jsx)(m,{open:n,tone:`danger`,icon:b,title:e.removeTitle,body:e.removeText,confirmLabel:e.removeIt,onCancel:()=>r(!1),onConfirm:()=>r(!1)})]})}function k(){let e=v(E),[n,r]=(0,C.useState)(!1);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(t,{tone:`warning-soft`,onClick:()=>r(!0),children:e.overwrite}),(0,w.jsx)(m,{open:n,tone:`warning`,title:e.overwriteTitle,body:e.overwriteText,confirmLabel:e.overwriteIt,onCancel:()=>r(!1),onConfirm:()=>r(!1)})]})}function A(){let e=v(E),[n,r]=(0,C.useState)(!1),[i,a]=(0,C.useState)(!1);return(0,C.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>{a(!1),r(!1)},2e3);return()=>window.clearTimeout(e)},[i]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(t,{tone:`danger-soft`,onClick:()=>r(!0),children:e.remove}),(0,w.jsx)(m,{open:n,tone:`danger`,icon:b,title:e.removeTitle,body:e.removeText,confirmLabel:e.removeIt,locked:i,onCancel:()=>r(!1),onConfirm:()=>a(!0)})]})}function j(){let n=v(E);return(0,w.jsxs)(p,{children:[(0,w.jsx)(h,{render:(0,w.jsx)(t,{tone:`secondary`}),children:n.discard}),(0,w.jsxs)(g,{children:[(0,w.jsxs)(s,{children:[(0,w.jsx)(a,{tone:`danger`,children:(0,w.jsx)(y,{icon:b,size:20})}),(0,w.jsx)(r,{children:n.discardTitle}),(0,w.jsx)(_,{children:n.discardText})]}),(0,w.jsxs)(e,{children:[(0,w.jsx)(i,{render:(0,w.jsx)(t,{tone:`ghost`}),children:n.backToEdit}),(0,w.jsx)(i,{render:(0,w.jsx)(t,{tone:`danger`}),children:n.discardIt})]})]})]})}function M(){let e=v(E);return(0,w.jsxs)(f,{children:[(0,w.jsx)(u,{id:`basic`,code:{ja:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        会議を終了
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="会議を終了しますか？"
        body="録音を止めて、議事録の作成を始めます。"
        confirmLabel="終了する"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        结束会议
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="要结束会议吗？"
        body="将停止录音，并开始整理会议纪要。"
        confirmLabel="结束"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        End meeting
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="End the meeting?"
        body="The recording stops and the minutes are written."
        confirmLabel="End"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`},needs:{parts:[],packages:[]},title:e.confirm,note:e.confirmNote,of:D}),(0,w.jsx)(u,{id:`danger`,code:{ja:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        会議を削除
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="この会議を削除しますか？"
        body="議事録と録音も削除され、元に戻せません。"
        confirmLabel="削除する"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        删除会议
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="要删除这次会议吗？"
        body="会议纪要和录音也会一并删除，无法恢复。"
        confirmLabel="删除"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Delete meeting
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Delete this meeting?"
        body="The minutes and the recording go with it. This cannot be undone."
        confirmLabel="Delete"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`},needs:{parts:[],packages:[]},title:e.danger,of:O}),(0,w.jsx)(u,{id:`warning`,code:{ja:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        上書きして保存
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="ほかの人の変更を上書きしますか？"
        body="3分前に、別の参加者がこのメモを書き換えています。"
        confirmLabel="上書きする"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,zh:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        覆盖并保存
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="要覆盖别人的更改吗？"
        body="3 分钟前，另一位参会人改过这份备忘。"
        confirmLabel="覆盖"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,en:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        Save over it
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="Overwrite someone else’s changes?"
        body="Another guest changed this note three minutes ago."
        confirmLabel="Overwrite"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`},needs:{parts:[],packages:[]},title:e.warning,of:k}),(0,w.jsx)(u,{id:`locked`,code:{ja:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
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
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        会議を削除
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="この会議を削除しますか？"
        body="議事録と録音も削除され、元に戻せません。"
        confirmLabel="削除する"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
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
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        删除会议
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="要删除这次会议吗？"
        body="会议纪要和录音也会一并删除，无法恢复。"
        confirmLabel="删除"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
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
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Delete meeting
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Delete this meeting?"
        body="The minutes and the recording go with it. This cannot be undone."
        confirmLabel="Delete"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`},needs:{parts:[],packages:[]},title:e.locked,note:e.lockedNote,of:A}),(0,w.jsx)(u,{id:`from-parts`,code:{ja:`import { Trash2 } from "lucide-react";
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

export function FromParts() {
  return (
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
          <AlertDialogDescription>
            書きかけのメモは保存されていません。
          </AlertDialogDescription>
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
    </AlertDialog>
  );
}`,zh:`import { Trash2 } from "lucide-react";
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

export function FromParts() {
  return (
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
          <AlertDialogDescription>
            写到一半的备忘还没有保存。
          </AlertDialogDescription>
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
    </AlertDialog>
  );
}`,en:`import { Trash2 } from "lucide-react";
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

export function FromParts() {
  return (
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
          <AlertDialogDescription>
            The note you began has not been saved.
          </AlertDialogDescription>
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
    </AlertDialog>
  );
}`},needs:{parts:[],packages:[]},title:e.parts,note:e.partsNote,of:j})]})}export{M as default,T as meta};