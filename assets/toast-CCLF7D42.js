import{Dc as e,Gc as t,Kc as n,Ms as r,ci as i,mr as a,oi as o,pr as s,uc as c,ys as l}from"./index-DxttYhgb.js";import{i as u,n as d,r as f,t as p}from"./toast-D_qv_cy_.js";var m=n(t(),1),h=c(),g={title:{ja:`トースト`,zh:`轻提示`,en:`Toast`},group:`overlays`,order:9},_=o({ja:{imperative:`呼び出して出す`,imperativeNote:`ポインターを重ねているあいだは消えません。右か下へ払うと閉じます。`,declarative:`状態に合わせて出す`,declarativeNote:`描画しているあいだ表示されます。エラーが続いていることを知らせるときに使います。`,content:`中身`,copied:`リンクをコピーしました`,oneLine:`一行`,sharedTitle:`議事録を共有しました`,sharedText:`参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。`,withTitle:`見出しと説明`,several:`続けて出す`,added:e=>`宿題を${e}件追加しました`,tones:`色調`,success:`成功`,failure:`失敗`,saved:`変更を保存しました`,notSaved:`保存できませんでした`,offline:`通信が切れています。接続を確認してください。`,action:`操作つき`,removed:`議題「来期の採用計画」を削除しました`,undo:`元に戻す`,restored:`元に戻しました`,withUndo:`取り消せる削除`,writing:`要約を作成しています…`,written:`要約を作成しました`,notWritten:`要約を作成できませんでした`,follows:`状態に従う`,clear:`エラーを解消する`,raise:`エラーを起こす`,retry:`再試行`,listFailed:`チェックリストを更新できませんでした`,recordingError:`録音のエラー`,micFailed:`録音を開始できませんでした。マイクの権限を確認してください。`},zh:{imperative:`命令式`,imperativeNote:`悬停时计时暂停，可向右或向下滑走。`,declarative:`声明式`,declarativeNote:`只要还在渲染就一直显示，适合持续存在的错误。`,content:`内容`,copied:`已复制链接`,oneLine:`一行`,sharedTitle:`已分享会议纪要`,sharedText:`已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。`,withTitle:`标题与说明`,several:`连续多条`,added:e=>`已添加 ${e} 条待办`,tones:`色调`,success:`成功`,failure:`失败`,saved:`更改已保存`,notSaved:`未能保存`,offline:`网络已断开，请检查连接。`,action:`操作`,removed:`已删除议题“下一季度招聘计划”`,undo:`撤销`,restored:`已恢复`,withUndo:`带撤销按钮`,writing:`正在生成摘要…`,written:`摘要已生成`,notWritten:`未能生成摘要`,follows:`跟随状态`,clear:`消除错误`,raise:`触发错误`,retry:`重试`,listFailed:`未能更新检查清单`,recordingError:`录音出错`,micFailed:`未能开始录音。请检查麦克风权限。`},en:{imperative:`Called from code`,imperativeNote:`It waits while the pointer rests on it. Swipe it right or down to dismiss it.`,declarative:`Tied to a state`,declarativeNote:`It shows for as long as it is rendered. Use it for an error that persists.`,content:`Content`,copied:`Link copied`,oneLine:`One line`,sharedTitle:`The minutes are shared`,sharedText:`Six guests were told by email. You can change who has access in the meeting settings.`,withTitle:`Title and text`,several:`Several in a row`,added:e=>`${e} follow-ups added`,tones:`Tones`,success:`Success`,failure:`Failure`,saved:`Changes saved`,notSaved:`Could not save`,offline:`You are offline. Check your connection.`,action:`With an action`,removed:`“Hiring next quarter” was deleted`,undo:`Undo`,restored:`Restored`,withUndo:`Delete with undo`,writing:`Writing the summary…`,written:`The summary is ready`,notWritten:`The summary could not be written`,follows:`Follows a state`,clear:`Clear the error`,raise:`Cause an error`,retry:`Try again`,listFailed:`The checklist could not be updated`,recordingError:`Recording error`,micFailed:`Recording could not start. Check the microphone permission.`}}),v=e=>new Promise(t=>{setTimeout(t,e)});function y(){let e=i(_),t=u(),[n,a]=(0,m.useState)(1);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(s,{label:e.content,children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({description:e.copied}),children:e.oneLine}),(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({title:e.sharedTitle,description:e.sharedText}),children:e.withTitle}),(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{t.add({description:e.added(n)}),a(n+1)},children:e.several})]}),(0,h.jsxs)(s,{label:e.tones,children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({type:`success`,description:e.saved}),children:e.success}),(0,h.jsx)(r,{tone:`secondary`,onClick:()=>t.add({type:`danger`,priority:`high`,timeout:0,title:e.notSaved,description:e.offline}),children:e.failure})]}),(0,h.jsxs)(s,{label:e.action,children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{let n=t.add({description:e.removed,actionProps:{children:e.undo,onClick:()=>{t.close(n),t.add({type:`success`,description:e.restored})}}})},children:e.withUndo}),(0,h.jsx)(r,{tone:`secondary`,onClick:()=>{t.promise(v(1800),{loading:e.writing,success:e.written,error:e.notWritten})},children:`Promise`})]})]})}function b(){let t=i(_),[n,o]=(0,m.useState)(!1),[c,u]=(0,m.useState)(!1);return(0,h.jsxs)(d,{children:[(0,h.jsx)(a,{title:t.imperative,props:[`useToast`],note:t.imperativeNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { useToast } from "./ui/toast";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function Imperative() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ description: "リンクをコピーしました" })}
        >
          一行
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({
              title: "議事録を共有しました",
              description: "参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
            })
          }
        >
          見出しと説明
        </Button>
        <Button
          tone="secondary"
          onClick={() => {
            toast.add({
              description: (count) => \`\\u5BBF\\u984C\\u3092\${count}\\u4EF6\\u8FFD\\u52A0\\u3057\\u307E\\u3057\\u305F\`(count),
            });
            setCount(count + 1);
          }}
        >
          続けて出す
        </Button>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ type: "success", description: "変更を保存しました" })}
        >
          成功
        </Button>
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
        <Button
          tone="secondary"
          onClick={() => {
            void toast.promise(wait(1800), {
              loading: "要約を作成しています…",
              success: "要約を作成しました",
              error: "要約を作成できませんでした",
            });
          }}
        >
          Promise
        </Button>
      
    </>
  );
}

<Imperative />`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { useToast } from "./ui/toast";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function Imperative() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ description: "已复制链接" })}
        >
          一行
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({
              title: "已分享会议纪要",
              description: "已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。",
            })
          }
        >
          标题与说明
        </Button>
        <Button
          tone="secondary"
          onClick={() => {
            toast.add({
              description: (count) => \`\\u5DF2\\u6DFB\\u52A0 \${count} \\u6761\\u5F85\\u529E\`(count),
            });
            setCount(count + 1);
          }}
        >
          连续多条
        </Button>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ type: "success", description: "更改已保存" })}
        >
          成功
        </Button>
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
        <Button
          tone="secondary"
          onClick={() => {
            void toast.promise(wait(1800), {
              loading: "正在生成摘要…",
              success: "摘要已生成",
              error: "未能生成摘要",
            });
          }}
        >
          Promise
        </Button>
      
    </>
  );
}

<Imperative />`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { useToast } from "./ui/toast";

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

function Imperative() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ description: "Link copied" })}
        >
          One line
        </Button>
        <Button
          tone="secondary"
          onClick={() =>
            toast.add({
              title: "The minutes are shared",
              description: "Six guests were told by email. You can change who has access in the meeting settings.",
            })
          }
        >
          Title and text
        </Button>
        <Button
          tone="secondary"
          onClick={() => {
            toast.add({
              description: (count) => \`\${count} follow-ups added\`(count),
            });
            setCount(count + 1);
          }}
        >
          Several in a row
        </Button>
      
        <Button
          tone="secondary"
          onClick={() => toast.add({ type: "success", description: "Changes saved" })}
        >
          Success
        </Button>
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
        <Button
          tone="secondary"
          onClick={() => {
            void toast.promise(wait(1800), {
              loading: "Writing the summary…",
              success: "The summary is ready",
              error: "The summary could not be written",
            });
          }}
        >
          Promise
        </Button>
      
    </>
  );
}

<Imperative />`},children:(0,h.jsx)(y,{})}),(0,h.jsxs)(a,{title:t.declarative,props:[`Toast`],note:t.declarativeNote,code:{ja:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastStack } from "./ui/toast";

const [failed, setFailed] = useState(false);
const [legacy, setLegacy] = useState(false);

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

<Button tone="secondary" onClick={() => setLegacy(!legacy)}>
  録音のエラー
</Button>
{legacy && (
  <ToastStack>
    <Toast urgent onClose={() => setLegacy(false)}>
      録音を開始できませんでした。マイクの権限を確認してください。
    </Toast>
  </ToastStack>
)}`,zh:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastStack } from "./ui/toast";

const [failed, setFailed] = useState(false);
const [legacy, setLegacy] = useState(false);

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

<Button tone="secondary" onClick={() => setLegacy(!legacy)}>
  录音出错
</Button>
{legacy && (
  <ToastStack>
    <Toast urgent onClose={() => setLegacy(false)}>
      未能开始录音。请检查麦克风权限。
    </Toast>
  </ToastStack>
)}`,en:`import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Toast, ToastStack } from "./ui/toast";

const [failed, setFailed] = useState(false);
const [legacy, setLegacy] = useState(false);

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

<Button tone="secondary" onClick={() => setLegacy(!legacy)}>
  Recording error
</Button>
{legacy && (
  <ToastStack>
    <Toast urgent onClose={() => setLegacy(false)}>
      Recording could not start. Check the microphone permission.
    </Toast>
  </ToastStack>
)}`},children:[(0,h.jsxs)(s,{label:t.follows,children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>o(!n),children:n?t.clear:t.raise}),n&&(0,h.jsx)(p,{urgent:!0,tone:`danger`,action:(0,h.jsx)(r,{tone:`ghost`,size:`compact`,leading:(0,h.jsx)(l,{icon:e}),onClick:()=>o(!1),children:t.retry}),onClose:()=>o(!1),children:t.listFailed})]}),(0,h.jsxs)(s,{name:`ToastStack`,children:[(0,h.jsx)(r,{tone:`secondary`,onClick:()=>u(!c),children:t.recordingError}),c&&(0,h.jsx)(f,{children:(0,h.jsx)(p,{urgent:!0,onClose:()=>u(!1),children:t.micFailed})})]})]})]})}export{b as default,g as meta};