import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";
import "./scroll-area.css";

export const meta: DemoMeta = {
  title: { ja: "スクロール領域", zh: "滚动区域", en: "Scroll area" },
  group: "layout",
  order: 3,
};

const texts = defineTexts({
  ja: {
    fades: "端のぼかしとスクロールバー",
    fadesNote:
      "端のぼかしは最初から見えています。中身はスクロールバーの手前で終わります。",
    header: "動かない見出しと横スクロール",
    headerNote: "見出しは縦には動かず、横には中身と一緒に動きます。",
    steady: "端で弾まない",
    steadyNote: "中身に、上端に張り付く部分があるときに使います。",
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
    record: "打ち合わせの記録",
    name: "案件名",
    updated: "更新日",
    owner: "担当",
    progress: "状況",
    state: "状態",
    day: (day: number) => `12月${day}日`,
    sales: (team: number) => `営業第${team}部`,
  },
  zh: {
    fades: "淡出与滚动条",
    fadesNote: "边缘的淡出从第一帧就在，内容在滚动条之前结束。",
    header: "固定的标题与横向滚动",
    headerNote: "标题在纵向上不动，横向则与内容一起移动。",
    steady: "不回弹",
    steadyNote: "内容里有吸附在顶部的部分时使用。",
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
    record: "会议记录",
    name: "项目名称",
    updated: "更新日期",
    owner: "负责部门",
    progress: "进展",
    state: "状态",
    day: (day: number) => `12 月 ${day} 日`,
    sales: (team: number) => `销售${["一", "二", "三"][team - 1]}部`,
  },
  en: {
    fades: "Fades and scrollbar",
    fadesNote:
      "The fades are there from the first frame, and the content ends before the scrollbar.",
    header: "Fixed heading, scrolled sideways",
    headerNote:
      "The heading stays put up and down, and moves sideways with the content.",
    steady: "No bounce at the ends",
    steadyNote: "For content with a part of its own that sticks to the top.",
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
    record: "Notes from the meeting",
    name: "Project",
    updated: "Updated",
    owner: "Owner",
    progress: "Progress",
    state: "State",
    day: (day: number) => `${day} Dec`,
    sales: (team: number) => `Sales team ${team}`,
  },
});

const layout: ListLayout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

export default function ScrollAreaDemo() {
  const t = useTexts(texts);
  const paragraphs = [t.p1, t.p2, t.p3, t.p4, t.p5, t.p6, t.p7, t.p8] as const;
  const deals = [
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
  ] as const;
  const [count, setCount] = useState<number>(paragraphs.length);
  return (
    <>
      <DemoSection title={t.fades} note={t.fadesNote}>
        <div className="pv-desk">
          <div className="pv-scroll-pair">
            <Card className="pv-scroll-card">
              <ScrollArea>
                {paragraphs.slice(0, count).map((text) => (
                  <p key={text} className="pv-scroll-text">
                    {text}
                  </p>
                ))}
              </ScrollArea>
            </Card>
            <Card tone="accent" className="pv-scroll-card">
              <ScrollArea>
                {paragraphs.map((text) => (
                  <p key={text} className="pv-scroll-text">
                    {text}
                  </p>
                ))}
              </ScrollArea>
            </Card>
          </div>
          <Button
            tone="ghost"
            size="small"
            onClick={() =>
              setCount((now) => (now === 3 ? paragraphs.length : 3))
            }
          >
            {count === 3 ? t.all : t.three}
          </Button>
        </div>
      </DemoSection>
      <DemoSection
        title={t.header}
        props={["header", "horizontal"]}
        note={t.headerNote}
      >
        <div className="pv-desk">
          <Card className="pv-scroll-table">
            <ScrollArea horizontal header={<Head />}>
              <List divided {...layout}>
                {deals.map((deal, index) => (
                  <ListItem key={deal}>
                    <ListRow>
                      <ListText title={deal} />
                      <ListCell>{t.day(index + 3)}</ListCell>
                      <ListCell>{t.sales((index % 3) + 1)}</ListCell>
                      <ListCell>
                        {index % 2 === 0 ? t.sent : t.arranging}
                      </ListCell>
                      <span>
                        <Badge
                          size="row"
                          tone={index % 2 === 0 ? "success" : "neutral"}
                        >
                          {index % 2 === 0 ? t.active : t.preparing}
                        </Badge>
                      </span>
                    </ListRow>
                  </ListItem>
                ))}
              </List>
            </ScrollArea>
          </Card>
        </div>
      </DemoSection>
      <DemoSection title={t.steady} props={["steady"]} note={t.steadyNote}>
        <div className="pv-desk">
          <Card className="pv-scroll-card pv-scroll-single">
            <ScrollArea steady>
              <h4 className="pv-scroll-sticky">{t.record}</h4>
              {paragraphs.map((text) => (
                <p key={text} className="pv-scroll-text">
                  {text}
                </p>
              ))}
            </ScrollArea>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}

function Head() {
  const t = useTexts(texts);

  return (
    <ListHead {...layout}>
      <span>{t.name}</span>
      <span>{t.updated}</span>
      <span>{t.owner}</span>
      <span>{t.progress}</span>
      <span>{t.state}</span>
    </ListHead>
  );
}
