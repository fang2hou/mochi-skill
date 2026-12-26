import{Dc as e,Gc as t,Kc as n,Ms as r,ci as i,cr as a,oi as o,sr as s,uc as c,ys as l}from"./index-xfvUetMA.js";import{i as u,n as d,r as f,t as p}from"./toast-CXpyHAwC.js";var m=n(t(),1),h=c(),g={title:{ja:`トースト`,zh:`轻提示`,en:`Toast`},group:`overlays`,order:9},_=o({ja:{basic:`基本`,promise:`処理を追う`,summarise:`要約を作成`,stack:`プロバイダーなし`,stackNote:`ToastStack は単独でも使え、プロバイダーの下ではその並びに加わります。`,imperativeNote:`ポインターを重ねているあいだは消えません。右か下へ払うと閉じます。`,declarative:`状態に合わせて出す`,declarativeNote:`描画しているあいだ表示されます。エラーが続いていることを知らせるときに使います。`,copied:`リンクをコピーしました`,oneLine:`一行`,sharedTitle:`議事録を共有しました`,sharedText:`参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。`,withTitle:`見出しと説明`,several:`続けて出す`,added:e=>`宿題を${e}件追加しました`,success:`成功`,failure:`失敗`,saved:`変更を保存しました`,notSaved:`保存できませんでした`,offline:`通信が切れています。接続を確認してください。`,action:`操作つき`,removed:`議題「来期の採用計画」を削除しました`,undo:`元に戻す`,restored:`元に戻しました`,withUndo:`取り消せる削除`,writing:`要約を作成しています…`,written:`要約を作成しました`,notWritten:`要約を作成できませんでした`,clear:`エラーを解消する`,raise:`エラーを起こす`,retry:`再試行`,listFailed:`チェックリストを更新できませんでした`,recordingError:`録音のエラー`,micFailed:`録音を開始できませんでした。マイクの権限を確認してください。`},zh:{basic:`基本用法`,promise:`跟随处理进度`,summarise:`生成摘要`,stack:`不用 Provider`,stackNote:`ToastStack 可以单独使用，放在 Provider 里时会并入同一组。`,imperativeNote:`悬停时计时暂停，可向右或向下滑走。`,declarative:`声明式`,declarativeNote:`只要还在渲染就一直显示，适合持续存在的错误。`,copied:`已复制链接`,oneLine:`一行`,sharedTitle:`已分享会议纪要`,sharedText:`已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。`,withTitle:`标题与说明`,several:`连续多条`,added:e=>`已添加 ${e} 条待办`,success:`成功`,failure:`失败`,saved:`更改已保存`,notSaved:`未能保存`,offline:`网络已断开，请检查连接。`,action:`操作`,removed:`已删除议题“下一季度招聘计划”`,undo:`撤销`,restored:`已恢复`,withUndo:`带撤销按钮`,writing:`正在生成摘要…`,written:`摘要已生成`,notWritten:`未能生成摘要`,clear:`消除错误`,raise:`触发错误`,retry:`重试`,listFailed:`未能更新检查清单`,recordingError:`录音出错`,micFailed:`未能开始录音。请检查麦克风权限。`},en:{basic:`Basic`,promise:`Following a promise`,summarise:`Summarise`,stack:`Without a provider`,stackNote:`ToastStack works on its own, and under a provider it joins that stack.`,imperativeNote:`It waits while the pointer rests on it. Swipe it right or down to dismiss it.`,declarative:`Tied to a state`,declarativeNote:`It shows for as long as it is rendered. Use it for an error that persists.`,copied:`Link copied`,oneLine:`One line`,sharedTitle:`The minutes are shared`,sharedText:`Six guests were told by email. You can change who has access in the meeting settings.`,withTitle:`Title and text`,several:`Several in a row`,added:e=>`${e} follow-ups added`,success:`Success`,failure:`Failure`,saved:`Changes saved`,notSaved:`Could not save`,offline:`You are offline. Check your connection.`,action:`With an action`,removed:`“Hiring next quarter” was deleted`,undo:`Undo`,restored:`Restored`,withUndo:`Delete with undo`,writing:`Writing the summary…`,written:`The summary is ready`,notWritten:`The summary could not be written`,clear:`Clear the error`,raise:`Cause an error`,retry:`Try again`,listFailed:`The checklist could not be updated`,recordingError:`Recording error`,micFailed:`Recording could not start. Check the microphone permission.`}});function v(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({description:e.copied}),children:e.oneLine})}function y(){return(0,h.jsx)(d,{children:(0,h.jsx)(v,{})})}function b(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({title:e.sharedTitle,description:e.sharedText}),children:e.withTitle})}function x(){return(0,h.jsx)(d,{children:(0,h.jsx)(b,{})})}function S(){let e=i(_),t=u(),[n,a]=(0,m.useState)(1);return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{t.add({description:e.added(n)}),a(n+1)},children:e.several})}function C(){return(0,h.jsx)(d,{children:(0,h.jsx)(S,{})})}function w(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({type:`success`,description:e.saved}),children:e.success})}function T(){return(0,h.jsx)(d,{children:(0,h.jsx)(w,{})})}function E(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({type:`danger`,priority:`high`,timeout:0,title:e.notSaved,description:e.offline}),children:e.failure})}function D(){return(0,h.jsx)(d,{children:(0,h.jsx)(E,{})})}function O(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{let n=t.add({description:e.removed,actionProps:{children:e.undo,onClick:()=>{t.close(n),t.add({type:`success`,description:e.restored})}}})},children:e.withUndo})}function k(){return(0,h.jsx)(d,{children:(0,h.jsx)(O,{})})}function A(){let e=i(_),t=u();return(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{let n=new Promise(e=>window.setTimeout(e,1800));t.promise(n,{loading:e.writing,success:e.written,error:e.notWritten})},children:e.summarise})}function j(){return(0,h.jsx)(d,{children:(0,h.jsx)(A,{})})}function M(){let t=i(_),[n,a]=(0,m.useState)(!1);return(0,h.jsxs)(d,{children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>a(!n),children:n?t.clear:t.raise}),n&&(0,h.jsx)(p,{urgent:!0,tone:`danger`,action:(0,h.jsx)(r,{tone:`ghost`,size:`compact`,leading:(0,h.jsx)(l,{icon:e}),onClick:()=>a(!1),children:t.retry}),onClose:()=>a(!1),children:t.listFailed})]})}function N(){let e=i(_),[t,n]=(0,m.useState)(!1);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>n(!t),children:e.recordingError}),t&&(0,h.jsx)(f,{children:(0,h.jsx)(p,{urgent:!0,onClose:()=>n(!1),children:e.micFailed})})]})}function P(){let e=i(_);return(0,h.jsxs)(a,{children:[(0,h.jsx)(s,{id:`basic`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.basic,note:e.imperativeNote,of:y}),(0,h.jsx)(s,{id:`with-title`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.withTitle,of:x}),(0,h.jsx)(s,{id:`several`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({
          description: \`\\u5BBF\\u984C\\u3092\${count}\\u4EF6\\u8FFD\\u52A0\\u3057\\u307E\\u3057\\u305F\`,
        });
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
        toast.add({
          description: \`\\u5DF2\\u6DFB\\u52A0 \${count} \\u6761\\u5F85\\u529E\`,
        });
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
}`},needs:[],title:e.several,of:C}),(0,h.jsx)(s,{id:`success`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.success,of:T}),(0,h.jsx)(s,{id:`failure`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.failure,of:D}),(0,h.jsx)(s,{id:`undo`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.action,of:k}),(0,h.jsx)(s,{id:`waiting`,code:{ja:`import { Button } from "./ui/button";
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
}`},needs:[],title:e.promise,of:j}),(0,h.jsx)(s,{id:`while-true`,code:{ja:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        {failed ? "エラーを解消する" : "エラーを起こす"}
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCcw} />}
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
}`,zh:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        {failed ? "消除错误" : "触发错误"}
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCcw} />}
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
}`,en:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        {failed ? "Clear the error" : "Cause an error"}
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCcw} />}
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
}`},needs:[],title:e.declarative,note:e.declarativeNote,of:M}),(0,h.jsx)(s,{id:`without-provider`,code:{ja:`import { useState } from "react";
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
}`},needs:[],title:e.stack,note:e.stackNote,of:N})]})}export{P as default,g as meta};