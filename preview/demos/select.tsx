import { BookOpen, Calendar, FileText, Globe, Lock, Users } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import type { FieldSize } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./select.css";

export const meta: DemoMeta = {
  title: { ja: "セレクト", zh: "选择框", en: "Select" },
  group: "inputs",
  order: 7,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    views: {
      week: "週ごと",
      month: "月ごと",
      quarter: "四半期ごと",
      year: "年ごと",
    },
    period: "表示する期間",
    choosePeriod: "期間を選択",
    invalidDisabled: "エラーと無効",
    content: "選択肢の中身",
    iconText: "アイコンと説明",
    mine: "自分だけ",
    mineNote: "ほかの人には表示されません",
    team: "チームの全員",
    teamNote: "チームに参加した人が編集できます",
    link: "リンクを知っている人",
    linkNote: "サインインしなくても読めます",
    scope: "公開範囲",
    long: "長い選択肢",
    minutes: "議事録",
    plan: "企画書",
    report: "週次の報告",
    longReport:
      "お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書",
    template: "ひな形",
    usual: "既定",
    groups: "グループ分け",
    zone: "タイムゾーン",
    asia: "アジア",
    europe: "ヨーロッパ",
    america: "北アメリカ",
    tokyo: "東京、大阪、札幌",
    seoul: "ソウル",
    shanghai: "北京、上海、香港",
    singapore: "シンガポール、クアラルンプール",
    london: "ロンドン、ダブリン",
    paris: "パリ、ベルリン、マドリード",
    newyork: "ニューヨーク、トロント",
    losangeles: "ロサンゼルス、バンクーバー",
    many: "多くの選択肢",
    startTime: "開始時刻",
    hour: (hour: number) => `${hour}時`,
    scene: "種類で絞り込む",
    sceneNote: "複数選べるときは、選んでも閉じません。",
    filter: "種類で絞り込む",
    all: "すべての種類",
    comma: "、",
    document: "文書",
    event: "予定",
    note: "ノート",
  },
  zh: {
    sizes: "尺寸",
    views: { week: "按周", month: "按月", quarter: "按季度", year: "按年" },
    period: "显示周期",
    choosePeriod: "选择周期",
    invalidDisabled: "出错与禁用",
    content: "选项的内容",
    iconText: "图标与说明",
    mine: "仅自己",
    mineNote: "其他人看不到",
    team: "团队所有人",
    teamNote: "加入团队的人可以编辑",
    link: "知道链接的人",
    linkNote: "无需登录即可阅读",
    scope: "公开范围",
    long: "很长的选项",
    minutes: "会议纪要",
    plan: "策划案",
    report: "周报",
    longReport: "与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办",
    template: "模板",
    usual: "默认",
    groups: "分组",
    zone: "时区",
    asia: "亚洲",
    europe: "欧洲",
    america: "北美洲",
    tokyo: "东京、大阪、札幌",
    seoul: "首尔",
    shanghai: "北京、上海、香港",
    singapore: "新加坡、吉隆坡",
    london: "伦敦、都柏林",
    paris: "巴黎、柏林、马德里",
    newyork: "纽约、多伦多",
    losangeles: "洛杉矶、温哥华",
    many: "很多选项",
    startTime: "开始时间",
    hour: (hour: number) => `${hour} 点`,
    scene: "按种类筛选",
    sceneNote: "可多选时，选完不会关闭。",
    filter: "按种类筛选",
    all: "所有种类",
    comma: "、",
    document: "文档",
    event: "日程",
    note: "笔记",
  },
  en: {
    sizes: "Sizes",
    views: {
      week: "Weekly",
      month: "Monthly",
      quarter: "Quarterly",
      year: "Yearly",
    },
    period: "Period shown",
    choosePeriod: "Choose a period",
    invalidDisabled: "Invalid and disabled",
    content: "What an option holds",
    iconText: "Icon and description",
    mine: "Only me",
    mineNote: "Nobody else sees it",
    team: "Everyone in the team",
    teamNote: "Anyone in the team can edit",
    link: "Anyone with the link",
    linkNote: "Readable without signing in",
    scope: "Who can see it",
    long: "Long options",
    minutes: "Minutes",
    plan: "Proposal",
    report: "Weekly report",
    longReport:
      "A longer report to share inside the company after a customer meeting, with decisions and follow-ups",
    template: "Template",
    usual: "Default",
    groups: "Groups",
    zone: "Time zone",
    asia: "Asia",
    europe: "Europe",
    america: "North America",
    tokyo: "Tokyo, Osaka, Sapporo",
    seoul: "Seoul",
    shanghai: "Beijing, Shanghai, Hong Kong",
    singapore: "Singapore, Kuala Lumpur",
    london: "London, Dublin",
    paris: "Paris, Berlin, Madrid",
    newyork: "New York, Toronto",
    losangeles: "Los Angeles, Vancouver",
    many: "Many options",
    startTime: "Start time",
    hour: (hour: number) => `${hour}:00`,
    scene: "Filtering by kind",
    sceneNote: "When several can be chosen, it stays open.",
    filter: "Filter by kind",
    all: "Every kind",
    comma: ",",
    document: "Documents",
    event: "Events",
    note: "Notes",
  },
});

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

export default function SelectDemo() {
  const t = useTexts(texts);
  const views = {
    week: t.views.week,
    month: t.views.month,
    quarter: t.views.quarter,
    year: t.views.year,
  };
  const scopes = {
    private: t.mine,
    team: t.team,
    public: t.link,
  };
  const zones = {
    tokyo: t.tokyo,
    seoul: t.seoul,
    shanghai: t.shanghai,
    singapore: t.singapore,
    london: t.london,
    paris: t.paris,
    newyork: t.newyork,
    losangeles: t.losangeles,
  };
  const templates = {
    minutes: t.minutes,
    plan: t.plan,
    report: t.report,
    long: t.longReport,
  };
  const kinds = { document: t.document, event: t.event, note: t.note };
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [`h${hour}`, t.hour(hour)]),
  );
  return (
    <>
      <DemoSection title={t.sizes}>
        {sizes.map((size) => (
          <DemoRow key={size} name={size}>
            <Select items={views} defaultValue="month">
              <SelectTrigger
                size={size}
                className="pv-select"
                aria-label={t.period}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(views).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select items={views}>
              <SelectTrigger
                size={size}
                className="pv-select"
                aria-label={t.period}
              >
                <SelectValue placeholder={t.choosePeriod} />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(views).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </DemoRow>
        ))}
        <DemoRow label={t.invalidDisabled}>
          <Select items={views}>
            <SelectTrigger
              className="pv-select"
              aria-label={t.period}
              data-invalid=""
            >
              <SelectValue placeholder={t.choosePeriod} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{t.views.week}</SelectItem>
            </SelectContent>
          </Select>
          <Select items={views} defaultValue="week" disabled>
            <SelectTrigger className="pv-select" aria-label={t.period}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">{t.views.week}</SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.content}>
        <DemoRow label={t.iconText}>
          <Select items={scopes} defaultValue="team">
            <SelectTrigger className="pv-select--wide" aria-label={t.scope}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="private" icon={Lock} description={t.mineNote}>
                {t.mine}
              </SelectItem>
              <SelectItem value="team" icon={Users} description={t.teamNote}>
                {t.team}
              </SelectItem>
              <SelectItem
                value="public"
                icon={Globe}
                description={t.linkNote}
                disabled
              >
                {t.link}
              </SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label={t.long}>
          <Select items={templates} defaultValue="long">
            <SelectTrigger className="pv-select--wide" aria-label={t.template}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(templates).map(([value, label]) => (
                <SelectItem
                  key={value}
                  value={value}
                  tag={
                    value === "minutes" ? <Badge>{t.usual}</Badge> : undefined
                  }
                >
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label={t.groups}>
          <Select items={zones} defaultValue="tokyo">
            <SelectTrigger className="pv-select--wide" aria-label={t.zone}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectGroupLabel>{t.asia}</SelectGroupLabel>
                <SelectItem value="tokyo">{t.tokyo}</SelectItem>
                <SelectItem value="seoul">{t.seoul}</SelectItem>
                <SelectItem value="shanghai">{t.shanghai}</SelectItem>
                <SelectItem value="singapore">{t.singapore}</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectGroupLabel>{t.europe}</SelectGroupLabel>
                <SelectItem value="london">{t.london}</SelectItem>
                <SelectItem value="paris">{t.paris}</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectGroupLabel>{t.america}</SelectGroupLabel>
                <SelectItem value="newyork">{t.newyork}</SelectItem>
                <SelectItem value="losangeles">{t.losangeles}</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label={t.many}>
          <Select items={hours} defaultValue="h9">
            <SelectTrigger className="pv-select" aria-label={t.startTime}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="pv-select__short">
              {Object.entries(hours).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <Select multiple defaultValue={["document", "event"]} items={kinds}>
          <SelectTrigger
            className="pv-select--wide"
            aria-label={t.filter}
            leading={<Icon icon={FileText} />}
          >
            <SelectValue>
              {(chosen: readonly ("document" | "event" | "note")[]) =>
                chosen.length === 0
                  ? t.all
                  : chosen.map((kind) => kinds[kind]).join(t.comma)
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="document" icon={FileText}>
              {t.document}
            </SelectItem>
            <SelectItem value="event" icon={Calendar}>
              {t.event}
            </SelectItem>
            <SelectItem value="note" icon={BookOpen}>
              {t.note}
            </SelectItem>
          </SelectContent>
        </Select>
      </DemoSection>
    </>
  );
}
