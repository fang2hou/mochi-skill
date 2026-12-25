import { ArrowLeft, FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { FloatingBar, FloatingBarText } from "../../registry/ui/floating-bar";
import { Icon } from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";

export const meta: DemoMeta = { title: "悬浮栏", group: "布局", order: 15 };

export default function FloatingBarDemo() {
  const [shown, setShown] = useState<"selection" | "back" | undefined>(
    "selection",
  );
  const show = (next: "selection" | "back") =>
    setShown((now) => (now === next ? undefined : next));
  return (
    <DemoSection
      title="窗口底部居中"
      note="framed 把各部分放在同一个表面上；出现和消失都有过渡"
    >
      <DemoRow>
        <Button tone="ghost" onClick={() => show("selection")}>
          選択中の操作
        </Button>
        <Button tone="ghost" onClick={() => show("back")}>
          戻るボタン
        </Button>
      </DemoRow>
      <FloatingBar framed open={shown === "selection"}>
        <FloatingBarText>3件を選択中</FloatingBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          移動
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          削除
        </Button>
        <IconButton
          label="選択を解除"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setShown(undefined)}
        >
          <Icon icon={X} />
        </IconButton>
      </FloatingBar>
      <FloatingBar open={shown === "back"}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setShown(undefined)}
        >
          一覧へ戻る
        </Button>
      </FloatingBar>
    </DemoSection>
  );
}
