import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Pane, type PaneFrame } from "../../registry/ui/pane";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = {
  title: { ja: "ペイン", zh: "窗格", en: "Pane" },
  group: "layout",
  order: 16,
};

const texts = defineTexts({
  ja: {
    kept: "エラーは自分の枠の中だけに",
    keptNote:
      "ほかの部分はそのまま使えます。再試行すると、その部分だけを描き直します。",
    usage: "利用状況",
    usageText: "今月は128件の文書を作成しました。",
    raise: "エラーを起こす",
    custom: "自分の枠",
  },
  zh: {
    kept: "错误留在自己的窗格里",
    keptNote: "其余部分照常工作，重试只会重新绘制这一部分。",
    usage: "使用情况",
    usageText: "本月创建了 128 份文档。",
    raise: "触发错误",
    custom: "自定义",
  },
  en: {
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

function Breakable({
  frame,
  label,
}: {
  readonly frame: PaneFrame;
  readonly label?: string;
}) {
  const t = useTexts(texts);

  const [broken, setBroken] = useState(false);
  return (
    <DemoRow label={label} name={typeof frame === "string" ? frame : undefined}>
      <div style={{ width: "min(100%, 480px)" }}>
        <Pane
          id="usage"
          name={t.usage}
          frame={frame}
          onRetry={() => setBroken(false)}
        >
          {() => <Usage broken={broken} />}
        </Pane>
      </div>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
    </DemoRow>
  );
}

export default function PaneDemo() {
  const t = useTexts(texts);

  return (
    <DemoSection title={t.kept} props={["frame"]} note={t.keptNote}>
      <div className="pv-desk">
        <Breakable frame="bar" />
        <Breakable frame="card" />
        <Breakable frame="dialog" />
        <Breakable
          label={t.custom}
          frame={(notice) => (
            <Card>
              <CardHeader>
                <CardTitle>{t.usage}</CardTitle>
              </CardHeader>
              {notice}
            </Card>
          )}
        />
      </div>
    </DemoSection>
  );
}
