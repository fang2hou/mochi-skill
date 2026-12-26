import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { StableText } from "../../registry/ui/stable-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スクロール領域", zh: "滚动区域", en: "Scroll area" },
  group: "layout",
  order: 3,
};

const texts = defineTexts({
  ja: {
    shrinking: "中身が減るとき",
    coloured: "色の付いた地の上",
    sideways: "横スクロール",
    fades: "端のぼかしとスクロールバー",
    fadesNote:
      "端のぼかしは最初から見えています。中身はスクロールバーの手前で終わります。",
    header: "動かない見出しと横スクロール",
    headerNote: "見出しは縦には動かず、横には中身と一緒に動きます。",
    p1: "本日の打ち合わせでは、来春の公開に向けた全体の進め方を確認しました。",
    p2: "画面の設計は年内に固め、年明けから開発に入ります。",
    p3: "問い合わせの窓口は一本化し、返信は一営業日以内を目安とします。",
    p4: "費用は月額と初期費用に分け、契約は年度ごとに更新します。",
    p5: "移行の対象は直近三年分とし、それより前の記録は別途保管します。",
    p6: "利用者向けの説明会を二回開き、録画を後日共有します。",
    p7: "公開後の一か月は、毎週木曜日に状況を確認する場を設けます。",
    p8: "次回は設計の初稿をもとに、画面ごとの優先順位を決めます。",
    d1: "受発注システムの刷新",
    d2: "店舗アプリの改修",
    d3: "社内ポータルの移行",
    d4: "分析基盤の構築",
    d5: "予約サイトの多言語化",
    d6: "勤怠管理の見直し",
    d7: "請求書の電子化",
    d8: "在庫連携の自動化",
    d9: "会員基盤の統合",
    d10: "問い合わせ窓口の一本化",
    all: "全文を表示",
    three: "3段落だけ表示",
    sent: "見積もりを送付済み",
    arranging: "日程を調整中",
    active: "進行中",
    preparing: "準備中",
    name: "案件名",
    updated: "更新日",
    owner: "担当",
    progress: "状況",
    state: "状態",
    day: (day: number) => `12月${day}日`,
    teams: ["営業第1部", "営業第2部", "営業第3部"],
  },
  zh: {
    shrinking: "内容变少时",
    coloured: "在有颜色的底上",
    sideways: "横向滚动",
    fades: "淡出与滚动条",
    fadesNote: "边缘的淡出从第一帧就在，内容在滚动条之前结束。",
    header: "固定的标题与横向滚动",
    headerNote: "标题在纵向上不动，横向则与内容一起移动。",
    p1: "今天的会议确认了明年春季发布的整体推进方式。",
    p2: "界面设计年内定稿，年后开始开发。",
    p3: "统一咨询窗口，力争一个工作日内回复。",
    p4: "费用分为月费和初始费用，合同每年续签。",
    p5: "只迁移最近三年的记录，更早的另行保管。",
    p6: "面向用户举办两场说明会，之后分享录像。",
    p7: "发布后的一个月内，每周四开会检查进展。",
    p8: "下次根据设计初稿，确定各界面的优先顺序。",
    d1: "订单系统更新",
    d2: "门店应用改造",
    d3: "内部门户迁移",
    d4: "搭建分析平台",
    d5: "预约网站多语言化",
    d6: "调整考勤管理",
    d7: "发票电子化",
    d8: "库存对接自动化",
    d9: "会员系统整合",
    d10: "统一咨询窗口",
    all: "显示全文",
    three: "只显示 3 段",
    sent: "报价已发送",
    arranging: "正在协调日程",
    active: "进行中",
    preparing: "准备中",
    name: "项目名称",
    updated: "更新日期",
    owner: "负责部门",
    progress: "进展",
    state: "状态",
    day: (day: number) => `12 月 ${day} 日`,
    teams: ["销售一部", "销售二部", "销售三部"],
  },
  en: {
    shrinking: "When there is less",
    coloured: "On a coloured ground",
    sideways: "Sideways",
    fades: "Fades and scrollbar",
    fadesNote:
      "The fades are there from the first frame, and the content ends before the scrollbar.",
    header: "Fixed heading, scrolled sideways",
    headerNote:
      "The heading stays put up and down, and moves sideways with the content.",
    p1: "Today we went through the whole path to a launch next spring.",
    p2: "The design is settled this year, and development begins in January.",
    p3: "There will be one address for questions, answered within a working day.",
    p4: "The cost is split into a set-up fee and a monthly one, and the contract renews each year.",
    p5: "The last three years move over. Older records are kept elsewhere.",
    p6: "We hold two briefings for users and share the recordings afterwards.",
    p7: "For a month after the launch we meet every Thursday to see how it goes.",
    p8: "Next time we rank the screens, based on the first draft.",
    d1: "New ordering system",
    d2: "Rework of the store app",
    d3: "Moving the intranet",
    d4: "Building an analytics base",
    d5: "Booking site in more languages",
    d6: "Review of time tracking",
    d7: "Paperless invoices",
    d8: "Automatic stock updates",
    d9: "One system for members",
    d10: "One address for questions",
    all: "Show everything",
    three: "Show three paragraphs",
    sent: "Quote sent",
    arranging: "Finding a date",
    active: "Active",
    preparing: "Preparing",
    name: "Project",
    updated: "Updated",
    owner: "Owner",
    progress: "Progress",
    state: "State",
    day: (day: number) => `${day} Dec`,
    teams: ["Sales team 1", "Sales team 2", "Sales team 3"],
  },
});

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "24px",
} as const;

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>{t.p1}</p>
        <p style={paragraph}>{t.p2}</p>
        <p style={paragraph}>{t.p3}</p>
        <p style={paragraph}>{t.p4}</p>
        <p style={paragraph}>{t.p5}</p>
        <p style={paragraph}>{t.p6}</p>
        <p style={paragraph}>{t.p7}</p>
        <p style={paragraph}>{t.p8}</p>
      </ScrollArea>
    </Card>
  );
}

function Shrinking() {
  const t = useTexts(texts);
  const [all, setAll] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 360, maxWidth: "100%", height: 240 }}>
        <ScrollArea style={{ height: "100%" }}>
          <p style={paragraph}>{t.p1}</p>
          <p style={paragraph}>{t.p2}</p>
          <p style={paragraph}>{t.p3}</p>
          {all && (
            <>
              <p style={paragraph}>{t.p4}</p>
              <p style={paragraph}>{t.p5}</p>
              <p style={paragraph}>{t.p6}</p>
              <p style={paragraph}>{t.p7}</p>
              <p style={paragraph}>{t.p8}</p>
            </>
          )}
        </ScrollArea>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setAll(!all)}>
        <StableText
          current={all ? t.three : t.all}
          variants={[t.three, t.all]}
          align="center"
        />
      </Button>
    </div>
  );
}

function OnColour() {
  const t = useTexts(texts);
  return (
    <Card tone="accent" style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>{t.p1}</p>
        <p style={paragraph}>{t.p2}</p>
        <p style={paragraph}>{t.p3}</p>
        <p style={paragraph}>{t.p4}</p>
        <p style={paragraph}>{t.p5}</p>
        <p style={paragraph}>{t.p6}</p>
        <p style={paragraph}>{t.p7}</p>
        <p style={paragraph}>{t.p8}</p>
      </ScrollArea>
    </Card>
  );
}

function Sideways() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <ScrollArea horizontal>
        <div
          style={{
            display: "flex",
            gap: "var(--group-gap)",
            width: "max-content",
          }}
        >
          <Badge>{t.d1}</Badge>
          <Badge>{t.d2}</Badge>
          <Badge>{t.d3}</Badge>
          <Badge>{t.d4}</Badge>
          <Badge>{t.d5}</Badge>
          <Badge>{t.d6}</Badge>
          <Badge>{t.d7}</Badge>
          <Badge>{t.d8}</Badge>
        </div>
      </ScrollArea>
    </Card>
  );
}

const layout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

function Projects() {
  const t = useTexts(texts);
  const teams = t.teams;
  const projects = [
    t.d1,
    t.d2,
    t.d3,
    t.d4,
    t.d5,
    t.d6,
    t.d7,
    t.d8,
    t.d9,
    t.d10,
  ];
  return (
    <Card style={{ width: 720, height: 380 }}>
      <ScrollArea
        horizontal
        style={{ height: "100%" }}
        header={
          <ListHead {...layout}>
            <span>{t.name}</span>
            <span>{t.updated}</span>
            <span>{t.owner}</span>
            <span>{t.progress}</span>
            <span>{t.state}</span>
          </ListHead>
        }
      >
        <List divided {...layout}>
          {projects.map((project, index) => {
            const active = index % 2 === 0;
            return (
              <ListItem key={project}>
                <ListRow>
                  <ListText title={project} />
                  <ListCell>{t.day(index + 3)}</ListCell>
                  <ListCell>{teams[index % 3]}</ListCell>
                  <ListCell>{active ? t.sent : t.arranging}</ListCell>
                  <span>
                    <Badge size="row" tone={active ? "success" : "neutral"}>
                      {active ? t.active : t.preparing}
                    </Badge>
                  </span>
                </ListRow>
              </ListItem>
            );
          })}
        </List>
      </ScrollArea>
    </Card>
  );
}

export default function ScrollAreaDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.fades} note={t.fadesNote} ground="desk" of={Basic} />
      <Example title={t.shrinking} ground="desk" of={Shrinking} />
      <Example title={t.coloured} ground="desk" of={OnColour} />
      <Example title={t.sideways} ground="desk" of={Sideways} />
      <Example
        title={t.header}
        note={t.headerNote}
        ground="desk"
        of={Projects}
      />
    </Examples>
  );
}
