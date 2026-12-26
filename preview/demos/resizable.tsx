import {
  CalendarDays,
  ChartNoAxesColumn,
  FileText,
  FolderClosed,
  Inbox,
  type LucideIcon,
  MessageSquareText,
  PanelLeft,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizablePanelHead,
} from "../../registry/ui/resizable";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Tooltip } from "../../registry/ui/tooltip";
import {
  Advice,
  type DemoMeta,
  defineTexts,
  DemoDo,
  DemoDont,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リサイズパネル", zh: "可调面板", en: "Resizable panels" },
  group: "layout",
  order: 17,
};

const texts = defineTexts({
  ja: {
    beside: "左右に並べる",
    besideNote:
      "境目をドラッグすると幅が変わります。ダブルクリックで最初の幅に戻ります。",
    trip: "週末の箱根旅行",
    tripNote: "10時の特急、宿は駅から歩いて5分",
    tripText:
      "土曜は10時の特急で出発。お昼は湯本でそばを食べて、午後は美術館へ。宿の夕食は6時半から。日曜は晴れたら芦ノ湖まで足をのばし、雨なら温泉でのんびり。",
    gift: "母の誕生日プレゼント",
    giftNote: "軽い日傘か、前にほしがっていた急須",
    books: "図書館に返す本",
    booksNote: "3冊とも金曜まで",
    rail: "アイコンだけに変わる",
    railNote:
      "最小の幅よりずっと狭くするとアイコンだけになり、名前はツールチップで出ます。",
    railFold: "メニューをたたむ",
    railOpen: "メニューを広げる",
    railPlaces: "メニュー",
    railHome: "みなと工房",
    settings: "設定",
    inbox: "受信箱",
    inboxNote:
      "未読が12件あります。いちばん新しいのは、伊藤さんからの納品日の相談です。",
    calendar: "予定",
    calendarNote: "今日は11時に打ち合わせ、15時に試作品の確認があります。",
    voices: "お客様からの声",
    voicesNote:
      "新しい声が3件届いています。取っ手が持ちやすくなった、とのことです。",
    files: "資料",
    filesNote: "春のカタログの下書きを、昨日の夕方に田中さんが直しました。",
    railTeam: "チーム",
    members: "メンバー",
    membersNote: "7人のうち、今日は鈴木さんがお休みです。",
    reports: "月次報告",
    reportsNote: "11月分ができました。12月分は来週の金曜日にまとめます。",
    three: "3つのパネル",
    threeNote: "動かした境目の両側だけが変わります。",
    above: "上下に並べる",
    collapsing: "閉じられるパネル",
    collapsingNote:
      "最小の幅よりずっと狭くすると閉じます。境目を戻すか、ボタンを押すと開きます。",
    remembered: "幅を覚える",
    rememberedNote:
      "storageKey を付けると、次に開いたときも同じ幅で表示されます。",
    mail: "メールの一覧と本文",
    advice: "使い方のヒント",
    places: "場所",
    details: "詳細",
    page: "本文",
    drawing: "図面",
    log: "記録",
    toggle: "一覧",
    subject: "見学会の持ち物について",
    greeting: "佐藤様",
    p1: "いつもお世話になっております。来週の見学会について、当日の流れをお送りします。",
    p2: "集合は10時、正面玄関の受付前です。歩きやすい靴でお越しください。雨の場合も予定どおり行います。",
    p3: "昼食はこちらで用意します。食べられないものがありましたら、木曜日までにお知らせください。",
    closing: "高橋 直人",
    from1: "高橋 直人",
    from2: "鈴木 彩",
    from3: "田中 健",
    from4: "伊藤 真理",
    subject2: "請求書の宛名の変更",
    subject3: "議事録を共有します",
    subject4: "来月の勤務表",
    doText: "一覧と本文のように、幅の好みが人によって違うところに使います。",
    doRail:
      "数が少なく、アイコンだけで見分けられる場所は、アイコンの列にできます。",
    dontRail:
      "アイコンがどれも同じ一覧は、たたむと区別がつきません。完全に閉じるようにします。",
    dontText:
      "最小の幅を決めないと、中の文字が読めなくなるまで狭くできてしまいます。",
  },
  zh: {
    beside: "左右排列",
    besideNote: "拖动分界线可以调整宽度，双击恢复最初的宽度。",
    trip: "周末去杭州",
    tripNote: "周六九点的高铁，酒店就在西湖边",
    tripText:
      "周六九点的高铁，到了先把行李放酒店。中午吃片儿川，下午沿着西湖慢慢走，傍晚去断桥看日落。周日去龙井村喝茶，四点前到车站就行。要是下雨，就改去博物馆。",
    gift: "给妈妈挑生日礼物",
    giftNote: "轻一点的遮阳伞，或者她念叨过的那把茶壶",
    books: "该还图书馆的书",
    booksNote: "三本，周五到期",
    rail: "收成一列图标",
    railNote: "拖到远小于最小宽度时只留下图标，名称改由悬停提示显示。",
    railFold: "收起菜单",
    railOpen: "展开菜单",
    railPlaces: "菜单",
    railHome: "南山工作室",
    settings: "设置",
    inbox: "收件箱",
    inboxNote: "有12封未读，最新一封是赵佳宁来问交货日期的。",
    calendar: "日程",
    calendarNote: "今天上午十一点开会，下午三点看样品。",
    voices: "客户反馈与建议",
    voicesNote: "新收到3条，都说这次的把手握着更顺手了。",
    files: "文件",
    filesNote: "春季画册的初稿，李明昨天傍晚改过一版。",
    railTeam: "团队",
    members: "成员",
    membersNote: "一共七个人，王雨桐今天休假。",
    reports: "月度报告",
    reportsNote: "十一月的已经写好，十二月的下周五前整理出来。",
    three: "三个面板",
    threeNote: "只有被拖动的分界线两侧会变化。",
    above: "上下排列",
    collapsing: "可以收起的面板",
    collapsingNote: "拖到远小于最小宽度时会收起。往回拖或点按钮即可展开。",
    remembered: "记住宽度",
    rememberedNote: "加上 storageKey，下次打开时宽度不变。",
    mail: "邮件列表与正文",
    advice: "使用建议",
    places: "位置",
    details: "详情",
    page: "正文",
    drawing: "图纸",
    log: "记录",
    toggle: "列表",
    subject: "参观当天的注意事项",
    greeting: "林女士：",
    p1: "您好！下周参观活动的当天安排发给您。",
    p2: "上午十点在正门前台集合，请穿方便走路的鞋。如遇下雨，活动照常进行。",
    p3: "午餐由我们准备。如有忌口，请在周四之前告诉我们。",
    closing: "陈 志远",
    from1: "陈 志远",
    from2: "王 雨桐",
    from3: "李 明",
    from4: "赵 佳宁",
    subject2: "发票抬头变更",
    subject3: "会议纪要已共享",
    subject4: "下个月的排班表",
    doText: "用在每个人习惯的宽度不同的地方，例如列表与正文。",
    doRail: "常去的几个地方，图标又各不相同，就可以收成一列图标。",
    dontRail: "图标都一样的列表收起后无法分辨，应该让面板完全收起。",
    dontText: "不设最小宽度，面板就能窄到里面的文字无法阅读。",
  },
  en: {
    beside: "Side by side",
    besideNote:
      "Drag the line to change the width. A double click brings the first width back.",
    trip: "Weekend by the sea",
    tripNote: "Train at nine, the inn is by the harbour",
    tripText:
      "We take the nine o’clock train on Saturday and leave our bags at the inn. Fish and chips on the pier, then the long walk along the cliffs. On Sunday we sleep in and look for shells. If it rains, there is the little museum.",
    gift: "A present for Mum",
    giftNote: "A light umbrella, or the teapot she keeps talking about",
    books: "Library books to return",
    booksNote: "All three by Friday",
    rail: "Folding to icons",
    railNote:
      "Drawn far below its least width the panel keeps only its icons, and each name moves into a tooltip.",
    railFold: "Collapse the menu",
    railOpen: "Expand the menu",
    railPlaces: "Menu",
    railHome: "Harbour",
    settings: "Settings",
    inbox: "Inbox",
    inboxNote:
      "Twelve unread. The latest is from Elena, who asks about the delivery date.",
    calendar: "Calendar",
    calendarNote: "A meeting at eleven today, and the samples at three.",
    voices: "Client feedback",
    voicesNote: "Three new ones, and all of them like the new handle.",
    files: "Files",
    filesNote: "Tom went over the draft of the spring catalogue last night.",
    railTeam: "Team",
    members: "People",
    membersNote: "Seven of us. Priya is off today.",
    reports: "Reports",
    reportsNote: "November is done. December is due next Friday.",
    three: "Three panels",
    threeNote: "Only the two panels beside the line change.",
    above: "Above each other",
    collapsing: "One that collapses",
    collapsingNote:
      "Drawn far below its least width it goes away. Draw the line back or press the button to open it.",
    remembered: "Remembering the width",
    rememberedNote: "With storageKey the width is the same on the next visit.",
    mail: "A list and a letter",
    advice: "Good to know",
    places: "Places",
    details: "Details",
    page: "Page",
    drawing: "Drawing",
    log: "Log",
    toggle: "List",
    subject: "What to bring on Thursday",
    greeting: "Dear Maya,",
    p1: "Here is the plan for the site visit next week.",
    p2: "We meet at ten at the front desk. Please wear shoes you can walk in. We go ahead in the rain as well.",
    p3: "Lunch is on us. Let me know by Tuesday if there is anything you don’t eat.",
    closing: "Daniel Reed",
    from1: "Daniel Reed",
    from2: "Priya Shah",
    from3: "Tom Becker",
    from4: "Elena Rossi",
    subject2: "New address for invoices",
    subject3: "Minutes from Monday",
    subject4: "Shifts for next month",
    doText:
      "Use it where people like different widths, such as a list and its letter.",
    doRail:
      "A few places people know, each with an icon of its own, can fold to a rail.",
    dontRail:
      "Rows that share one icon cannot be told apart in a rail. Let that panel go to nothing.",
    dontText:
      "Without a least width the panel can be drawn until its words can no longer be read.",
  },
});

function SideBySide() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup style={{ height: 280 }}>
      <ResizablePanel
        defaultSize="28%"
        minSize={128}
        maxSize={360}
        style={{ padding: "var(--space-6)" }}
      >
        <List>
          <ListItem>
            <ListRow selected>
              <ListText title={t.trip} description={t.tripNote} />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title={t.gift} description={t.giftNote} />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title={t.books} description={t.booksNote} />
            </ListRow>
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={160}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{t.trip}</h3>
        <p style={{ margin: 0 }}>{t.tripText}</p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function FoldingToIcons() {
  const t = useTexts(texts);
  const [folded, setFolded] = useState(false);
  const [place, setPlace] = useState(t.inbox);
  const places = [
    { name: t.inbox, icon: Inbox, count: 12, note: t.inboxNote },
    { name: t.calendar, icon: CalendarDays, note: t.calendarNote },
    {
      name: t.voices,
      icon: MessageSquareText,
      count: 3,
      note: t.voicesNote,
    },
    { name: t.files, icon: FolderClosed, note: t.filesNote },
  ];
  const team = [
    { name: t.members, icon: UsersRound, note: t.membersNote },
    { name: t.reports, icon: ChartNoAxesColumn, note: t.reportsNote },
  ];
  const row = ({ name, icon, count }: (typeof places)[number]) => (
    <ListItem key={name}>
      <Tooltip label={name} side="inline-end" disabled={!folded}>
        <ListRow selected={name === place} onClick={() => setPlace(name)}>
          <Icon icon={icon} />
          <ListText title={name} count={count} />
        </ListRow>
      </Tooltip>
    </ListItem>
  );
  return (
    <ResizablePanelGroup style={{ height: 420 }}>
      <ResizablePanel
        collapsible
        // An icon of 16 px, 12 px beside it in the row and 8 px beside the row, on both sides.
        collapsedSize={56}
        defaultSize={232}
        minSize={176}
        maxSize={320}
        collapsed={folded}
        onCollapsedChange={setFolded}
        style={{ display: "flex", flexDirection: "column" }}
      >
        <ResizablePanelHead
          action={
            <IconButton
              label={folded ? t.railOpen : t.railFold}
              tone="plain"
              onClick={() => setFolded(!folded)}
            >
              <Icon icon={PanelLeft} />
            </IconButton>
          }
        >
          {t.railHome}
        </ResizablePanelHead>
        <nav
          aria-label={t.railPlaces}
          style={{ flex: 1, padding: "0 var(--space-4)" }}
        >
          <List size="compact" following>
            {places.map(row)}
            <ListItem>
              <ListLabel>{t.railTeam}</ListLabel>
            </ListItem>
            {team.map(row)}
          </List>
        </nav>
        <div style={{ padding: "var(--space-4)" }}>
          <List size="compact" following>
            <ListItem>
              <Tooltip label={t.settings} side="inline-end" disabled={!folded}>
                <ListRow>
                  <Icon icon={Settings} />
                  <ListText title={t.settings} />
                </ListRow>
              </Tooltip>
            </ListItem>
          </List>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={140}
        style={{ padding: "var(--space-8) var(--space-10)" }}
      >
        <h3 style={{ margin: "0 0 var(--space-4)" }}>{place}</h3>
        <p style={{ margin: 0 }}>
          {[...places, ...team].find(({ name }) => name === place)?.note}
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function ThreePanels() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup style={{ height: 240 }}>
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        {t.places}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={160} style={{ padding: "var(--space-8)" }}>
        {t.page}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="25%"
        minSize={120}
        style={{ padding: "var(--space-8)" }}
      >
        {t.details}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function OneAboveTheOther() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup orientation="vertical" style={{ height: 320 }}>
      <ResizablePanel minSize={80} style={{ padding: "var(--space-8)" }}>
        {t.drawing}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        defaultSize="35%"
        minSize={64}
        style={{ padding: "var(--space-8)" }}
      >
        {t.log}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Collapsing() {
  const t = useTexts(texts);
  const [width, setWidth] = useState(220);
  return (
    <ResizablePanelGroup style={{ height: 260 }}>
      <ResizablePanel
        collapsible
        defaultSize={220}
        minSize={160}
        maxSize={360}
        size={width}
        onSizeCommitted={setWidth}
        style={{ padding: "var(--space-8)" }}
      >
        {t.places}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={200} style={{ padding: "var(--space-6)" }}>
        <IconButton
          label={t.toggle}
          tone="plain"
          aria-expanded={width > 0}
          onClick={() => setWidth(width > 0 ? 0 : 220)}
        >
          <Icon icon={PanelLeft} size={20} />
        </IconButton>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Remembered() {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup storageKey="notes-panels" style={{ height: 200 }}>
      <ResizablePanel
        defaultSize="50%"
        minSize="25%"
        style={{ padding: "var(--space-8)" }}
      >
        {t.page}
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize="25%" style={{ padding: "var(--space-8)" }}>
        {t.details}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function ListAndLetter() {
  const t = useTexts(texts);
  const letters = [
    { from: t.from1, subject: t.subject },
    { from: t.from2, subject: t.subject2 },
    { from: t.from3, subject: t.subject3 },
    { from: t.from4, subject: t.subject4 },
  ];
  const [open, setOpen] = useState(t.subject);
  return (
    <ResizablePanelGroup style={{ height: 440 }}>
      <ResizablePanel defaultSize={280} minSize={200} maxSize={420}>
        <ScrollArea style={{ height: "100%" }}>
          <List style={{ padding: "var(--space-6) 0 0 var(--space-6)" }}>
            {letters.map(({ from, subject }) => (
              <ListItem key={subject}>
                <ListRow
                  selected={subject === open}
                  onClick={() => setOpen(subject)}
                >
                  <Avatar name={from} />
                  <ListText title={from} description={subject} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel minSize={280}>
        <ScrollArea style={{ height: "100%" }}>
          <article
            style={{
              maxWidth: 560,
              padding: "var(--space-10) var(--space-4) 0 var(--space-12)",
            }}
          >
            <h3 style={{ margin: "0 0 var(--space-8)" }}>{open}</h3>
            <p>{t.greeting}</p>
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
            <p>{t.closing}</p>
          </article>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Beside({ least }: { readonly least: number }) {
  const t = useTexts(texts);
  return (
    <ResizablePanelGroup style={{ height: 160 }}>
      <ResizablePanel
        defaultSize={least === 0 ? 44 : 132}
        minSize={least}
        style={{ padding: "var(--space-6)" }}
      >
        <List
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "var(--space-4)",
          }}
        >
          <ListItem>
            <ListText title={t.from1} description={t.subject} />
          </ListItem>
          <ListItem>
            <ListText title={t.from2} description={t.subject2} />
          </ListItem>
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={least}
        style={{ padding: "var(--space-6) var(--space-8)" }}
      >
        {t.p1}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

function Rail({ icons }: { readonly icons: readonly LucideIcon[] }) {
  const t = useTexts(texts);
  const names = [t.inbox, t.calendar, t.files];
  return (
    <ResizablePanelGroup style={{ height: 160 }}>
      <ResizablePanel
        collapsible
        collapsedSize={56}
        defaultSize={56}
        minSize={120}
        style={{ padding: "var(--space-4)" }}
      >
        <List size="compact">
          {icons.map((icon, index) => (
            <ListItem key={names[index]}>
              <ListRow>
                <Icon icon={icon} />
                <ListText title={names[index]} />
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel
        minSize={80}
        style={{ padding: "var(--space-6) var(--space-8)" }}
      >
        {t.calendarNote}
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export default function ResizableDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.beside} note={t.besideNote} flush of={SideBySide} />
      <Example title={t.rail} note={t.railNote} flush of={FoldingToIcons} />
      <Example title={t.three} note={t.threeNote} flush of={ThreePanels} />
      <Example title={t.above} flush of={OneAboveTheOther} />
      <Example
        title={t.collapsing}
        note={t.collapsingNote}
        flush
        of={Collapsing}
      />
      <Example
        title={t.remembered}
        note={t.rememberedNote}
        flush
        of={Remembered}
      />
      <Example title={t.mail} flush of={ListAndLetter} />
      <Advice title={t.advice}>
        <DemoDo note={t.doText}>
          <Beside least={120} />
        </DemoDo>
        <DemoDont note={t.dontText}>
          <Beside least={0} />
        </DemoDont>
        <DemoDo note={t.doRail}>
          <Rail icons={[Inbox, CalendarDays, FolderClosed]} />
        </DemoDo>
        <DemoDont note={t.dontRail}>
          <Rail icons={[FileText, FileText, FileText]} />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
