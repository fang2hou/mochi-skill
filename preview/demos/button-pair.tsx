import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { ButtonPair } from "../../registry/ui/button-pair";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "按钮对", group: "布局", order: 4 };

const widths = [360, 200, 140] as const;

function Pair() {
  return (
    <ButtonPair
      first={{ label: "一覧へ戻る", icon: ArrowLeft, tone: "ghost" }}
      second={{ label: "会議を開始", icon: ArrowRight, tone: "primary" }}
    />
  );
}

export default function ButtonPairDemo() {
  const [narrow, setNarrow] = useState(false);
  return (
    <>
      <DemoSection
        title="三种形态"
        note="宽度决定形态：两个文字、一个箭头加一个文字（悬停或聚焦时交换）、上下排列"
      >
        {widths.map((width) => (
          <DemoRow key={width} label={`${width}px`}>
            <div style={{ width }}>
              <Pair />
            </div>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景">
        <div className="pv-desk">
          <Card style={{ width: narrow ? 280 : 420 }}>
            <CardHeader>
              <CardTitle>会議の準備</CardTitle>
            </CardHeader>
            確認リストに8件あります。開始してからも追加できます。
            <Pair />
          </Card>
          <Button
            tone="ghost"
            size="small"
            onClick={() => setNarrow((now) => !now)}
          >
            幅を切り替える
          </Button>
        </div>
      </DemoSection>
    </>
  );
}
