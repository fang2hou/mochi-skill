import { CalendarDays, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { FactList } from "../../registry/ui/facts";
import { Icon } from "../../registry/ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  type PreviewCardContentProps,
  PreviewCardDetail,
  PreviewCardHead,
  PreviewCardText,
  PreviewCardTitle,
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
    weeklyDay: "毎週火曜",
    weeklyTime: "10:00〜10:45",
    less: "内容が少ないとき、長いとき",
    lessNote:
      "欠けている部分は詰めて表示し、長いタイトルは2行までで省略します。",
    longTitle: "長いタイトル",
    minutes: "議事録",
    minutesTitle:
      "2026年度下期の料金改定に伴う既存契約の移行手順と、お客様へのご案内時期に関する議事録",
    noText: "本文なし",
    noFacts: "名前と所属だけ",
    colleague: "小川 拓海",
    support: "サポート窓口",
    titleOnly: "タイトルだけ",
    noMark: "マークなし",
    term: "据え置き期間",
    termNote:
      "料金を改定したあとも、契約中のお客様に以前の価格を適用する期間のことです。",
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
    weeklyDay: "每周二",
    weeklyTime: "10:00–10:45",
    less: "内容较少或较长时",
    lessNote: "缺少的部分不留空位，标题过长时最多显示两行。",
    longTitle: "标题很长",
    minutes: "会议纪要",
    minutesTitle:
      "2026 年下半年价格调整后现有合同的迁移步骤及客户通知时间安排会议纪要",
    noText: "没有正文",
    noFacts: "只有姓名和部门",
    colleague: "周 子涵",
    support: "客户支持",
    titleOnly: "只有标题",
    noMark: "没有图标",
    term: "价格保留期",
    termNote: "价格调整后，现有客户仍按原价续费的一段时间。",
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
    weeklyDay: "Tuesdays",
    weeklyTime: "10:00–10:45",
    less: "Less to show, or more",
    lessNote:
      "What is missing leaves no gap, and a long title ends after two lines.",
    longTitle: "Long title",
    minutes: "the minutes",
    minutesTitle:
      "Minutes on moving existing contracts to the new prices and on when customers hear about it, second half of 2026",
    noText: "No text",
    noFacts: "Name and team alone",
    colleague: "Owen Clarke",
    support: "Customer support",
    titleOnly: "Title alone",
    noMark: "No mark",
    term: "Price hold",
    termNote:
      "The time for which existing customers keep the old price after a change.",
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
  readonly mark?: ReactNode;
  readonly detail?: readonly string[];
  readonly text?: string;
  readonly facts?: readonly (readonly [string, string])[];
}

interface LinkedProps extends Pick<PreviewCardContentProps, "side" | "align"> {
  readonly to: Summary;
  readonly children: ReactNode;
}

function Linked({ to, children, ...place }: LinkedProps) {
  const { title, mark, detail, text, facts } = to;
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{children}</PreviewCardTrigger>
      <PreviewCardContent {...place}>
        <PreviewCardHead mark={mark}>
          <PreviewCardTitle>{title}</PreviewCardTitle>
          {detail && <PreviewCardDetail items={detail} />}
        </PreviewCardHead>
        {text && <PreviewCardText>{text}</PreviewCardText>}
        {facts && <FactList items={facts} />}
      </PreviewCardContent>
    </PreviewCard>
  );
}

export default function PreviewCardDemo() {
  const t = useTexts(texts);
  const documentMark = (
    <Avatar name={t.document}>
      <Icon icon={FileText} size={20} />
    </Avatar>
  );
  const person: Summary = {
    mark: <Avatar name={t.person} />,
    title: t.person,
    detail: [t.planningDept, t.manager],
    text: t.personNote,
    facts: [
      [t.latest, t.latestAt],
      [t.tasks, t.threeTasks],
    ],
  };
  const memo: Summary = {
    mark: documentMark,
    title: t.memo,
    detail: [t.memoAt],
    text: t.memoNote,
    facts: [
      [t.author, t.person],
      [t.comments, t.twoOpen],
    ],
  };
  const meeting: Summary = {
    mark: (
      <Avatar name={t.meeting}>
        <Icon icon={CalendarDays} size={20} />
      </Avatar>
    ),
    title: t.weekly,
    detail: [t.weeklyDay, t.weeklyTime],
    text: t.weeklyNote,
    facts: [
      [t.guests, t.six],
      [t.nextOne, t.nextAt],
    ],
  };
  const { text: _, ...memoWithoutText } = memo;
  return (
    <>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <p className="pv-preview-card-text">
          {t.p1}
          <Linked to={person}>{t.personLink}</Linked>
          {t.p2}
          <Linked to={memo}>{t.memo}</Linked>
          {t.p3}
          <Linked to={meeting}>{t.weekly}</Linked>
          {t.p4}
        </p>
      </DemoSection>

      <DemoSection title={t.placing} props={["side", "align"]}>
        <DemoRow name={["bottom", "start"]}>
          <Linked to={memo}>{t.memo}</Linked>
        </DemoRow>
        <DemoRow name={["top", "center"]}>
          <Linked to={meeting} side="top" align="center">
            {t.weekly}
          </Linked>
        </DemoRow>
        <DemoRow name={["right", "start"]}>
          <Linked to={person} side="right">
            {t.personLink}
          </Linked>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.less} note={t.lessNote}>
        <DemoRow label={t.longTitle}>
          <Linked to={{ ...memo, title: t.minutesTitle }}>{t.minutes}</Linked>
        </DemoRow>
        <DemoRow label={t.noText}>
          <Linked to={memoWithoutText}>{t.memo}</Linked>
        </DemoRow>
        <DemoRow label={t.noFacts}>
          <Linked
            to={{
              mark: <Avatar name={t.colleague} />,
              title: t.colleague,
              detail: [t.support],
            }}
          >
            {t.colleague}
          </Linked>
        </DemoRow>
        <DemoRow label={t.titleOnly}>
          <Linked to={{ mark: documentMark, title: t.memo }}>{t.memo}</Linked>
        </DemoRow>
        <DemoRow label={t.noMark}>
          <Linked to={{ title: t.term, text: t.termNote }}>{t.term}</Linked>
        </DemoRow>
      </DemoSection>
    </>
  );
}
