import type { ReactNode } from "react";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "../../registry/ui/preview-card";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./preview-card.css";

export const meta: DemoMeta = { title: "预览卡片", group: "浮层", order: 8 };

interface Summary {
  readonly title: string;
  readonly sub: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

const person: Summary = {
  title: "森田 遥",
  sub: "プロダクトマネージャー・企画部",
  note: "料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。",
  facts: [
    ["直近の会議", "12月22日 週次定例"],
    ["担当タスク", "3 件（期限超過なし）"],
  ],
};

const memo: Summary = {
  title: "料金改定の検討メモ",
  sub: "ドキュメント・12月19日に更新",
  note: "年額プランの割引率と、既存契約の据え置き期間について 3 案を比較しています。",
  facts: [
    ["作成者", "森田 遥"],
    ["コメント", "未解決 2 件"],
  ],
};

const meeting: Summary = {
  title: "週次定例",
  sub: "会議・毎週火曜 10:00〜10:45",
  note: "前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。",
  facts: [
    ["参加者", "6 名"],
    ["次回", "12月29日（火）"],
  ],
};

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div className="pv-preview-card-person">
      <div>
        <p className="pv-preview-card-person__name">{summary.title}</p>
        <p className="pv-preview-card-person__role">{summary.sub}</p>
      </div>
      <p className="pv-preview-card-person__note">{summary.note}</p>
      <dl className="pv-preview-card-facts">
        {summary.facts.map(([term, value]) => (
          <div key={term} style={{ display: "contents" }}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

interface LinkedProps {
  readonly summary: Summary;
  readonly children: ReactNode;
  readonly side?: PreviewCardContentProps["side"];
  readonly align?: PreviewCardContentProps["align"];
  readonly open?: boolean;
}

function Linked({ summary, children, side, align, open }: LinkedProps) {
  return (
    <PreviewCard open={open}>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent side={side} align={align}>
        <SummaryCard summary={summary} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

export default function PreviewCardDemo() {
  return (
    <>
      <DemoSection
        title="场景：正文里的链接"
        note="悬停或键盘聚焦链接，稍等即出现；移到卡片上不会消失"
      >
        <p className="pv-preview-card-text">
          年額プランの割引率は、
          <Linked summary={person}>森田さん</Linked>
          がまとめた
          <Linked summary={memo}>料金改定の検討メモ</Linked>
          の第 2 案をもとに進めます。既存契約の扱いは次回の
          <Linked summary={meeting}>週次定例</Linked>
          で決め、決定事項はその日のうちに関係者へ共有します。
        </p>
      </DemoSection>

      <DemoSection title="方向与对齐" note="side / align">
        <DemoRow label="下・起点">
          <Linked summary={memo}>料金改定の検討メモ</Linked>
        </DemoRow>
        <DemoRow label="上・居中">
          <Linked summary={meeting} side="top" align="center">
            週次定例
          </Linked>
        </DemoRow>
        <DemoRow label="右・起点">
          <Linked summary={person} side="right">
            森田さん
          </Linked>
        </DemoRow>
      </DemoSection>
    </>
  );
}
