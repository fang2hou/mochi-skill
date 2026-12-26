import type { CSSProperties } from "react";
import {
  BookOpen,
  Calendar,
  FileText,
  Globe,
  Lock,
  UsersRound,
} from "lucide-react";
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
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "セレクト", zh: "选择框", en: "Select" },
  group: "inputs",
  order: 7,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    placeholder: "未選択",
    invalid: "エラー",
    disabled: "無効",
    tag: "目印を付ける",
    sizes: "サイズ",
    views: {
      week: "週ごと",
      month: "月ごと",
      quarter: "四半期ごと",
      year: "年ごと",
    },
    period: "表示する期間",
    choosePeriod: "期間を選択",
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
    oclock: "時",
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
    basic: "基本用法",
    placeholder: "尚未选择",
    invalid: "出错",
    disabled: "禁用",
    tag: "带标记",
    sizes: "尺寸",
    views: { week: "按周", month: "按月", quarter: "按季度", year: "按年" },
    period: "显示周期",
    choosePeriod: "选择周期",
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
    oclock: " 点",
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
    basic: "Basic",
    placeholder: "Nothing chosen yet",
    invalid: "Invalid",
    disabled: "Disabled",
    tag: "With a tag",
    sizes: "Sizes",
    views: {
      week: "Weekly",
      month: "Monthly",
      quarter: "Quarterly",
      year: "Yearly",
    },
    period: "Period shown",
    choosePeriod: "Choose a period",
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
    oclock: ":00",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ week: t.views.week, month: t.views.month }}
      defaultValue="month"
    >
      <SelectTrigger aria-label={t.period} style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Placeholder() {
  const t = useTexts(texts);
  return (
    <Select items={{ week: t.views.week, month: t.views.month }}>
      <SelectTrigger aria-label={t.period} style={{ width: 180 }}>
        <SelectValue placeholder={t.choosePeriod} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function PeriodSelect({ size }: { readonly size: FieldSize }) {
  const t = useTexts(texts);
  return (
    <Select
      items={{ week: t.views.week, month: t.views.month }}
      defaultValue="month"
    >
      <SelectTrigger size={size} aria-label={t.period} style={{ width: 132 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Sizes() {
  return (
    <Variants by="size">
      <PeriodSelect size="large" />
      <PeriodSelect size="regular" />
      <PeriodSelect size="small" />
      <PeriodSelect size="compact" />
    </Variants>
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Select items={{ week: t.views.week, month: t.views.month }}>
      <SelectTrigger
        aria-label={t.period}
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder={t.choosePeriod} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ week: t.views.week, month: t.views.month }}
      defaultValue="week"
      disabled
    >
      <SelectTrigger aria-label={t.period} style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Descriptions() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ private: t.mine, team: t.team, public: t.link }}
      defaultValue="team"
    >
      <SelectTrigger aria-label={t.scope} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="private" icon={Lock} description={t.mineNote}>
          {t.mine}
        </SelectItem>
        <SelectItem value="team" icon={UsersRound} description={t.teamNote}>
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
  );
}

function WithTag() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ minutes: t.minutes, plan: t.plan, report: t.report }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label={t.template} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>{t.usual}</Badge>}>
          {t.minutes}
        </SelectItem>
        <SelectItem value="plan">{t.plan}</SelectItem>
        <SelectItem value="report">{t.report}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function LongOption() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ report: t.report, long: t.longReport }}
      defaultValue="long"
    >
      <SelectTrigger aria-label={t.template} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">{t.report}</SelectItem>
        <SelectItem value="long">{t.longReport}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Groups() {
  const t = useTexts(texts);
  return (
    <Select
      items={{
        tokyo: t.tokyo,
        seoul: t.seoul,
        shanghai: t.shanghai,
        singapore: t.singapore,
        london: t.london,
        paris: t.paris,
        newyork: t.newyork,
        losangeles: t.losangeles,
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label={t.zone} style={{ width: 280 }}>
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
  );
}

function ManyOptions() {
  const t = useTexts(texts);
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [`h${hour}`, hour + t.oclock]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label={t.startTime} style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Multiple() {
  const t = useTexts(texts);
  const kinds = { document: t.document, event: t.event, note: t.note };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label={t.filter}
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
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
  );
}
export default function SelectDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.placeholder} of={Placeholder} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.iconText} of={Descriptions} />
      <Example title={t.tag} of={WithTag} />
      <Example title={t.long} of={LongOption} />
      <Example title={t.groups} of={Groups} />
      <Example title={t.many} of={ManyOptions} />
      <Example title={t.scene} note={t.sceneNote} of={Multiple} />
    </Examples>
  );
}
