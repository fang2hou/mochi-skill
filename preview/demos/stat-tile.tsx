import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = { title: "数据块", group: "布局", order: 13 };

export default function StatTileDemo() {
  const [loaded, setLoaded] = useState(true);
  return (
    <DemoSection
      title="一组数字"
      note="main 是这一组的主角；加载时保持同样高度"
    >
      <div className="pv-desk">
        <Card style={{ width: "min(100%, 620px)" }}>
          <CardHeader>
            <CardTitle>今月の利用</CardTitle>
          </CardHeader>
          <StatGroup>
            <StatTile
              label="作成した文書"
              value={loaded ? "128" : undefined}
              unit="件"
              main
            />
            <StatTile
              label="編集時間"
              note="先月比 +12%"
              value={loaded ? "46.5" : undefined}
              unit="時間"
            />
            <StatTile
              label="費用"
              value={loaded ? "¥12,400＋$38.20" : undefined}
              long
            />
          </StatGroup>
        </Card>
        <Button
          tone="ghost"
          size="small"
          onClick={() => setLoaded((now) => !now)}
        >
          読み込み中を切り替える
        </Button>
      </div>
    </DemoSection>
  );
}
