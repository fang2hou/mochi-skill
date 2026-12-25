import { useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { DayLabel } from "../../registry/ui/day-label";
import { Skeleton } from "../../registry/ui/skeleton";
import { StableText } from "../../registry/ui/stable-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./skeleton.css";

export const meta: DemoMeta = { title: "骨架", group: "展示", order: 7 };

const rows = [
  { title: "新サービスの導入相談", owner: "佐藤 美咲", state: "準備中" },
  { title: "月次レビュー", owner: "高橋 健", state: "確認済み" },
  { title: "採用計画のすり合わせ", owner: "中村 葵", state: "準備中" },
] as const;
const firstDay = new Date(2026, 11, 7).getTime();
const dayMs = 86_400_000;

export default function SkeletonDemo() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  return (
    <>
      <DemoSection title="形状" note="radius">
        <DemoRow label="text">
          <Skeleton width={180} />
        </DemoRow>
        <DemoRow label="tag">
          <Skeleton width={64} height={20} radius="tag" />
        </DemoRow>
        <DemoRow label="button">
          <Skeleton width={96} height={36} radius="button" />
          <Skeleton width={36} height={36} radius="button" />
        </DemoRow>
        <DemoRow label="full">
          <Skeleton width={180} height={6} radius="full" />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="场景"
        note="骨架占的正是内容的位置：切换时行高、列和按钮都不动"
      >
        <DemoRow>
          <Button tone="primary" onClick={() => setLoading(!loading)}>
            <StableText
              current={loading ? "内容を表示" : "読み込み中に戻す"}
              variants={["内容を表示", "読み込み中に戻す"]}
              align="center"
            />
          </Button>
          <Button
            tone="ghost"
            aria-pressed={overlaid}
            onClick={() => setOverlaid(!overlaid)}
          >
            重ねて比べる
          </Button>
        </DemoRow>
        <div className="pv-skeleton-stage">
          {(loading || overlaid) && <WaitingList />}
          {(!loading || overlaid) && <LoadedList />}
        </div>
      </DemoSection>
    </>
  );
}

function WaitingList() {
  return (
    <ul className="pv-skeleton-list">
      {rows.map((row) => (
        <li key={row.title}>
          <Skeleton width={36} height={36} radius="button" />
          <span className="pv-skeleton-text">
            <Skeleton width={row.title.length * 14} height={12} line={22} />
            <Skeleton width={56} height={10} line={18} />
          </span>
          <Skeleton width={84} height={12} line={22} />
          <Skeleton width={56} height={20} radius="tag" />
        </li>
      ))}
    </ul>
  );
}

function LoadedList() {
  return (
    <ul className="pv-skeleton-list ui-data-in">
      {rows.map((row, index) => (
        <li key={row.title}>
          <Avatar name={row.owner} />
          <span className="pv-skeleton-text">
            <strong>{row.title}</strong>
            <span className="pv-skeleton-owner">{row.owner}</span>
          </span>
          <DayLabel at={firstDay + index * dayMs} />
          <span className="pv-skeleton-state">
            <Badge tone={row.state === "準備中" ? "neutral" : "success"}>
              {row.state}
            </Badge>
          </span>
        </li>
      ))}
    </ul>
  );
}
