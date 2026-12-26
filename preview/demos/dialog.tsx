import {
  Archive,
  Bell,
  CalendarPlus,
  FileText,
  Languages,
  Mic,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Upload,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Button, IconButton } from "../../registry/ui/button";
import { CheckBox } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogScroll,
  type DialogSize,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { Exchange } from "../../registry/ui/exchange";
import {
  Field,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import { StableText } from "../../registry/ui/stable-text";
import { Switch } from "../../registry/ui/switch";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ダイアログ", zh: "对话框", en: "Dialog" },
  group: "overlays",
  order: 1,
};

const texts = defineTexts({
  ja: {
    sizes: "大きさ",
    sizesNote: "スマートフォンでは、large、wide、full は画面全体に広がります。",
    small: "小",
    regular: "標準",
    large: "大",
    wide: "横長",
    full: "画面いっぱい",
    groups: "まとまりのあるフォーム",
    groupsNote: "項目がいくつかのまとまりに分かれるなら large です。",
    setUp: "会議を準備",
    setUpText: "ここで決めた内容は、招待メールにそのまま載ります。",
    basics: "基本",
    name: "会議名",
    nameValue: "4月の導入に向けた打ち合わせ",
    place: "場所",
    placeValue: "3階 会議室B",
    date: "日にち",
    dateValue: "3月12日（木）",
    time: "時間",
    timeValue: "14:00〜15:00",
    records: "記録",
    record: "録音する",
    recordText: "開始前に、参加者へ録音の確認が届きます。",
    summary: "終了後に要約を作る",
    summaryText: "決定事項と宿題を、数分でまとめます。",
    sharing: "共有",
    mailAll: "参加者全員に議事録を送る",
    mailTeam: "同じチームの人も読めるようにする",
    invite: "招待を送る",
    compare: "一覧と中身を並べる",
    compareNote:
      "steady を付けると、選ぶたびに中身が変わっても高さは動きません。",
    history: "変更履歴",
    historyText: "版を選ぶと、その時点の内容を確認できます。",
    version4: "今日 10:24",
    version3: "昨日 18:02",
    version2: "3月5日 15:40",
    version1: "3月5日 15:12",
    editor1: "佐藤 美咲",
    editor2: "鈴木 健太",
    restore: "この版に戻す",
    settings: "設定",
    settingsExample: "横に項目が並ぶ設定",
    settingsNote: "幅も高さも一定なので、項目を切り替えても画面は動きません。",
    general: "表示と言語",
    recording: "録音",
    notices: "通知",
    members: "メンバー",
    largeText: "文字を大きくする",
    largeTextText: "議事録の本文だけに適用されます。",
    weekStart: "週の始まりを月曜日にする",
    weekStartText: "カレンダーと週報の並びが変わります。",
    autoRecord: "会議が始まったら録音する",
    autoRecordText: "予定に入っている会議だけが対象です。",
    silence: "無音の部分を飛ばす",
    silenceText: "再生するときに、10秒以上の沈黙を省きます。",
    newMinutes: "議事録ができたとき",
    newMinutesText: "自分が参加した会議だけを知らせます。",
    dueTasks: "宿題の期限が近いとき",
    dueTasksText: "前日の朝9時に届きます。",
    guests: "社外の人の招待を許可する",
    guestsText: "招待された人が見られるのは、その会議だけです。",
    approve: "参加に承認を必要とする",
    approveText: "管理者が認めるまで、参加は保留になります。",
    edges: "端まで使う一覧",
    edgesNote:
      "flush を付けた DialogBody は、余白を越えて左右の端まで届きます。",
    handOver: "担当を変える",
    handOverText: "見積もりの確認を、誰に任せますか？",
    person1: "佐藤 美咲",
    person2: "鈴木 健太",
    person3: "高橋 由美",
    person4: "田中 大輔",
    person5: "伊藤 彩",
    person6: "渡辺 翔",
    sales: "営業部",
    systems: "情報システム部",
    office: "総務部",
    handIt: "任せる",
    resizing: "途中で広げる",
    resizingNote: "開いたまま size を変えると、枠はなめらかに広がります。",
    showPreview: "内容を見る",
    hidePreview: "内容を隠す",
    line1: "見積もりは、利用者40名、契約1年を前提に作り直すことになりました。",
    line2: "導入は4月の第2週から始め、最初の2週間は営業部だけで使います。",
    line3:
      "既存の議事録は、直近1年分だけを移します。それより前のものは保管庫に残します。",
    line4: "権限は部門ごとに分け、管理者は各部門に1名ずつ置きます。",
    line5: "次回は3月12日。それまでに、情報システム部の確認を済ませます。",
    line6: "費用の承認は、来週の部長会で諮ります。資料は金曜までに用意します。",
    line7: "研修は2回に分け、1回目は基本の操作、2回目は検索と共有を扱います。",
    basicNote: "アイコン、見出し、説明、閉じるボタン、そして同じ幅のボタン。",
    controlled: "コードから開閉する",
    controlledNote: "open と onOpenChange を渡すと、開閉を自分で決められます。",
    input: "フォームを入れる",
    long: "長い内容",
    longNote: "見出しとボタンはそのまま、中身だけがスクロールします。",
    nested: "重ねて開く",
    locked: "作業中は閉じない",
    scene: "次の会議を決める",
    sceneNote:
      "ポップオーバー、ダイアログ、メニューを重ねても、Escape は上から一枚ずつ閉じます。",
    basic: "基本",
    inputNote: "背景をクリックしても閉じないので、書きかけの文は失われません。",
    lockedNote: "処理が終わるまで、Escape も閉じるボタンも効きません。",
    changing: "中身が変わる",
    changingNote:
      "開いているあいだに行が増減しても、高さはなめらかに変わります。",
    nestedNote:
      "Escape は一度に一枚だけ閉じ、フォーカスは開いたボタンに戻ります。",
    share: "議事録を共有",
    shareTitle: "議事録を共有しますか？",
    shareText: "参加者の全員に、決定事項と宿題をまとめたメールを送ります。",
    cancel: "キャンセル",
    shareIt: "共有する",
    write: "メモを書く",
    notes: "会議のメモ",
    notesText: "変換中の Escape は候補を閉じるだけで、この画面は閉じません。",
    topics: "話したいこと",
    topicsHint: "来期の予算と、導入の時期について",
    save: "保存する",
    importTerms: "用語集を取り込む",
    importTitle: "用語集を取り込みます",
    importing: "取り込んでいます。終わるまでこのままお待ちください。",
    importText: "128件の用語を追加します。同じ名前の用語は上書きされます。",
    importIt: "取り込む",
    setAgenda: "議題を決める",
    agenda: "議題",
    agendaText: "行が増えても、枠は跳ねずに伸びます。",
    item1: "前回の宿題の確認",
    item2: "見積もりの前提",
    item3: "導入までの日程",
    minutes: (count: number) => `${count}分`,
    fewer: "減らす",
    more: "議題を追加",
    read: "決定事項を読む",
    decisions: "決定事項",
    close: "閉じる",
    nextTime: "次回の予定",
    nextMeeting: "次回の会議",
    when: "3月12日の14:00から1時間",
    editDetails: "詳細を編集",
    topmost: "Escape は、いちばん上のものだけを閉じます。",
    quote: "見積もりの確認",
    actions: "操作",
    rename: "名前を変える",
    postpone: "次回に回す",
    callOff: "取り消す",
    callOffTitle: "会議を取り消しますか？",
    callOffText: "参加者に、取り消しの連絡が届きます。",
    back: "戻る",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "在手机上，large、wide 和 full 会铺满整个屏幕。",
    small: "小",
    regular: "标准",
    large: "大",
    wide: "宽",
    full: "接近全屏",
    groups: "分组的表单",
    groupsNote: "填写的内容分成几组时，用 large。",
    setUp: "准备会议",
    setUpText: "这里填写的内容会原样写进邀请邮件。",
    basics: "基本信息",
    name: "会议名称",
    nameValue: "4 月上线准备会",
    place: "地点",
    placeValue: "3 楼会议室 B",
    date: "日期",
    dateValue: "3 月 12 日（周四）",
    time: "时间",
    timeValue: "14:00–15:00",
    records: "记录",
    record: "录音",
    recordText: "开始之前，参会人会收到录音确认。",
    summary: "会后生成摘要",
    summaryText: "几分钟内整理出决定与待办。",
    sharing: "分享",
    mailAll: "把会议纪要发给所有参会人",
    mailTeam: "同一团队的人也可以阅读",
    invite: "发送邀请",
    compare: "列表与内容并排",
    compareNote: "加上 steady，切换选中的内容时高度保持不变。",
    history: "修改记录",
    historyText: "选中一个版本，查看当时的内容。",
    version4: "今天 10:24",
    version3: "昨天 18:02",
    version2: "3 月 5 日 15:40",
    version1: "3 月 5 日 15:12",
    editor1: "林晓雯",
    editor2: "陈宇",
    restore: "恢复此版本",
    settings: "设置",
    settingsExample: "侧边带导航的设置",
    settingsNote: "宽高固定，切换栏目时窗口纹丝不动。",
    general: "显示与语言",
    recording: "录音",
    notices: "通知",
    members: "成员",
    largeText: "放大文字",
    largeTextText: "只影响会议纪要的正文。",
    weekStart: "每周从星期一开始",
    weekStartText: "日历和周报会按此排列。",
    autoRecord: "会议开始时自动录音",
    autoRecordText: "只对日程里的会议生效。",
    silence: "跳过静音片段",
    silenceText: "播放时略过 10 秒以上的沉默。",
    newMinutes: "会议纪要完成时",
    newMinutesText: "只通知自己参加过的会议。",
    dueTasks: "待办临近截止时",
    dueTasksText: "前一天早上 9 点提醒。",
    guests: "允许邀请外部人员",
    guestsText: "受邀的人只能看到那一场会议。",
    approve: "加入需要批准",
    approveText: "管理员同意之前，申请会一直保留。",
    edges: "延伸到边缘的列表",
    edgesNote: "带 flush 的 DialogBody 会越过内边距，一直到左右两边。",
    handOver: "更换负责人",
    handOverText: "确认报价这件事交给谁？",
    person1: "林晓雯",
    person2: "陈宇",
    person3: "赵一帆",
    person4: "王思远",
    person5: "周雨桐",
    person6: "吴子涵",
    sales: "销售部",
    systems: "信息系统部",
    office: "行政部",
    handIt: "交给此人",
    resizing: "打开后变宽",
    resizingNote: "打开时改变 size，窗口会平稳地展开。",
    showPreview: "查看内容",
    hidePreview: "收起内容",
    line1: "报价按 40 名用户、合同一年重新制作。",
    line2: "4 月第二周开始上线，头两周只在销售部使用。",
    line3: "旧的会议纪要只迁移最近一年的，更早的留在档案库。",
    line4: "权限按部门划分，每个部门设一名管理员。",
    line5: "下次会议是 3 月 12 日，在此之前请信息系统部完成确认。",
    line6: "费用由下周的部长会审批，资料周五前备好。",
    line7: "培训分两次：第一次讲基本操作，第二次讲搜索与共享。",
    basicNote: "图标、标题、说明、关闭按钮，以及等宽的操作按钮。",
    controlled: "由代码控制开关",
    controlledNote: "传入 open 和 onOpenChange，就由你决定何时开关。",
    input: "放表单",
    long: "内容较长",
    longNote: "标题和按钮不动，只有内容滚动。",
    nested: "叠放",
    locked: "处理中不能关闭",
    scene: "安排下次会议",
    sceneNote: "气泡、对话框和菜单叠在一起时，Escape 从最上面一层层关闭。",
    basic: "基本用法",
    inputNote: "点击背景不会关闭，写到一半的内容不会丢。",
    lockedNote: "处理完成之前，Escape 和关闭按钮都无效。",
    changing: "内容变化",
    changingNote: "打开时内容增减，高度平滑过渡。",
    nestedNote: "Escape 一次只关一层，焦点回到打开它的按钮。",
    share: "分享会议纪要",
    shareTitle: "要分享会议纪要吗？",
    shareText: "会给所有参会人发送一封邮件，汇总决定与待办。",
    cancel: "取消",
    shareIt: "分享",
    write: "写备忘",
    notes: "会议备忘",
    notesText: "输入法组字时按 Escape 只会关闭候选，不会关闭这个窗口。",
    topics: "想讨论的事",
    topicsHint: "下一季度的预算，以及上线时间",
    save: "保存",
    importTerms: "导入术语表",
    importTitle: "导入术语表",
    importing: "正在导入，请稍候。",
    importText: "将添加 128 条术语，同名的会被覆盖。",
    importIt: "导入",
    setAgenda: "确定议题",
    agenda: "议题",
    agendaText: "行数增加时，窗口平稳地变高，不会跳动。",
    item1: "确认上次的待办",
    item2: "报价的前提",
    item3: "上线前的日程",
    minutes: (count: number) => `${count} 分钟`,
    fewer: "减少",
    more: "添加议题",
    read: "阅读决定事项",
    decisions: "决定事项",
    close: "关闭",
    nextTime: "下次安排",
    nextMeeting: "下次会议",
    when: "3 月 12 日 14:00 开始，一小时",
    editDetails: "编辑详情",
    topmost: "Escape 只关闭最上面的一层。",
    quote: "确认报价",
    actions: "操作",
    rename: "重命名",
    postpone: "留到下次",
    callOff: "取消会议",
    callOffTitle: "要取消这次会议吗？",
    callOffText: "参会人会收到取消通知。",
    back: "返回",
  },
  en: {
    sizes: "Sizes",
    sizesNote: "On a phone, large, wide and full take the whole screen.",
    small: "Small",
    regular: "Regular",
    large: "Large",
    wide: "Wide",
    full: "Full",
    groups: "A form in groups",
    groupsNote: "Once the fields fall into groups, large gives them room.",
    setUp: "Set up a meeting",
    setUpText: "The invitation will say exactly what you enter here.",
    basics: "Basics",
    name: "Name",
    nameValue: "Getting ready for April",
    place: "Place",
    placeValue: "Room B, third floor",
    date: "Date",
    dateValue: "Thursday, 12 March",
    time: "Time",
    timeValue: "14:00–15:00",
    records: "Recording",
    record: "Record the meeting",
    recordText: "Guests are asked for their consent before it starts.",
    summary: "Write a summary afterwards",
    summaryText: "Decisions and follow-ups, ready within minutes.",
    sharing: "Sharing",
    mailAll: "Send the minutes to everyone who attended",
    mailTeam: "Let the rest of the team read them",
    invite: "Send invitations",
    compare: "A list beside its content",
    compareNote: "With steady the height stays the same, whatever is selected.",
    history: "Version history",
    historyText: "Select a version to read what it said.",
    version4: "Today, 10:24",
    version3: "Yesterday, 18:02",
    version2: "5 March, 15:40",
    version1: "5 March, 15:12",
    editor1: "Maya Collins",
    editor2: "Owen Hart",
    restore: "Restore this version",
    settings: "Settings",
    settingsExample: "Settings with a navigation",
    settingsNote:
      "Width and height are fixed, so nothing moves from one section to the next.",
    general: "Display and language",
    recording: "Recording",
    notices: "Notifications",
    members: "Members",
    largeText: "Larger text",
    largeTextText: "Applies to the text of the minutes only.",
    weekStart: "Start the week on Monday",
    weekStartText: "Changes the calendar and the weekly report.",
    autoRecord: "Record when a meeting starts",
    autoRecordText: "Only for meetings in your calendar.",
    silence: "Skip silence",
    silenceText: "Playback leaves out pauses of more than ten seconds.",
    newMinutes: "When minutes are ready",
    newMinutesText: "Only for meetings you attended.",
    dueTasks: "When a follow-up is due",
    dueTasksText: "Arrives at nine the morning before.",
    guests: "Allow guests from outside",
    guestsText: "They see the meeting they were invited to, and nothing else.",
    approve: "Approve new members",
    approveText: "Requests wait until an admin accepts them.",
    edges: "A list from edge to edge",
    edgesNote: "With flush, DialogBody goes past the padding to both edges.",
    handOver: "Hand it over",
    handOverText: "Who should review the quote?",
    person1: "Maya Collins",
    person2: "Owen Hart",
    person3: "Ines Moreau",
    person4: "Theo Lindqvist",
    person5: "Priya Shah",
    person6: "James Porter",
    sales: "Sales",
    systems: "IT",
    office: "Operations",
    handIt: "Hand over",
    resizing: "Wider while open",
    resizingNote: "Change size while it is open and the window grows smoothly.",
    showPreview: "Show the minutes",
    hidePreview: "Hide the minutes",
    line1: "The quote will be redone for 40 users and a one-year contract.",
    line2:
      "We go live in the second week of April; for the first two weeks only Sales will use it.",
    line3:
      "Only the last year of minutes moves over. Anything older stays in the archive.",
    line4: "Permissions are set per department, with one admin in each.",
    line5:
      "We meet again on 12 March. IT will have finished its review by then.",
    line6:
      "The budget goes to the department heads next week. The papers are due on Friday.",
    line7:
      "Training comes in two parts: the basics first, then search and sharing.",
    basicNote:
      "An icon, a title, a description, a way to close, and buttons of equal width.",
    controlled: "Opened from code",
    controlledNote:
      "With open and onOpenChange you decide when it opens and closes.",
    input: "With a form",
    long: "Long content",
    longNote: "The title and the buttons stay, and only the content scrolls.",
    nested: "One over another",
    locked: "Locked while it works",
    scene: "Planning the next meeting",
    sceneNote:
      "With a popover, dialogs and a menu over one another, Escape closes them one by one from the top.",
    basic: "Basic",
    inputNote:
      "A click on the backdrop does not close it, so a draft is never lost.",
    lockedNote:
      "Until the work is done, neither Escape nor the close button does anything.",
    changing: "Changing content",
    changingNote: "When rows come and go, the height follows smoothly.",
    nestedNote:
      "Escape closes one at a time, and the focus returns to the button that opened it.",
    share: "Share the minutes",
    shareTitle: "Share the minutes?",
    shareText:
      "Everyone who attended gets an email with the decisions and follow-ups.",
    cancel: "Cancel",
    shareIt: "Share",
    write: "Write a note",
    notes: "Meeting notes",
    notesText:
      "While an input method is composing, Escape only closes its suggestions, not this window.",
    topics: "What to talk about",
    topicsHint: "Next quarter’s budget and the launch date",
    save: "Save",
    importTerms: "Import a glossary",
    importTitle: "Import this glossary",
    importing: "Importing. Please wait until it is done.",
    importText:
      "128 terms will be added. Terms with the same name are overwritten.",
    importIt: "Import",
    setAgenda: "Set the agenda",
    agenda: "Agenda",
    agendaText: "More rows make the window grow, without a jump.",
    item1: "Follow-ups from last time",
    item2: "What the quote assumes",
    item3: "The road to launch",
    minutes: (count: number) => `${count} min`,
    fewer: "Remove one",
    more: "Add an item",
    read: "Read the decisions",
    decisions: "Decisions",
    close: "Close",
    nextTime: "Next time",
    nextMeeting: "Next meeting",
    when: "12 March at 14:00, for one hour",
    editDetails: "Edit details",
    topmost: "Escape closes only the topmost one.",
    quote: "Review the quote",
    actions: "Actions",
    rename: "Rename",
    postpone: "Leave for next time",
    callOff: "Call off",
    callOffTitle: "Call off the meeting?",
    callOffText: "Everyone invited will be told.",
    back: "Back",
  },
});

const list = {
  display: "grid",
  gap: "var(--space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Basic() {
  const t = useTexts(texts);

  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.share}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Share2} size={20} />
          </DialogIcon>
          <DialogTitle>{t.shareTitle}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
          >
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        {t.share}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.shareTitle}</DialogTitle>
            <DialogDescription>{t.shareText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button tone="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button tone="primary" onClick={() => setOpen(false)}>
              {t.shareIt}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Decisions({
  size,
  label,
}: {
  readonly size: DialogSize;
  readonly label: string;
}) {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {label}
      </DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>{t.decisions}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <span>{t.line1}</span>
            <span>{t.line2}</span>
            <span>{t.line3}</span>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose render={<Button tone="primary" />}>
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Decisions size="small" label={t.small} />
      <Decisions size="regular" label={t.regular} />
      <Decisions size="large" label={t.large} />
      <Decisions size="wide" label={t.wide} />
      <Decisions size="full" label={t.full} />
    </Variants>
  );
}

function FormInGroups() {
  const t = useTexts(texts);
  const pair = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "var(--space-8)",
  } as const;
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        {t.setUp}
      </DialogTrigger>
      <DialogContent size="large">
        <DialogHeader>
          <DialogTitle size="large">{t.setUp}</DialogTitle>
          <DialogDescription>{t.setUpText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-16)" }}>
            <Fieldset>
              <FieldsetLegend>{t.basics}</FieldsetLegend>
              <div style={pair}>
                <Field>
                  <FieldLabel>{t.name}</FieldLabel>
                  <Input defaultValue={t.nameValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.place}</FieldLabel>
                  <Input defaultValue={t.placeValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.date}</FieldLabel>
                  <Input defaultValue={t.dateValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.time}</FieldLabel>
                  <Input defaultValue={t.timeValue} />
                </Field>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>{t.records}</FieldsetLegend>
              <div style={pair}>
                <Choice
                  control={<CheckBox defaultChecked />}
                  description={t.recordText}
                >
                  {t.record}
                </Choice>
                <Choice
                  control={<CheckBox defaultChecked />}
                  description={t.summaryText}
                >
                  {t.summary}
                </Choice>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>{t.sharing}</FieldsetLegend>
              <Choice control={<CheckBox defaultChecked />}>{t.mailAll}</Choice>
              <Choice control={<CheckBox />}>{t.mailTeam}</Choice>
            </Fieldset>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose render={<Button tone="primary" />}>
            {t.invite}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ListAndContent() {
  const t = useTexts(texts);
  const versions = [
    {
      time: t.version4,
      editor: t.editor1,
      lines: [t.line1, t.line2, t.line3, t.line4, t.line5, t.line6, t.line7],
    },
    {
      time: t.version3,
      editor: t.editor2,
      lines: [t.line1, t.line2, t.line3, t.line4],
    },
    { time: t.version2, editor: t.editor1, lines: [t.line1, t.line2] },
    { time: t.version1, editor: t.editor1, lines: [t.line1] },
  ];
  const [chosen, setChosen] = useState(0);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.history}
      </DialogTrigger>
      <DialogContent size="wide" steady>
        <DialogHeader>
          <DialogTitle>{t.history}</DialogTitle>
          <DialogDescription>{t.historyText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush columns="300px minmax(0, 1fr)">
          <ScrollArea>
            <List style={{ padding: "var(--space-8) 0 var(--space-8) 16px" }}>
              {versions.map(({ time, editor }, index) => (
                <ListItem key={time}>
                  <ListRow
                    selected={index === chosen}
                    onClick={() => setChosen(index)}
                  >
                    <ListText title={time} description={editor} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
          <DialogScroll>
            <Exchange value={chosen} glides={false}>
              {versions[chosen]?.lines.map((line) => (
                <p key={line} style={{ margin: "0 0 var(--space-6)" }}>
                  {line}
                </p>
              ))}
            </Exchange>
          </DialogScroll>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === 0} />}
          >
            {t.restore}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WithNavigation() {
  const t = useTexts(texts);
  const sections = [
    {
      icon: Languages,
      name: t.general,
      rows: [
        [t.largeText, t.largeTextText],
        [t.weekStart, t.weekStartText],
      ],
    },
    {
      icon: Mic,
      name: t.recording,
      rows: [
        [t.autoRecord, t.autoRecordText],
        [t.silence, t.silenceText],
      ],
    },
    {
      icon: Bell,
      name: t.notices,
      rows: [
        [t.newMinutes, t.newMinutesText],
        [t.dueTasks, t.dueTasksText],
      ],
    },
    {
      icon: UsersRound,
      name: t.members,
      rows: [
        [t.guests, t.guestsText],
        [t.approve, t.approveText],
      ],
    },
  ];
  const [shown, setShown] = useState(t.general);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.settings}
      </DialogTrigger>
      <DialogContent size="full">
        <SidebarProvider breakpoint={664}>
          <DialogHeader>
            <DialogIcon>
              <SidebarTrigger />
            </DialogIcon>
            <DialogTitle>{t.settings}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody flush columns="260px minmax(0, 1fr)">
            <Sidebar label={t.settings}>
              <SidebarContent>
                <SidebarGroup>
                  {sections.map(({ icon, name }) => (
                    <SidebarItem
                      key={name}
                      icon={icon}
                      current={name === shown}
                      onClick={() => setShown(name)}
                    >
                      {name}
                    </SidebarItem>
                  ))}
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <DialogScroll>
              <Exchange value={shown} glides={false}>
                <Fieldset style={{ maxWidth: 560 }}>
                  <FieldsetLegend>{shown}</FieldsetLegend>
                  {sections
                    .find(({ name }) => name === shown)
                    ?.rows.map(([name, description]) => (
                      <Choice
                        key={name}
                        controlAtEnd
                        control={<Switch defaultChecked />}
                        description={description}
                      >
                        {name}
                      </Choice>
                    ))}
                </Fieldset>
              </Exchange>
            </DialogScroll>
          </DialogBody>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}

function FromEdgeToEdge() {
  const t = useTexts(texts);
  const people = [
    [t.person1, t.sales],
    [t.person2, t.sales],
    [t.person3, t.systems],
    [t.person4, t.systems],
    [t.person5, t.office],
    [t.person6, t.office],
  ] as const;
  const [chosen, setChosen] = useState<string>();
  return (
    <Dialog onOpenChange={(open) => open && setChosen(undefined)}>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={UsersRound} />} />
        }
      >
        {t.handOver}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.handOver}</DialogTitle>
          <DialogDescription>{t.handOverText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush>
          <ScrollArea style={{ maxHeight: 272 }}>
            <List style={{ padding: "var(--space-4) 0 var(--space-4) 12px" }}>
              {people.map(([name, team]) => (
                <ListItem key={name}>
                  <ListRow
                    selected={name === chosen}
                    onClick={() => setChosen(name)}
                  >
                    <Avatar name={name} />
                    <ListText title={name} description={team} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === undefined} />}
          >
            {t.handIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WithForm() {
  const t = useTexts(texts);

  const [note, setNote] = useState("");
  return (
    <Dialog onOpenChange={(open) => open && setNote("")}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Pencil} />} />}
      >
        {t.write}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.notes}</DialogTitle>
          <DialogDescription>{t.notesText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <Field>
          <FieldLabel>{t.topics}</FieldLabel>
          <Textarea
            minRows={4}
            value={note}
            placeholder={t.topicsHint}
            onValueChange={setNote}
          />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={note.trim() === ""} />}
          >
            {t.save}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LongContent() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={FileText} />} />}
      >
        {t.read}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.decisions}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll style={{ maxHeight: 240 }}>
          <p>{t.line1}</p>
          <p>{t.line2}</p>
          <p>{t.line3}</p>
          <p>{t.line4}</p>
          <p>{t.line5}</p>
          <p>{t.line6}</p>
          <p>{t.line7}</p>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="primary" />}>
            {t.close}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Growing() {
  const t = useTexts(texts);
  const agenda = [t.item1, t.item2, t.item3];
  const [items, setItems] = useState(agenda.slice(0, 1));
  return (
    <Dialog onOpenChange={(open) => open && setItems(agenda.slice(0, 1))}>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.setAgenda}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.agenda}</DialogTitle>
          <DialogDescription>{t.agendaText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <ul style={list}>
          {items.map((item, index) => (
            <li
              key={item}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              {item}
              <span>{t.minutes((index + 1) * 10)}</span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button
            tone="ghost"
            disabled={items.length === 1}
            onClick={() => setItems(items.slice(0, -1))}
          >
            {t.fewer}
          </Button>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            disabled={items.length === agenda.length}
            onClick={() => setItems(agenda.slice(0, items.length + 1))}
          >
            {t.more}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Widening() {
  const t = useTexts(texts);
  const [preview, setPreview] = useState(false);
  return (
    <Dialog onOpenChange={(open) => open && setPreview(false)}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Share2} />} />}
      >
        {t.share}
      </DialogTrigger>
      <DialogContent size={preview ? "large" : "small"}>
        <DialogHeader>
          <DialogTitle>{t.shareTitle}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        {preview && (
          <DialogScroll>
            <div style={{ display: "grid", gap: "var(--space-4)" }}>
              <span>{t.line1}</span>
              <span>{t.line2}</span>
              <span>{t.line3}</span>
              <span>{t.line4}</span>
              <span>{t.line5}</span>
            </div>
          </DialogScroll>
        )}
        <DialogFooter>
          <Button tone="ghost" onClick={() => setPreview(!preview)}>
            <StableText
              current={preview ? t.hidePreview : t.showPreview}
              variants={[t.showPreview, t.hidePreview]}
            />
          </Button>
          <DialogClose render={<Button tone="primary" />}>
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Nested() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.editDetails}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.nextMeeting}</DialogTitle>
          <DialogDescription>{t.when}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <Dialog>
            <DialogTrigger render={<Button tone="ghost" />}>
              {t.callOff}
            </DialogTrigger>
            <DialogContent size="small">
              <DialogHeader>
                <DialogTitle>{t.callOffTitle}</DialogTitle>
                <DialogDescription>{t.callOffText}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button tone="ghost" />}>
                  {t.back}
                </DialogClose>
                <DialogClose render={<Button tone="danger" />}>
                  {t.callOff}
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DialogClose render={<Button tone="primary" />}>{t.save}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Locked() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <Dialog open={open} onOpenChange={setOpen} locked={running}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Upload} />} />}
      >
        {t.importTerms}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Upload} size={20} />
          </DialogIcon>
          <DialogTitle>{t.importTitle}</DialogTitle>
          <DialogDescription>
            {running ? t.importing : t.importText}
          </DialogDescription>
          <DialogCloseButton disabled={running} />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" disabled={running} />}>
            {t.cancel}
          </DialogClose>
          <Button
            tone="primary"
            disabled={running}
            onClick={() => setRunning(true)}
          >
            {t.importIt}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NextMeeting() {
  const t = useTexts(texts);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        {t.nextTime}
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>{t.nextMeeting}</PopoverTitle>
        <p style={{ margin: 0 }}>{t.when}</p>
        <Dialog>
          <DialogTrigger render={<Button tone="secondary" size="small" />}>
            {t.editDetails}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.nextMeeting}</DialogTitle>
              <DialogDescription>{t.topmost}</DialogDescription>
              <DialogCloseButton />
            </DialogHeader>
            <ul style={list}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {t.quote}
                <Menu>
                  <MenuTrigger
                    render={
                      <IconButton label={t.actions} size="compact">
                        <Icon icon={MoreHorizontal} />
                      </IconButton>
                    }
                  />
                  <MenuContent>
                    <MenuItem>
                      <Icon icon={Pencil} />
                      {t.rename}
                    </MenuItem>
                    <MenuItem>
                      <Icon icon={Archive} />
                      {t.postpone}
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            </ul>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button tone="ghost" />}>
                  {t.callOff}
                </DialogTrigger>
                <DialogContent size="small">
                  <DialogHeader>
                    <DialogTitle>{t.callOffTitle}</DialogTitle>
                    <DialogDescription>{t.callOffText}</DialogDescription>
                    <DialogCloseButton />
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button tone="ghost" />}>
                      {t.back}
                    </DialogClose>
                    <DialogClose render={<Button tone="danger" />}>
                      {t.callOff}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button tone="primary" />}>
                {t.save}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PopoverContent>
    </Popover>
  );
}

export default function DialogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.controlled} note={t.controlledNote} of={Controlled} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.input} note={t.inputNote} of={WithForm} />
      <Example title={t.groups} note={t.groupsNote} of={FormInGroups} />
      <Example title={t.compare} note={t.compareNote} of={ListAndContent} />
      <Example
        title={t.settingsExample}
        note={t.settingsNote}
        of={WithNavigation}
      />
      <Example title={t.edges} note={t.edgesNote} of={FromEdgeToEdge} />
      <Example title={t.long} note={t.longNote} of={LongContent} />
      <Example title={t.changing} note={t.changingNote} of={Growing} />
      <Example title={t.resizing} note={t.resizingNote} of={Widening} />
      <Example title={t.nested} note={t.nestedNote} of={Nested} />
      <Example title={t.locked} note={t.lockedNote} of={Locked} />
      <Example title={t.scene} note={t.sceneNote} of={NextMeeting} />
    </Examples>
  );
}
