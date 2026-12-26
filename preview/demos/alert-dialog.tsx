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
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "確認ダイアログ", zh: "确认对话框", en: "Alert dialog" },
  group: "overlays",
  order: 2,
};

const texts = defineTexts({
  ja: {
    danger: "取り返しのつかない操作",
    warning: "注意が必要な操作",
    locked: "処理中は閉じない",
    lockedNote: "処理が終わるまで、ダイアログは閉じず、ボタンも押せません。",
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
    danger: "无法撤销的操作",
    warning: "需要留意的操作",
    locked: "处理中不能关闭",
    lockedNote: "处理完成之前，对话框不会关闭，按钮也按不了。",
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
    danger: "What cannot be undone",
    warning: "What needs care",
    locked: "Locked while it works",
    lockedNote:
      "Until the work is done, the dialog stays and its buttons rest.",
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

function Basic() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        {t.end}
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title={t.endTitle}
        body={t.endText}
        confirmLabel={t.endIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Danger() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        {t.remove}
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title={t.removeTitle}
        body={t.removeText}
        confirmLabel={t.removeIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Warning() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        {t.overwrite}
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title={t.overwriteTitle}
        body={t.overwriteText}
        confirmLabel={t.overwriteIt}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

function Locked() {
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
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        {t.remove}
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title={t.removeTitle}
        body={t.removeText}
        confirmLabel={t.removeIt}
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}

function FromParts() {
  const t = useTexts(texts);
  return (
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
  );
}

export default function AlertDialogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.confirm} note={t.confirmNote} of={Basic} />
      <Example title={t.danger} of={Danger} />
      <Example title={t.warning} of={Warning} />
      <Example title={t.locked} note={t.lockedNote} of={Locked} />
      <Example title={t.parts} note={t.partsNote} of={FromParts} />
    </Examples>
  );
}
