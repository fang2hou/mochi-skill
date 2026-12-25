import { LogOut, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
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
  ConfirmDialog,
} from "../../registry/ui/alert-dialog";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";

export const meta: DemoMeta = { title: "确认对话框", group: "浮层", order: 2 };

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
      body: "3 分前に、別の参加者がこのメモを書き換えています。",
      confirm: "上書きする",
      icon: undefined,
    },
  }[tone];
  return (
    <>
      <Button
        tone={tone === "primary" ? "secondary" : `${tone}-soft`}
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

export default function AlertDialogDemo() {
  return (
    <>
      <DemoSection
        title="ConfirmDialog"
        note="一行即可的确认；焦点先落在取消上，点击背景不会关闭"
      >
        <DemoRow label="色调">
          <Confirm tone="primary" />
          <Confirm tone="danger" />
          <Confirm tone="warning" />
        </DemoRow>
        <DemoRow label="执行中锁定">
          <Confirm tone="danger" locks />
        </DemoRow>
      </DemoSection>
      <DemoSection title="自由组合" note="AlertDialog 的各个部件">
        <DemoRow>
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
        </DemoRow>
      </DemoSection>
    </>
  );
}
