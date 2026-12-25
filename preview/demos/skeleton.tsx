import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { DayLabel } from "../../registry/ui/day-label";
import { Exchange } from "../../registry/ui/exchange";
import { Skeleton } from "../../registry/ui/skeleton";
import { StableText } from "../../registry/ui/stable-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./skeleton.css";

export const meta: DemoMeta = {
  title: { ja: "スケルトン", zh: "骨架屏", en: "Skeleton" },
  group: "display",
  order: 7,
};

const texts = defineTexts({
  ja: {
    preparing: "準備中",
    ready: "確認済み",
    shape: "形",
    scene: "読み込み中の一覧",
    sceneNote:
      "届く内容と同じ場所を占めるので、切り替えても行の高さも列もボタンも動きません。",
    show: "内容を表示",
    back: "読み込み中に戻す",
    compare: "重ねて比べる",
    first: "新サービスの導入相談",
    second: "月次レビュー",
    third: "採用計画のすり合わせ",
    sato: "佐藤 美咲",
    takahashi: "高橋 健",
    nakamura: "中村 葵",
  },
  zh: {
    preparing: "准备中",
    ready: "已确认",
    shape: "形状",
    scene: "加载中的列表",
    sceneNote: "骨架占的正是内容的位置，切换时行高、列和按钮都不动。",
    show: "显示内容",
    back: "回到加载中",
    compare: "叠在一起比较",
    first: "新服务上线咨询",
    second: "月度回顾",
    third: "对齐招聘计划",
    sato: "林 晓雯",
    takahashi: "陈 宇",
    nakamura: "王 思远",
  },
  en: {
    preparing: "Preparing",
    ready: "Confirmed",
    shape: "Shape",
    scene: "A list while it loads",
    sceneNote:
      "It takes the very place of what will arrive, so rows, columns and buttons stay put.",
    show: "Show content",
    back: "Back to loading",
    compare: "Lay one over the other",
    first: "Launch of the new service",
    second: "Monthly review",
    third: "Hiring plan",
    sato: "Maya Reed",
    takahashi: "Owen Clarke",
    nakamura: "Ines Duarte",
  },
});
const firstDay = new Date(2026, 11, 7).getTime();
const dayMs = 86_400_000;

interface RowsProps {
  readonly rows: readonly {
    readonly title: string;
    readonly owner: string;
    readonly ready: boolean;
  }[];
}

export default function SkeletonDemo() {
  const t = useTexts(texts);
  const rows = [
    { title: t.first, owner: t.sato, ready: false },
    { title: t.second, owner: t.takahashi, ready: true },
    { title: t.third, owner: t.nakamura, ready: false },
  ] as const;
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  return (
    <>
      <DemoSection title={t.shape} props={["radius"]}>
        <DemoRow name="text">
          <Skeleton width={180} />
        </DemoRow>
        <DemoRow name="tag">
          <Skeleton width={64} height={20} radius="tag" />
        </DemoRow>
        <DemoRow name="button">
          <Skeleton width={96} height={36} radius="button" />
          <Skeleton width={36} height={36} radius="button" />
        </DemoRow>
        <DemoRow name="full">
          <Skeleton width={180} height={6} radius="full" />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <DemoRow>
          <Button tone="primary" onClick={() => setLoading(!loading)}>
            <StableText
              current={loading ? t.show : t.back}
              variants={[t.show, t.back]}
              align="center"
            />
          </Button>
          <Button
            tone="ghost"
            aria-pressed={overlaid}
            onClick={() => setOverlaid(!overlaid)}
          >
            {t.compare}
          </Button>
        </DemoRow>
        <div className="pv-skeleton-stage">
          {overlaid ? (
            <>
              <WaitingList rows={rows} />
              <LoadedList rows={rows} />
            </>
          ) : (
            <Exchange
              value="list"
              loading={loading}
              skeleton={<WaitingList rows={rows} />}
            >
              <LoadedList rows={rows} />
            </Exchange>
          )}
        </div>
      </DemoSection>
    </>
  );
}

function WaitingList({ rows }: RowsProps) {
  return (
    <ul className="pv-skeleton-list">
      {rows.map((row) => (
        <li key={row.title}>
          <span className="pv-skeleton-text">
            <Skeleton width={180} height={12} line={22} />
            <Skeleton width={56} height={10} line={18} />
          </span>
          <Skeleton width={84} height={12} line={22} />
          <Skeleton width={56} height={20} radius="tag" />
        </li>
      ))}
    </ul>
  );
}

function LoadedList({ rows }: RowsProps) {
  const t = useTexts(texts);

  return (
    <ul className="pv-skeleton-list">
      {rows.map((row, index) => (
        <li key={row.title}>
          <span className="pv-skeleton-text">
            <strong>{row.title}</strong>
            <span className="pv-skeleton-owner">{row.owner}</span>
          </span>
          <DayLabel at={firstDay + index * dayMs} />
          <span className="pv-skeleton-state">
            <Badge tone={!row.ready ? "neutral" : "success"}>
              {row.ready ? t.ready : t.preparing}
            </Badge>
          </span>
        </li>
      ))}
    </ul>
  );
}
