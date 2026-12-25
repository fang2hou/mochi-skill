import {
  Archive,
  BookOpen,
  CalendarDays,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Icon } from "../../registry/ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarNone,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import { DemoSection, type DemoMeta, defineTexts, useTexts } from "../src/demo";
import "./sidebar.css";

export const meta: DemoMeta = {
  title: { ja: "サイドバー", zh: "侧边栏", en: "Sidebar" },
  group: "layout",
  order: 8,
};

const texts = defineTexts({
  ja: {
    whole: "アプリのサイドバー",
    wholeNote:
      "背景はポインターを追いかけ、選んだ項目には金色の背景が滑り込みます。文字の太さは背景の縁に沿って変わります。",
    narrow: "幅の狭い画面",
    narrowNote:
      "画面が breakpoint より狭いとドロワーになります。項目を選ぶと閉じ、フォーカスはボタンに戻ります。",
    navigation: "ノートの場所",
    notes: "ノート",
    search: "場所を探す",
    none: "見つかりませんでした",
    person: "佐藤 美咲",
    page: "選んだ場所の内容がここに表示されます。",
    mine: "自分用",
    team: "チーム",
    more: "そのほか",
    inbox: "受信箱",
    today: "今日の予定",
    drafts: "下書き",
    starred: "スター付き",
    minutes: "議事録",
    documents: "資料",
    knowledge: "ナレッジ",
    members: "メンバー",
    archive: "アーカイブ",
    settings: "設定",
  },
  zh: {
    whole: "应用的侧边栏",
    wholeNote:
      "底色跟着指针移动，选中时金色底色会滑过去，文字的粗细沿着它的边缘变化。",
    narrow: "窄屏",
    narrowNote:
      "窗口窄于 breakpoint 时会变成抽屉。选中一项后自动关闭，焦点回到按钮。",
    navigation: "笔记位置",
    notes: "笔记",
    search: "查找位置",
    none: "没有找到",
    person: "林 晓雯",
    page: "所选位置的内容会显示在这里。",
    mine: "我的",
    team: "团队",
    more: "其他",
    inbox: "收件箱",
    today: "今日安排",
    drafts: "草稿",
    starred: "已加星标",
    minutes: "会议纪要",
    documents: "资料",
    knowledge: "知识库",
    members: "成员",
    archive: "归档",
    settings: "设置",
  },
  en: {
    whole: "The sidebar of an app",
    wholeNote:
      "One background follows the pointer, a golden one slides to the chosen item, and the letters change weight along its edge.",
    narrow: "In a narrow window",
    narrowNote:
      "Below breakpoint it becomes a drawer. Choosing an item closes it, and the focus returns to the button.",
    navigation: "Places for notes",
    notes: "Notes",
    search: "Find a place",
    none: "Nothing found",
    person: "Maya Collins",
    page: "The place you choose shows up here.",
    mine: "Mine",
    team: "Team",
    more: "More",
    inbox: "Inbox",
    today: "Today",
    drafts: "Drafts",
    starred: "Starred",
    minutes: "Minutes",
    documents: "Documents",
    knowledge: "Knowledge",
    members: "Members",
    archive: "Archive",
    settings: "Settings",
  },
});

type Place =
  | "inbox"
  | "today"
  | "drafts"
  | "starred"
  | "minutes"
  | "documents"
  | "knowledge"
  | "members"
  | "archive"
  | "settings";

interface Entry {
  readonly place: Place;
  readonly icon: LucideIcon;
  readonly count?: number;
}

const groups: readonly {
  readonly name: "mine" | "team" | "more";
  readonly entries: readonly Entry[];
}[] = [
  {
    name: "mine",
    entries: [
      { place: "inbox", icon: Inbox, count: 12 },
      { place: "today", icon: CalendarDays, count: 3 },
      { place: "drafts", icon: NotebookPen },
      { place: "starred", icon: Star, count: 128 },
    ],
  },
  {
    name: "team",
    entries: [
      { place: "minutes", icon: FileText, count: 46 },
      { place: "documents", icon: BookOpen },
      { place: "members", icon: Users, count: 9 },
    ],
  },
  {
    name: "more",
    entries: [
      { place: "archive", icon: Archive },
      { place: "settings", icon: Settings },
    ],
  },
];

interface PlacesProps {
  readonly place: Place;
  readonly onPlace: (place: Place) => void;
}

function Places({ place, onPlace }: PlacesProps) {
  const t = useTexts(texts);
  const [word, setWord] = useState("");
  const found = groups
    .map(({ name, entries }) => ({
      name,
      entries: entries.filter((entry) =>
        t[entry.place].toLowerCase().includes(word.trim().toLowerCase()),
      ),
    }))
    .filter(({ entries }) => entries.length > 0);
  return (
    <Sidebar label={t.navigation}>
      <SidebarHeader>
        <div className="pv-sidebar-brand">
          <Icon icon={NotebookPen} size={20} />
          {t.notes}
        </div>
      </SidebarHeader>
      <SidebarSearch label={t.search} value={word} onValueChange={setWord} />
      <SidebarContent>
        {found.map(({ name, entries }) => (
          <SidebarGroup key={name} heading={t[name]}>
            {entries.map((entry) => (
              <SidebarItem
                key={entry.place}
                icon={entry.icon}
                trailing={entry.count}
                current={entry.place === place}
                onClick={() => onPlace(entry.place)}
              >
                {t[entry.place]}
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
        {found.length === 0 ? <SidebarNone>{t.none}</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div className="pv-sidebar-account">
          <Avatar name={t.person} size="small" />
          {t.person}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  const t = useTexts(texts);
  return (
    <div className="pv-sidebar-page">
      <h4>{t[place]}</h4>
      <p>{t.page}</p>
    </div>
  );
}

export default function SidebarDemo() {
  const t = useTexts(texts);
  const [place, setPlace] = useState<Place>("today");
  const [narrowPlace, setNarrowPlace] = useState<Place>("members");
  return (
    <>
      <DemoSection
        title={t.whole}
        props={["current", "icon", "trailing", "heading"]}
        note={t.wholeNote}
      >
        <SidebarProvider breakpoint={0}>
          <div className="pv-sidebar-window">
            <Places place={place} onPlace={setPlace} />
            <Page place={place} />
          </div>
        </SidebarProvider>
      </DemoSection>
      <DemoSection
        title={t.narrow}
        props={["breakpoint", "SidebarTrigger"]}
        note={t.narrowNote}
      >
        <SidebarProvider breakpoint={100_000}>
          <div className="pv-sidebar-phone">
            <header>
              <SidebarTrigger />
              {t.notes}
            </header>
            <Page place={narrowPlace} />
          </div>
          <Places place={narrowPlace} onPlace={setNarrowPlace} />
        </SidebarProvider>
      </DemoSection>
    </>
  );
}
