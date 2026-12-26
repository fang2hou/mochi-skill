import { useState } from "react";
import { FollowingPlate } from "../../registry/ui/following-plate";
import { pressClass } from "../../registry/ui/press";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "追いかける背景", zh: "跟随底色", en: "Following plate" },
  group: "motion",
  order: 21,
};

const texts = defineTexts({
  ja: {
    current: "選択のある列",
    currentNote:
      "動いている途中で行き先が変わっても、そのときの位置と速さのまま次へ向かいます。",
    hover: "選択のない列",
    hoverNote: "選ばれた行がなければ、ポインターを追う背景だけになります。",
    periods: "期間",
    today: "今日",
    yesterday: "昨日",
    week: "この1週間",
    month: "この1か月",
    all: "すべての期間",
  },
  zh: {
    current: "有选中项的一列",
    currentNote: "移动途中换了目标，也会保持当时的位置和速度继续前进。",
    hover: "没有选中项的一列",
    hoverNote: "没有选中的行时，只有跟随指针的底色。",
    periods: "时间范围",
    today: "今天",
    yesterday: "昨天",
    week: "最近一周",
    month: "最近一个月",
    all: "全部时间",
  },
  en: {
    current: "A column with a choice",
    currentNote:
      "Sent elsewhere halfway, it goes on from where it is, as fast as it is.",
    hover: "A column without a choice",
    hoverNote:
      "With no row chosen, only the background that follows the pointer is left.",
    periods: "Period",
    today: "Today",
    yesterday: "Yesterday",
    week: "Past week",
    month: "Past month",
    all: "All time",
  },
});

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

function WithChoice() {
  const t = useTexts(texts);
  const periods = [t.today, t.yesterday, t.week, t.month, t.all];
  const [chosen, setChosen] = useState(t.yesterday);
  return (
    <div
      role="group"
      aria-label={t.periods}
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={`ui-plate-row ${pressClass}`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

function WithoutChoice() {
  const t = useTexts(texts);
  return (
    <div
      role="group"
      aria-label={t.periods}
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      <button
        type="button"
        className={`ui-plate-row ${pressClass}`}
        style={row}
      >
        {t.today}
      </button>
      <button
        type="button"
        className={`ui-plate-row ${pressClass}`}
        style={row}
      >
        {t.yesterday}
      </button>
      <button
        type="button"
        className={`ui-plate-row ${pressClass}`}
        style={row}
      >
        {t.week}
      </button>
    </div>
  );
}

export default function FollowingPlateDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.current} note={t.currentNote} of={WithChoice} />
      <Example title={t.hover} note={t.hoverNote} of={WithoutChoice} />
    </Examples>
  );
}
