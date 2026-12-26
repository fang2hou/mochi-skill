import {
  Archive,
  Calendar,
  CircleUserRound,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  Star,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "../../registry/ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarNone,
  SidebarPage,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サイドバー", zh: "侧边栏", en: "Sidebar" },
  group: "layout",
  order: 8,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "current を付けた項目に、金色の背景が滑り込みます。",
    grouped: "グループに分ける",
    counted: "件数付き",
    framed: "上と下に置くもの",
    searched: "検索付き",
    narrowNote:
      "画面が breakpoint より狭いと、ボタンで開くドロワーになります。項目を選ぶと閉じ、フォーカスはボタンに戻ります。",
    hiding: "隠す・広げる",
    hidingNote:
      "collapsible を付けると、ボタンで隠せます。隠れている間は、左端にポインターを寄せるとページの上に出てきます。resizable を付けると、右の境目をドラッグして幅を変えられます。",
    whole: "アプリの画面",
    wholeNote:
      "900 px より狭い画面では、サイドバーがドロワーに変わります。storageKey を付けると、幅と隠したかどうかを覚えます。",
    narrow: "幅の狭い画面",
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
    members: "メンバー",
    archive: "アーカイブ",
    settings: "設定",
  },
  zh: {
    basic: "基本用法",
    basicNote: "金色底色会滑到带 current 的那一项。",
    grouped: "分组",
    counted: "带数量",
    framed: "页眉与页脚",
    searched: "带搜索",
    narrowNote:
      "窗口窄于 breakpoint 时会变成用按钮打开的抽屉。选中一项后自动关闭，焦点回到按钮。",
    hiding: "隐藏与调整宽度",
    hidingNote:
      "加上 collapsible 可以用按钮隐藏，隐藏后把指针移到左边缘，侧边栏会浮现在页面上方。加上 resizable 可以拖动右侧的分界线调整宽度。",
    whole: "完整的应用界面",
    wholeNote:
      "窗口窄于 900 px 时，侧边栏变成抽屉。加上 storageKey 会记住宽度和隐藏状态。",
    narrow: "窄屏",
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
    members: "成员",
    archive: "归档",
    settings: "设置",
  },
  en: {
    basic: "Basic",
    basicNote: "The golden background slides to the item with current.",
    grouped: "In groups",
    counted: "With counts",
    framed: "Header and footer",
    searched: "With a search",
    narrowNote:
      "Below breakpoint it becomes a drawer with a button to open it. Choosing an item closes it, and the focus returns to the button.",
    hiding: "Hiding and widening",
    hidingNote:
      "With collapsible the button hides it; while it is hidden, move the pointer to the left edge and it comes in over the page. With resizable its right edge can be dragged to change the width.",
    whole: "The window of an app",
    wholeNote:
      "In a window narrower than 900 px the sidebar turns into a drawer. With storageKey it remembers its width and whether it is hidden.",
    narrow: "In a narrow window",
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
    members: "Members",
    archive: "Archive",
    settings: "Settings",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              {t.inbox}
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              {t.today}
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              {t.drafts}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function Groups() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup heading={t.mine}>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading={t.team}>
            <SidebarItem icon={FileText}>{t.minutes}</SidebarItem>
            <SidebarItem icon={UsersRound}>{t.members}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function WithCounts() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              {t.today}
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              {t.starred}
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function HeaderAndFooter() {
  const t = useTexts(texts);
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation}>
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            {t.notes}
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            {t.person}
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}

function WithSearch() {
  const t = useTexts(texts);
  const [word, setWord] = useState("");
  const places = [t.inbox, t.today, t.drafts, t.starred, t.minutes];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label={t.navigation} style={{ height: 260 }}>
        <SidebarSearch label={t.search} value={word} onValueChange={setWord} />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarNone>{t.none}</SidebarNone>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function Narrow() {
  const t = useTexts(texts);
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>{t.notes}</strong>
      </header>
      <Sidebar label={t.navigation}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              {t.inbox}
            </SidebarItem>
            <SidebarItem icon={Star}>{t.starred}</SidebarItem>
            <SidebarItem icon={UsersRound}>{t.members}</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}

function HideAndWiden() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={160}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label={t.navigation}>
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  {t.inbox}
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  {t.today}
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  {t.starred}
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            {t.page}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function AppWindow() {
  const t = useTexts(texts);
  const [place, setPlace] = useState(t.today);
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label={t.navigation}>
            <SidebarContent>
              <SidebarGroup heading={t.mine}>
                <SidebarItem icon={Inbox} trailing={12} {...item(t.inbox)} />
                <SidebarItem icon={Calendar} trailing={3} {...item(t.today)} />
                <SidebarItem icon={NotebookPen} {...item(t.drafts)} />
              </SidebarGroup>
              <SidebarGroup heading={t.team}>
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item(t.minutes)}
                />
                <SidebarItem
                  icon={UsersRound}
                  trailing={9}
                  {...item(t.members)}
                />
              </SidebarGroup>
              <SidebarGroup heading={t.more}>
                <SidebarItem icon={Archive} {...item(t.archive)} />
                <SidebarItem icon={Settings} {...item(t.settings)} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarPage style={{ padding: "0 var(--space-10)" }}>
            {t.page}
          </SidebarPage>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default function SidebarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} ground="desk" of={Basic} />
      <Example title={t.grouped} ground="desk" of={Groups} />
      <Example title={t.counted} ground="desk" of={WithCounts} />
      <Example title={t.framed} ground="desk" of={HeaderAndFooter} />
      <Example title={t.searched} ground="desk" of={WithSearch} />
      <Example title={t.hiding} note={t.hidingNote} flush of={HideAndWiden} />
      <Example title={t.narrow} note={t.narrowNote} of={Narrow} />
      <Example title={t.whole} note={t.wholeNote} flush of={AppWindow} />
    </Examples>
  );
}
