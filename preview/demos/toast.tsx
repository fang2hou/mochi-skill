import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { StableText } from "../../registry/ui/stable-text";
import {
  Toast,
  ToastProvider,
  ToastStack,
  useToast,
} from "../../registry/ui/toast";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "トースト", zh: "轻提示", en: "Toast" },
  group: "overlays",
  order: 9,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    promise: "処理を追う",
    summarise: "要約を作成",
    stack: "プロバイダーなし",
    stackNote:
      "ToastStack は単独でも使え、プロバイダーの下ではその並びに加わります。",
    imperativeNote:
      "ポインターを重ねているあいだは消えません。右か下へ払うと閉じます。",
    declarative: "状態に合わせて出す",
    declarativeNote:
      "描画しているあいだ表示されます。エラーが続いていることを知らせるときに使います。",
    copied: "リンクをコピーしました",
    oneLine: "一行",
    sharedTitle: "議事録を共有しました",
    sharedText:
      "参加者6名にメールで通知しました。共有範囲は会議の設定からいつでも変更できます。",
    withTitle: "見出しと説明",
    several: "続けて出す",
    added: (count: number) => `宿題を${count}件追加しました`,
    success: "成功",
    failure: "失敗",
    saved: "変更を保存しました",
    notSaved: "保存できませんでした",
    offline: "通信が切れています。接続を確認してください。",
    action: "操作つき",
    removed: "議題「来期の採用計画」を削除しました",
    undo: "元に戻す",
    restored: "元に戻しました",
    withUndo: "取り消せる削除",
    writing: "要約を作成しています…",
    written: "要約を作成しました",
    notWritten: "要約を作成できませんでした",
    clear: "エラーを解消する",
    raise: "エラーを起こす",
    retry: "再試行",
    listFailed: "チェックリストを更新できませんでした",
    recordingError: "録音のエラー",
    micFailed: "録音を開始できませんでした。マイクの権限を確認してください。",
  },
  zh: {
    basic: "基本用法",
    promise: "跟随处理进度",
    summarise: "生成摘要",
    stack: "不用 Provider",
    stackNote: "ToastStack 可以单独使用，放在 Provider 里时会并入同一组。",
    imperativeNote: "悬停时计时暂停，可向右或向下滑走。",
    declarative: "声明式",
    declarativeNote: "只要还在渲染就一直显示，适合持续存在的错误。",
    copied: "已复制链接",
    oneLine: "一行",
    sharedTitle: "已分享会议纪要",
    sharedText: "已用邮件通知 6 位参会人。分享范围可随时在会议设置里更改。",
    withTitle: "标题与说明",
    several: "连续多条",
    added: (count: number) => `已添加 ${count} 条待办`,
    success: "成功",
    failure: "失败",
    saved: "更改已保存",
    notSaved: "未能保存",
    offline: "网络已断开，请检查连接。",
    action: "操作",
    removed: "已删除议题“下一季度招聘计划”",
    undo: "撤销",
    restored: "已恢复",
    withUndo: "带撤销按钮",
    writing: "正在生成摘要…",
    written: "摘要已生成",
    notWritten: "未能生成摘要",
    clear: "消除错误",
    raise: "触发错误",
    retry: "重试",
    listFailed: "未能更新检查清单",
    recordingError: "录音出错",
    micFailed: "未能开始录音。请检查麦克风权限。",
  },
  en: {
    basic: "Basic",
    promise: "Following a promise",
    summarise: "Summarise",
    stack: "Without a provider",
    stackNote:
      "ToastStack works on its own, and under a provider it joins that stack.",
    imperativeNote:
      "It waits while the pointer rests on it. Swipe it right or down to dismiss it.",
    declarative: "Tied to a state",
    declarativeNote:
      "It shows for as long as it is rendered. Use it for an error that persists.",
    copied: "Link copied",
    oneLine: "One line",
    sharedTitle: "The minutes are shared",
    sharedText:
      "Six guests were told by email. You can change who has access in the meeting settings.",
    withTitle: "Title and text",
    several: "Several in a row",
    added: (count: number) => `${count} follow-ups added`,
    success: "Success",
    failure: "Failure",
    saved: "Changes saved",
    notSaved: "Could not save",
    offline: "You are offline. Check your connection.",
    action: "With an action",
    removed: "“Hiring next quarter” was deleted",
    undo: "Undo",
    restored: "Restored",
    withUndo: "Delete with undo",
    writing: "Writing the summary…",
    written: "The summary is ready",
    notWritten: "The summary could not be written",
    clear: "Clear the error",
    raise: "Cause an error",
    retry: "Try again",
    listFailed: "The checklist could not be updated",
    recordingError: "Recording error",
    micFailed: "Recording could not start. Check the microphone permission.",
  },
});

function CopyLink() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: t.copied })}
    >
      {t.oneLine}
    </Button>
  );
}

function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}

function ShareMinutes() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({ title: t.sharedTitle, description: t.sharedText })
      }
    >
      {t.withTitle}
    </Button>
  );
}

function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}

function AddFollowUp() {
  const t = useTexts(texts);
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: t.added(count) });
        setCount(count + 1);
      }}
    >
      {t.several}
    </Button>
  );
}

function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}

function SaveChanges() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ type: "success", description: t.saved })}
    >
      {t.success}
    </Button>
  );
}

function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}

function FailToSave() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: t.notSaved,
          description: t.offline,
        })
      }
    >
      {t.failure}
    </Button>
  );
}

function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}

function DeleteTopic() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: t.removed,
          actionProps: {
            children: t.undo,
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: t.restored });
            },
          },
        });
      }}
    >
      {t.withUndo}
    </Button>
  );
}

function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}

function Summarise() {
  const t = useTexts(texts);
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: t.writing,
          success: t.written,
          error: t.notWritten,
        });
      }}
    >
      {t.summarise}
    </Button>
  );
}

function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}

function WhileTrue() {
  const t = useTexts(texts);
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <StableText
          current={failed ? t.clear : t.raise}
          variants={[t.clear, t.raise]}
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
              leading={<Icon icon={RotateCcw} />}
              onClick={() => setFailed(false)}
            >
              {t.retry}
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          {t.listFailed}
        </Toast>
      )}
    </ToastProvider>
  );
}

function WithoutProvider() {
  const t = useTexts(texts);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        {t.recordingError}
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            {t.micFailed}
          </Toast>
        </ToastStack>
      )}
    </>
  );
}
export default function ToastDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.imperativeNote} of={Basic} />
      <Example title={t.withTitle} of={WithTitle} />
      <Example title={t.several} of={Several} />
      <Example title={t.success} of={Success} />
      <Example title={t.failure} of={Failure} />
      <Example title={t.action} of={Undo} />
      <Example title={t.promise} of={Waiting} />
      <Example title={t.declarative} note={t.declarativeNote} of={WhileTrue} />
      <Example title={t.stack} note={t.stackNote} of={WithoutProvider} />
    </Examples>
  );
}
