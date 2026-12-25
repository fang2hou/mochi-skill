import { useState } from "react";
import { FollowingPlate, PlateFaces } from "../../registry/ui/following-plate";
import { pressClass } from "../../registry/ui/press";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./following-plate.css";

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
    rows: ["今日", "昨日", "この1週間", "この1か月", "すべての期間"],
  },
  zh: {
    current: "有选中项的一列",
    currentNote: "移动途中换了目标，也会保持当时的位置和速度继续前进。",
    hover: "没有选中项的一列",
    hoverNote: "没有选中的行时，只有跟随指针的底色。",
    periods: "时间范围",
    rows: ["今天", "昨天", "最近一周", "最近一个月", "全部时间"],
  },
  en: {
    current: "A column with a choice",
    currentNote:
      "Sent elsewhere halfway, it goes on from where it is, as fast as it is.",
    hover: "A column without a choice",
    hoverNote:
      "With no row chosen, only the background that follows the pointer is left.",
    periods: "Period",
    rows: ["Today", "Yesterday", "Past week", "Past month", "All time"],
  },
});

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  const t = useTexts(texts);
  return (
    <div className="pv-plate-list" role="group" aria-label={t.periods}>
      <FollowingPlate />
      {t.rows.map((name, index) => (
        <button
          key={name}
          type="button"
          className={`pv-plate-list__row ui-plate-row ${pressClass}`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <PlateFaces className="pv-plate-list__face">{name}</PlateFaces>
        </button>
      ))}
    </div>
  );
}

export default function FollowingPlateDemo() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState(1);
  return (
    <>
      <DemoSection
        title={t.current}
        props={["aria-current", "PlateFaces"]}
        note={t.currentNote}
      >
        <Periods chosen={chosen} onChoose={setChosen} />
      </DemoSection>
      <DemoSection title={t.hover} note={t.hoverNote}>
        <Periods />
      </DemoSection>
    </>
  );
}
