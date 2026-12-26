import{$c as e,Fs as t,Pc as n,Pr as r,Qc as i,Ss as a,ci as o,dr as s,fr as c,pc as l,ui as u}from"./index-BEZZwldl.js";import{i as d,n as f,r as p,t as m}from"./toast-DGoevC61.js";var h=e(i(),1),g=l(),_={title:{ja:`トースト`,zh:`轻提示`,en:`Toast`},group:`overlays`,order:9},v=o({ja:{basic:`基本`,promise:`処理を追う`,summarise:`要約を作成`,stack:`プロバイダーなし`,stackNote:`ToastStack は単独でも使え、プロバイダーの下ではその並びに加わります。`,imperativeNote:`ポインターを重ねているあいだは消えません。右か下へ払うと閉じます。`,declarative:`状態に合わせて出す`,declarativeNote:`描画しているあいだ表示されます。エラーが続いていることを知らせるときに使います。`,copied:`リンクをコピーしました`,oneLine:`一行`,sharedTitle:`議事録を共有しました`,sharedText:`参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。`,withTitle:`見出しと説明`,several:`続けて出す`,added:e=>`宿題を${e}件追加しました`,success:`成功`,failure:`失敗`,saved:`変更を保存しました`,notSaved:`保存できませんでした`,offline:`通信が切れています。接続を確認してください。`,action:`操作つき`,removed:`議題「来期の採用計画」を削除しました`,undo:`元に戻す`,restored:`元に戻しました`,withUndo:`取り消せる削除`,writing:`要約を作成しています…`,written:`要約を作成しました`,notWritten:`要約を作成できませんでした`,clear:`エラーを解消する`,raise:`エラーを起こす`,retry:`再試行`,listFailed:`チェックリストを更新できませんでした`,recordingError:`録音のエラー`,micFailed:`録音を開始できませんでした。マイクの権限を確認してください。`},zh:{basic:`基本用法`,promise:`跟随处理进度`,summarise:`生成摘要`,stack:`不用 Provider`,stackNote:`ToastStack 可以单独使用，放在 Provider 里时会并入同一组。`,imperativeNote:`悬停时计时暂停，可向右或向下滑走。`,declarative:`声明式`,declarativeNote:`只要还在渲染就一直显示，适合持续存在的错误。`,copied:`已复制链接`,oneLine:`一行`,sharedTitle:`已分享会议纪要`,sharedText:`已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。`,withTitle:`标题与说明`,several:`连续多条`,added:e=>`已添加 ${e} 条待办`,success:`成功`,failure:`失败`,saved:`更改已保存`,notSaved:`未能保存`,offline:`网络已断开，请检查连接。`,action:`操作`,removed:`已删除议题“下一季度招聘计划”`,undo:`撤销`,restored:`已恢复`,withUndo:`带撤销按钮`,writing:`正在生成摘要…`,written:`摘要已生成`,notWritten:`未能生成摘要`,clear:`消除错误`,raise:`触发错误`,retry:`重试`,listFailed:`未能更新检查清单`,recordingError:`录音出错`,micFailed:`未能开始录音。请检查麦克风权限。`},en:{basic:`Basic`,promise:`Following a promise`,summarise:`Summarise`,stack:`Without a provider`,stackNote:`ToastStack works on its own, and under a provider it joins that stack.`,imperativeNote:`It waits while the pointer rests on it. Swipe it right or down to dismiss it.`,declarative:`Tied to a state`,declarativeNote:`It shows for as long as it is rendered. Use it for an error that persists.`,copied:`Link copied`,oneLine:`One line`,sharedTitle:`The minutes are shared`,sharedText:`Six guests were told by email. You can change who has access in the meeting settings.`,withTitle:`Title and text`,several:`Several in a row`,added:e=>`${e} follow-ups added`,success:`Success`,failure:`Failure`,saved:`Changes saved`,notSaved:`Could not save`,offline:`You are offline. Check your connection.`,action:`With an action`,removed:`“Hiring next quarter” was deleted`,undo:`Undo`,restored:`Restored`,withUndo:`Delete with undo`,writing:`Writing the summary…`,written:`The summary is ready`,notWritten:`The summary could not be written`,clear:`Clear the error`,raise:`Cause an error`,retry:`Try again`,listFailed:`The checklist could not be updated`,recordingError:`Recording error`,micFailed:`Recording could not start. Check the microphone permission.`}});function y(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({description:e.copied}),children:e.oneLine})}function b(){return(0,g.jsx)(f,{children:(0,g.jsx)(y,{})})}function x(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({title:e.sharedTitle,description:e.sharedText}),children:e.withTitle})}function S(){return(0,g.jsx)(f,{children:(0,g.jsx)(x,{})})}function C(){let e=u(v),n=d(),[r,i]=(0,h.useState)(1);return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{n.add({description:e.added(r)}),i(r+1)},children:e.several})}function w(){return(0,g.jsx)(f,{children:(0,g.jsx)(C,{})})}function T(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({type:`success`,description:e.saved}),children:e.success})}function E(){return(0,g.jsx)(f,{children:(0,g.jsx)(T,{})})}function D(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>n.add({type:`danger`,priority:`high`,timeout:0,title:e.notSaved,description:e.offline}),children:e.failure})}function O(){return(0,g.jsx)(f,{children:(0,g.jsx)(D,{})})}function k(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{let t=n.add({description:e.removed,actionProps:{children:e.undo,onClick:()=>{n.close(t),n.add({type:`success`,description:e.restored})}}})},children:e.withUndo})}function A(){return(0,g.jsx)(f,{children:(0,g.jsx)(k,{})})}function j(){let e=u(v),n=d();return(0,g.jsx)(t,{tone:`secondary`,onClick:()=>{let t=new Promise(e=>window.setTimeout(e,1800));n.promise(t,{loading:e.writing,success:e.written,error:e.notWritten})},children:e.summarise})}function M(){return(0,g.jsx)(f,{children:(0,g.jsx)(j,{})})}function N(){let e=u(v),[i,o]=(0,h.useState)(!1);return(0,g.jsxs)(f,{children:[(0,g.jsx)(t,{tone:`secondary`,onClick:()=>o(!i),children:(0,g.jsx)(r,{current:i?e.clear:e.raise,variants:[e.clear,e.raise],align:`center`})}),i&&(0,g.jsx)(m,{urgent:!0,tone:`danger`,action:(0,g.jsx)(t,{tone:`ghost`,size:`compact`,leading:(0,g.jsx)(a,{icon:n}),onClick:()=>o(!1),children:e.retry}),onClose:()=>o(!1),children:e.listFailed})]})}function P(){let e=u(v),[n,r]=(0,h.useState)(!1);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(t,{tone:`secondary`,onClick:()=>r(!n),children:e.recordingError}),n&&(0,g.jsx)(p,{children:(0,g.jsx)(m,{urgent:!0,onClose:()=>r(!1),children:e.micFailed})})]})}function F(){let e=u(v);return(0,g.jsxs)(c,{children:[(0,g.jsx)(s,{id:`basic`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "リンクをコピーしました" })}
    >
      一行
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "已复制链接" })}
    >
      一行
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "Link copied" })}
    >
      One line
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.imperativeNote,of:b}),(0,g.jsx)(s,{id:`with-title`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "議事録を共有しました",
          description:
            "参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
        })
      }
    >
      見出しと説明
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "已分享会议纪要",
          description:
            "已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。",
        })
      }
    >
      标题与说明
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "The minutes are shared",
          description:
            "Six guests were told by email. You can change who has access in the meeting settings.",
        })
      }
    >
      Title and text
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.withTitle,of:S}),(0,g.jsx)(s,{id:`several`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`宿題を\${count}件追加しました\` });
        setCount(count + 1);
      }}
    >
      続けて出す
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`已添加 \${count} 条待办\` });
        setCount(count + 1);
      }}
    >
      连续多条
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`\${count} follow-ups added\` });
        setCount(count + 1);
      }}
    >
      Several in a row
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.several,of:w}),(0,g.jsx)(s,{id:`success`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ type: "success", description: "変更を保存しました" })
      }
    >
      成功
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ type: "success", description: "更改已保存" })}
    >
      成功
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ type: "success", description: "Changes saved" })
      }
    >
      Success
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.success,of:E}),(0,g.jsx)(s,{id:`failure`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function FailToSave() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: "保存できませんでした",
          description: "通信が切れています。接続を確認してください。",
        })
      }
    >
      失敗
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function FailToSave() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: "未能保存",
          description: "网络已断开，请检查连接。",
        })
      }
    >
      失败
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function FailToSave() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: "Could not save",
          description: "You are offline. Check your connection.",
        })
      }
    >
      Failure
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.failure,of:O}),(0,g.jsx)(s,{id:`undo`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "議題「来期の採用計画」を削除しました",
          actionProps: {
            children: "元に戻す",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "元に戻しました" });
            },
          },
        });
      }}
    >
      取り消せる削除
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "已删除议题“下一季度招聘计划”",
          actionProps: {
            children: "撤销",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "已恢复" });
            },
          },
        });
      }}
    >
      带撤销按钮
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "“Hiring next quarter” was deleted",
          actionProps: {
            children: "Undo",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "Restored" });
            },
          },
        });
      }}
    >
      Delete with undo
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.action,of:A}),(0,g.jsx)(s,{id:`waiting`,code:{ja:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "要約を作成しています…",
          success: "要約を作成しました",
          error: "要約を作成できませんでした",
        });
      }}
    >
      要約を作成
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,zh:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "正在生成摘要…",
          success: "摘要已生成",
          error: "未能生成摘要",
        });
      }}
    >
      生成摘要
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,en:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "Writing the summary…",
          success: "The summary is ready",
          error: "The summary could not be written",
        });
      }}
    >
      Summarise
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.promise,of:M}),(0,g.jsx)(s,{id:`while-true`,code:{ja:`import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { StableText } from "./ui/stable-text";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <StableText
          current={failed ? "エラーを解消する" : "エラーを起こす"}
          variants={["エラーを解消する", "エラーを起こす"]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              再試行
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          チェックリストを更新できませんでした
        </Toast>
      )}
    </ToastProvider>
  );
}`,zh:`import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { StableText } from "./ui/stable-text";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <StableText
          current={failed ? "消除错误" : "触发错误"}
          variants={["消除错误", "触发错误"]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              重试
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          未能更新检查清单
        </Toast>
      )}
    </ToastProvider>
  );
}`,en:`import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { StableText } from "./ui/stable-text";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <StableText
          current={failed ? "Clear the error" : "Cause an error"}
          variants={["Clear the error", "Cause an error"]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              Try again
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          The checklist could not be updated
        </Toast>
      )}
    </ToastProvider>
  );
}`},needs:{parts:[`stable-text`],packages:[]},title:e.declarative,note:e.declarativeNote,of:N}),(0,g.jsx)(s,{id:`without-provider`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        録音のエラー
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            録音を開始できませんでした。マイクの権限を確認してください。
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        录音出错
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            未能开始录音。请检查麦克风权限。
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        Recording error
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            Recording could not start. Check the microphone permission.
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`},needs:{parts:[],packages:[]},title:e.stack,note:e.stackNote,of:P})]})}export{F as default,_ as meta};