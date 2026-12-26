import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { FloatingBar, FloatingBarText } from "../../registry/ui/floating-bar";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "フローティングバー", zh: "悬浮栏", en: "Floating bar" },
  group: "layout",
  order: 15,
};

const texts = defineTexts({
  ja: {
    centred: "画面の下、中央に",
    centredNote:
      "framed は部品を一つの面にまとめます。現れるときも消えるときも動きます。",
    selection: "選択中の操作",
    backButton: "戻るボタン",
    three: "3件を選択中",
    move: "移動",
    remove: "削除",
    clear: "選択を解除",
    back: "一覧へ戻る",
  },
  zh: {
    centred: "窗口底部居中",
    centredNote: "framed 把各部分放在同一个表面上，出现和消失都有过渡。",
    selection: "选中后的操作",
    backButton: "返回按钮",
    three: "已选 3 项",
    move: "移动",
    remove: "删除",
    clear: "取消选择",
    back: "返回列表",
  },
  en: {
    centred: "At the foot of the window",
    centredNote:
      "With framed the parts share one surface. It moves both in and out.",
    selection: "Actions on a selection",
    backButton: "Back button",
    three: "3 selected",
    move: "Move",
    remove: "Delete",
    clear: "Clear the selection",
    back: "Back to the list",
  },
});

function Selection() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.selection}
      </Button>
      <FloatingBar framed open={open}>
        <FloatingBarText>{t.three}</FloatingBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          {t.move}
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          {t.remove}
        </Button>
        <IconButton
          label={t.clear}
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </FloatingBar>
    </>
  );
}

function BackButton() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        {t.backButton}
      </Button>
      <FloatingBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          {t.back}
        </Button>
      </FloatingBar>
    </>
  );
}

export default function FloatingBarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.centred} note={t.centredNote} of={Selection} />
      <Example title={t.backButton} of={BackButton} />
    </Examples>
  );
}
