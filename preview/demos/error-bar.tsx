import { Button } from "../../registry/ui/button";
import { ErrorBar } from "../../registry/ui/error-bar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "エラーバー", zh: "错误条", en: "Error bar" },
  group: "display",
  order: 11,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    label: "ラベル",
    labelNote: "先頭のラベルは画面の言語に従い、置き換えることもできます。",
    usage: "使用量を読み込めませんでした",
    offline: "オフライン",
    kept: "接続が戻るまで、変更はこの端末に保存されます",
    scene: "書き出しの失敗",
    sceneNote: "何が起きたかを伝え、次にできることを添えます。",
    retry: "再試行",
    failed:
      "議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。",
  },
  zh: {
    basic: "基本用法",
    label: "标签",
    labelNote: "前面的标签跟随界面语言，也可以替换。",
    usage: "未能读取用量",
    offline: "离线",
    kept: "恢复连接之前，更改会保存在本机",
    scene: "导出失败",
    sceneNote: "说明发生了什么，并给出下一步。",
    retry: "重试",
    failed: "未能导出会议纪要。请检查网络后重试。",
  },
  en: {
    basic: "Basic",
    label: "Label",
    labelNote:
      "The label in front follows the language of the page and can be replaced.",
    usage: "The usage could not be loaded",
    offline: "Offline",
    kept: "Changes stay on this device until you are back online",
    scene: "An export that failed",
    sceneNote: "Say what happened, and offer the next step.",
    retry: "Try again",
    failed:
      "The minutes could not be exported. Check your connection and try again.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <ErrorBar>{t.usage}</ErrorBar>;
}

function OwnLabel() {
  const t = useTexts(texts);
  return <ErrorBar badge={t.offline}>{t.kept}</ErrorBar>;
}

function ExportFailed() {
  const t = useTexts(texts);
  return (
    <ErrorBar
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="small">
          {t.retry}
        </Button>
      }
    >
      {t.failed}
    </ErrorBar>
  );
}

export default function ErrorBarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.label} note={t.labelNote} of={OwnLabel} />
      <Example title={t.scene} note={t.sceneNote} of={ExportFailed} />
    </Examples>
  );
}
