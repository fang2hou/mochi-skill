import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Pane } from "../../registry/ui/pane";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ペイン", zh: "窗格", en: "Pane" },
  group: "layout",
  order: 16,
};

const texts = defineTexts({
  ja: {
    card: "カードの枠",
    dialog: "ダイアログの場合",
    words: "文言を替える",
    dialogNote: "ダイアログではトーストで知らせ、開き直すと再試行になります。",
    message: "利用状況を読み込めませんでした",
    again: "読み込み直す",
    kept: "エラーは自分の枠の中だけに",
    keptNote:
      "ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。",
    usage: "利用状況",
    usageText: "今月は128件の文書を作成しました。",
    raise: "エラーを起こす",
    custom: "自分の枠",
  },
  zh: {
    card: "卡片样式",
    dialog: "对话框中出错",
    words: "更换文字",
    dialogNote: "对话框出错时用轻提示告知，重新打开即可重试。",
    message: "使用情况加载失败",
    again: "重新加载",
    kept: "错误留在自己的窗格里",
    keptNote: "其余部分照常工作，重试只会重新绘制这一部分。",
    usage: "使用情况",
    usageText: "本月创建了 128 份文档。",
    raise: "触发错误",
    custom: "自定义",
  },
  en: {
    card: "Framed as a card",
    dialog: "In a dialog",
    words: "Your own words",
    dialogNote: "A dialog leaves a toast, and opening it again tries again.",
    message: "The usage is not available",
    again: "Load again",
    kept: "An error stays in its own pane",
    keptNote:
      "Everything else goes on working. Trying again draws only this part anew.",
    usage: "Usage",
    usageText: "128 documents this month.",
    raise: "Cause an error",
    custom: "A frame of your own",
  },
});

function Usage({ broken }: { readonly broken: boolean }) {
  const t = useTexts(texts);
  if (broken) throw new Error("The usage has no total");
  return <p>{t.usageText}</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

function Basic() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Pane
        id="usage"
        name={t.usage}
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </div>
  );
}

function AsCard() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Pane
        id="usage"
        name={t.usage}
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </div>
  );
}

function FromDialog() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Pane
        id="usage"
        name={t.usage}
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </div>
  );
}

function OwnWords() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Pane
        id="usage"
        name={t.usage}
        frame="bar"
        message={t.message}
        retryLabel={t.again}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </div>
  );
}

function OwnFrame() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Pane
        id="usage"
        name={t.usage}
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>{t.usage}</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </Pane>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </div>
  );
}

export default function PaneDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.kept} note={t.keptNote} ground="desk" of={Basic} />
      <Example title={t.card} ground="desk" of={AsCard} />
      <Example
        title={t.dialog}
        note={t.dialogNote}
        ground="desk"
        of={FromDialog}
      />
      <Example title={t.words} ground="desk" of={OwnWords} />
      <Example title={t.custom} ground="desk" of={OwnFrame} />
    </Examples>
  );
}
