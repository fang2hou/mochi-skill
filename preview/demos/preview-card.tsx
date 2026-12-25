import type { ReactNode } from "react";
import { Badge } from "../../registry/ui/badge";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardTrigger,
} from "../../registry/ui/preview-card";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./preview-card.css";

export const meta: DemoMeta = {
  title: { ja: "プレビューカード", zh: "预览卡片", en: "Preview card" },
  group: "overlays",
  order: 8,
};

const texts = defineTexts({
  ja: {
    scene: "文中のリンク",
    sceneNote:
      "ポインターを重ねるかフォーカスすると、少し待って現れます。カードの上に移っても消えません。",
    placing: "向きとそろえ方",
    person: "森田 遥",
    personLink: "森田さん",
    planningDept: "企画部",
    manager: "プロダクトマネージャー",
    personNote:
      "料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。",
    latest: "直近の会議",
    latestAt: "12月22日の週次定例",
    tasks: "担当タスク",
    threeTasks: "3件、期限超過なし",
    memo: "料金改定の検討メモ",
    document: "ドキュメント",
    memoAt: "12月19日に更新",
    memoNote:
      "年額プランの割引率と、既存契約の据え置き期間について3案を比較しています。",
    author: "作成者",
    comments: "コメント",
    twoOpen: "未解決 2件",
    weekly: "週次定例",
    meeting: "会議",
    weeklyAt: "毎週火曜 10:00〜10:45",
    weeklyNote:
      "前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。",
    guests: "参加者",
    six: "6名",
    nextOne: "次回",
    nextAt: "12月29日",
    p1: "年額プランの割引率は、",
    p2: "がまとめた",
    p3: "の第 2 案をもとに進めます。既存契約の扱いは次回の",
    p4: "で決め、決定事項はその日のうちに関係者へ共有します。",
  },
  zh: {
    scene: "正文里的链接",
    sceneNote: "悬停或用键盘聚焦链接，稍等即出现；移到卡片上不会消失。",
    placing: "方向与对齐",
    person: "林 晓雯",
    personLink: "林晓雯",
    planningDept: "策划部",
    manager: "产品经理",
    personNote: "负责调整价格方案，计划在下次例会上说明迁移日程。",
    latest: "最近的会议",
    latestAt: "12 月 22 日的每周例会",
    tasks: "负责的任务",
    threeTasks: "3 项，均未逾期",
    memo: "价格调整备忘",
    document: "文档",
    memoAt: "12 月 19 日更新",
    memoNote: "比较了年付折扣和现有合同保留期的三个方案。",
    author: "作者",
    comments: "评论",
    twoOpen: "2 条未解决",
    weekly: "每周例会",
    meeting: "会议",
    weeklyAt: "每周二 10:00–10:45",
    weeklyNote: "上次确认到迁移步骤，支持窗口的人员安排留待下次。",
    guests: "参会人",
    six: "6 人",
    nextOne: "下次",
    nextAt: "12 月 29 日",
    p1: "年付方案的折扣率，以",
    p2: "整理的",
    p3: "第二个方案为准。现有合同如何处理，将在下次",
    p4: "上决定，结果当天告知相关人员。",
  },
  en: {
    scene: "Links in a text",
    sceneNote:
      "Hover or focus a link and it appears after a moment. It stays while you move onto it.",
    placing: "Side and alignment",
    person: "Maya Reed",
    personLink: "Maya",
    planningDept: "Planning",
    manager: "Product manager",
    personNote:
      "Reworking the price plans. Will present the move at the next weekly meeting.",
    latest: "Last meeting",
    latestAt: "Weekly meeting, 22 Dec",
    tasks: "Tasks",
    threeTasks: "3, none overdue",
    memo: "Notes on the new prices",
    document: "Document",
    memoAt: "Updated 19 Dec",
    memoNote:
      "Compares three options for the yearly discount and for how long existing contracts keep their price.",
    author: "Author",
    comments: "Comments",
    twoOpen: "2 open",
    weekly: "Weekly meeting",
    meeting: "Meeting",
    weeklyAt: "Tuesdays 10:00–10:45",
    weeklyNote:
      "Last time we got as far as the steps of the move. Who runs support is still open.",
    guests: "Guests",
    six: "6",
    nextOne: "Next",
    nextAt: "29 Dec",
    p1: "The yearly discount follows the second option in ",
    p2: "’s ",
    p3: ". What happens to existing contracts is settled at the next ",
    p4: ", and everyone concerned hears about it the same day.",
  },
});

interface Summary {
  readonly title: string;
  readonly kind: string;
  readonly detail: string;
  readonly note: string;
  readonly facts: readonly (readonly [string, string])[];
}

function SummaryCard({ summary }: { readonly summary: Summary }) {
  return (
    <div className="pv-preview-card-person">
      <div>
        <p className="pv-preview-card-person__name">{summary.title}</p>
        <p className="pv-preview-card-person__role">
          <Badge>{summary.kind}</Badge>
          {summary.detail}
        </p>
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
  const t = useTexts(texts);
  const person: Summary = {
    title: t.person,
    kind: t.planningDept,
    detail: t.manager,
    note: t.personNote,
    facts: [
      [t.latest, t.latestAt],
      [t.tasks, t.threeTasks],
    ],
  };
  const memo: Summary = {
    title: t.memo,
    kind: t.document,
    detail: t.memoAt,
    note: t.memoNote,
    facts: [
      [t.author, t.person],
      [t.comments, t.twoOpen],
    ],
  };
  const meeting: Summary = {
    title: t.weekly,
    kind: t.meeting,
    detail: t.weeklyAt,
    note: t.weeklyNote,
    facts: [
      [t.guests, t.six],
      [t.nextOne, t.nextAt],
    ],
  };
  return (
    <>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <p className="pv-preview-card-text">
          {t.p1}
          <Linked summary={person}>{t.personLink}</Linked>
          {t.p2}
          <Linked summary={memo}>{t.memo}</Linked>
          {t.p3}
          <Linked summary={meeting}>{t.weekly}</Linked>
          {t.p4}
        </p>
      </DemoSection>

      <DemoSection title={t.placing} props={["side", "align"]}>
        <DemoRow name={["bottom", "start"]}>
          <Linked summary={memo}>{t.memo}</Linked>
        </DemoRow>
        <DemoRow name={["top", "center"]}>
          <Linked summary={meeting} side="top" align="center">
            {t.weekly}
          </Linked>
        </DemoRow>
        <DemoRow name={["right", "start"]}>
          <Linked summary={person} side="right">
            {t.personLink}
          </Linked>
        </DemoRow>
      </DemoSection>
    </>
  );
}
