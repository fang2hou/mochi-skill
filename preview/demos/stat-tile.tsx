import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";

export const meta: DemoMeta = {
  title: { ja: "数値タイル", zh: "数据块", en: "Stat tile" },
  group: "layout",
  order: 13,
};

const texts = defineTexts({
  ja: {
    figures: "数字のまとまり",
    figuresNote: "主役の数字は一つだけです。読み込み中も高さは変わりません。",
    month: "今月の利用",
    made: "作成した文書",
    items: "件",
    time: "編集時間",
    change: "先月より12%増",
    hours: "時間",
    cost: "費用",
    toggle: "読み込み中を切り替える",
  },
  zh: {
    figures: "一组数字",
    figuresNote: "每组只有一个主角，加载时高度不变。",
    month: "本月使用情况",
    made: "创建的文档",
    items: "份",
    time: "编辑时长",
    change: "比上月多 12%",
    hours: "小时",
    cost: "费用",
    toggle: "切换加载状态",
  },
  en: {
    figures: "A group of figures",
    figuresNote:
      "One figure leads the group, and the height holds while it loads.",
    month: "This month",
    made: "Documents",
    items: "made",
    time: "Editing",
    change: "12% up",
    hours: "hours",
    cost: "Cost",
    toggle: "Switch loading",
  },
});

export default function StatTileDemo() {
  const t = useTexts(texts);

  const [loaded, setLoaded] = useState(true);
  return (
    <DemoSection
      title={t.figures}
      props={["main", "long"]}
      note={t.figuresNote}
    >
      <div className="pv-desk">
        <Card style={{ width: "min(100%, 620px)" }}>
          <CardHeader>
            <CardTitle>{t.month}</CardTitle>
          </CardHeader>
          <StatGroup>
            <StatTile
              label={t.made}
              value={loaded ? "128" : undefined}
              unit={t.items}
              main
            />
            <StatTile
              label={t.time}
              note={t.change}
              value={loaded ? "46.5" : undefined}
              unit={t.hours}
            />
            <StatTile
              label={t.cost}
              value={loaded ? "¥12,400" : undefined}
              long
            />
          </StatGroup>
        </Card>
        <Button
          tone="ghost"
          size="small"
          onClick={() => setLoaded((now) => !now)}
        >
          {t.toggle}
        </Button>
      </div>
    </DemoSection>
  );
}
