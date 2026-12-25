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
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "確認ダイアログ", zh: "确认对话框", en: "Alert dialog" },
  group: "overlays",
  order: 2,
};

const texts = defineTexts({
  ja: {
    confirm: "確認を一行で",
    confirmNote:
      "フォーカスは初めにキャンセルに置かれ、背景をクリックしても閉じません。",
    end: "会議を終了",
    endTitle: "会議を終了しますか？",
    endText: "録音を止めて、議事録の作成を始めます。",
    endIt: "終了する",
    remove: "会議を削除",
    removeTitle: "この会議を削除しますか？",
    removeText: "議事録と録音も削除され、元に戻せません。",
    removeIt: "削除する",
    overwrite: "上書きして保存",
    overwriteTitle: "ほかの人の変更を上書きしますか？",
    overwriteText: "3分前に、別の参加者がこのメモを書き換えています。",
    overwriteIt: "上書きする",
    parts: "部品を組み合わせる",
    partsNote: "AlertDialog の各部品で、自由に組み立てられます。",
    discard: "下書きを破棄",
    discardTitle: "下書きを破棄しますか？",
    discardText: "書きかけのメモは保存されていません。",
    backToEdit: "編集に戻る",
    discardIt: "破棄する",
  },
  zh: {
    confirm: "一行即可的确认",
    confirmNote: "焦点先落在取消上，点击背景不会关闭。",
    end: "结束会议",
    endTitle: "要结束会议吗？",
    endText: "将停止录音，并开始整理会议纪要。",
    endIt: "结束",
    remove: "删除会议",
    removeTitle: "要删除这次会议吗？",
    removeText: "会议纪要和录音也会一并删除，无法恢复。",
    removeIt: "删除",
    overwrite: "覆盖并保存",
    overwriteTitle: "要覆盖别人的更改吗？",
    overwriteText: "3 分钟前，另一位参会人改过这份备忘。",
    overwriteIt: "覆盖",
    parts: "自由组合",
    partsNote: "用 AlertDialog 的各个部件自行搭配。",
    discard: "放弃草稿",
    discardTitle: "要放弃草稿吗？",
    discardText: "写到一半的备忘还没有保存。",
    backToEdit: "继续编辑",
    discardIt: "放弃",
  },
  en: {
    confirm: "A confirmation in one line",
    confirmNote:
      "The focus starts on Cancel, and a click on the backdrop does not close it.",
    end: "End meeting",
    endTitle: "End the meeting?",
    endText: "The recording stops and the minutes are written.",
    endIt: "End",
    remove: "Delete meeting",
    removeTitle: "Delete this meeting?",
    removeText:
      "The minutes and the recording go with it. This cannot be undone.",
    removeIt: "Delete",
    overwrite: "Save over it",
    overwriteTitle: "Overwrite someone else’s changes?",
    overwriteText: "Another guest changed this note three minutes ago.",
    overwriteIt: "Overwrite",
    parts: "Built from its parts",
    partsNote: "Put the parts of AlertDialog together as you need.",
    discard: "Discard draft",
    discardTitle: "Discard the draft?",
    discardText: "The note you began has not been saved.",
    backToEdit: "Keep editing",
    discardIt: "Discard",
  },
});

function Confirm({
  tone,
  locks = false,
}: {
  readonly tone: "primary" | "danger" | "warning";
  readonly locks?: boolean;
}) {
  const t = useTexts(texts);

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
      trigger: t.end,
      title: t.endTitle,
      body: t.endText,
      confirm: t.endIt,
      icon: LogOut,
    },
    danger: {
      trigger: t.remove,
      title: t.removeTitle,
      body: t.removeText,
      confirm: t.removeIt,
      icon: Trash2,
    },
    warning: {
      trigger: t.overwrite,
      title: t.overwriteTitle,
      body: t.overwriteText,
      confirm: t.overwriteIt,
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
  const t = useTexts(texts);

  return (
    <>
      <DemoSection
        title={t.confirm}
        props={["ConfirmDialog"]}
        note={t.confirmNote}
      >
        <DemoRow name="tone">
          <Confirm tone="primary" />
          <Confirm tone="danger" />
          <Confirm tone="warning" />
        </DemoRow>
        <DemoRow name="locked">
          <Confirm tone="danger" locks />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.parts} note={t.partsNote}>
        <DemoRow>
          <AlertDialog>
            <AlertDialogTrigger render={<Button tone="secondary" />}>
              {t.discard}
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogIcon tone="danger">
                  <Icon icon={Trash2} size={20} />
                </AlertDialogIcon>
                <AlertDialogTitle>{t.discardTitle}</AlertDialogTitle>
                <AlertDialogDescription>{t.discardText}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button tone="ghost" />}>
                  {t.backToEdit}
                </AlertDialogClose>
                <AlertDialogClose render={<Button tone="danger" />}>
                  {t.discardIt}
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </DemoRow>
      </DemoSection>
    </>
  );
}
