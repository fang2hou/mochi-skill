import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "数値タイル", zh: "数据块", en: "Stat tile" },
  group: "layout",
  order: 13,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    main: "主役の数字",
    noted: "補足を添える",
    long: "長い値",
    loading: "読み込み中",
    mainNote: "主役にする数字は、まとまりの中で一つだけです。",
    loadingNote: "値がまだないあいだも、高さは変わりません。",
    figures: "数字のまとまり",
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
    basic: "基本用法",
    main: "主要数字",
    noted: "附带说明",
    long: "较长的值",
    loading: "加载中",
    mainNote: "每组只让一个数字当主角。",
    loadingNote: "数值还没到时，高度也不变。",
    figures: "一组数字",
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
    basic: "Basic",
    main: "The leading figure",
    noted: "With a note",
    long: "A long value",
    loading: "Loading",
    mainNote: "Only one figure leads a group.",
    loadingNote: "The height holds while there is no value yet.",
    figures: "A group of figures",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} />
        <StatTile label={t.time} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function Main() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} main />
        <StatTile label={t.time} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function WithNote() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.time} note={t.change} value="46.5" unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function LongValue() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value="128" unit={t.items} />
        <StatTile label={t.cost} value="¥12,400" long />
      </StatGroup>
    </Card>
  );
}

function Loading() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label={t.made} value={undefined} unit={t.items} />
        <StatTile label={t.time} value={undefined} unit={t.hours} />
      </StatGroup>
    </Card>
  );
}

function Month() {
  const t = useTexts(texts);
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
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
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        {t.toggle}
      </Button>
    </div>
  );
}

export default function StatTileDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} ground="desk" of={Basic} />
      <Example title={t.main} note={t.mainNote} ground="desk" of={Main} />
      <Example title={t.noted} ground="desk" of={WithNote} />
      <Example title={t.long} ground="desk" of={LongValue} />
      <Example
        title={t.loading}
        note={t.loadingNote}
        ground="desk"
        of={Loading}
      />
      <Example title={t.figures} ground="desk" of={Month} />
    </Examples>
  );
}
