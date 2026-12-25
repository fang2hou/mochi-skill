import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Pane, type PaneFrame } from "../../registry/ui/pane";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "窗格", group: "布局", order: 16 };

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>今月は128件の文書を作成しました。</p>;
}

function Breakable({
  frame,
  label,
}: {
  readonly frame: PaneFrame;
  readonly label: string;
}) {
  const [broken, setBroken] = useState(false);
  return (
    <DemoRow label={label}>
      <div style={{ width: "min(100%, 480px)" }}>
        <Pane
          id="usage"
          name="利用状況"
          frame={frame}
          onRetry={() => setBroken(false)}
        >
          {() => <Usage broken={broken} />}
        </Pane>
      </div>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        エラーを起こす
      </Button>
    </DemoRow>
  );
}

export default function PaneDemo() {
  return (
    <DemoSection
      title="错误留在自己的窗格里"
      note="其余部分照常工作；重试会重新绘制这一部分"
    >
      <div className="pv-desk">
        <Breakable frame="bar" label="bar" />
        <Breakable frame="card" label="card" />
        <Breakable frame="dialog" label="dialog" />
        <Breakable
          label="自定义"
          frame={(notice) => (
            <Card>
              <CardHeader>
                <CardTitle>利用状況</CardTitle>
              </CardHeader>
              {notice}
            </Card>
          )}
        />
      </div>
    </DemoSection>
  );
}
