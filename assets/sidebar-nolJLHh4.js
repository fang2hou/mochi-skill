import{t as e}from"./archive-Dq6Ovjbb.js";import{t}from"./book-open-CHTtWND7.js";import{t as n}from"./calendar-days-HYvTld_k.js";import{Dc as r,Hc as i,Vc as a,ci as o,di as s,fi as c,gi as l,hi as u,hs as d,ii as f,li as p,mi as m,ni as h,oc as g,pi as _,s as v,si as y,ui as b,zc as x}from"./index-DhEqkKWZ.js";import{t as S}from"./settings-CKdrgl-Y.js";import{t as C}from"./star-Cwl2NH1M.js";import{t as w}from"./users-D7VM4iVT.js";var T={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};T.node;var E=x(T),D={name:`inbox`,size:24,node:[[`polyline`,{points:`22 12 16 12 14 15 10 15 8 12 2 12`,key:`o97t9d`}],[`path`,{d:`M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11`,key:`1gpv7n`}]]};D.node;var O=x(D),k={name:`notebook-pen`,size:24,node:[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`,key:`re6nr2`}],[`path`,{d:`M2 6h4`,key:`aawbzj`}],[`path`,{d:`M2 10h4`,key:`l0bgd4`}],[`path`,{d:`M2 14h4`,key:`1gsvsf`}],[`path`,{d:`M2 18h4`,key:`1bu2t1`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`,key:`pqwjuv`}]]};k.node;var A=x(k),j=i(a(),1),M=g(),N={title:{ja:`サイドバー`,zh:`侧边栏`,en:`Sidebar`},group:`layout`,order:8},P=h({ja:{whole:`アプリのサイドバー`,wholeNote:`背景はポインターを追いかけ、選んだ項目には金色の背景が滑り込みます。文字の太さは背景の縁に沿って変わります。`,narrow:`幅の狭い画面`,narrowNote:`画面が breakpoint より狭いとドロワーになります。項目を選ぶと閉じ、フォーカスはボタンに戻ります。`,navigation:`ノートの場所`,notes:`ノート`,search:`場所を探す`,none:`見つかりませんでした`,person:`佐藤 美咲`,page:`選んだ場所の内容がここに表示されます。`,mine:`自分用`,team:`チーム`,more:`そのほか`,inbox:`受信箱`,today:`今日の予定`,drafts:`下書き`,starred:`スター付き`,minutes:`議事録`,documents:`資料`,knowledge:`ナレッジ`,members:`メンバー`,archive:`アーカイブ`,settings:`設定`},zh:{whole:`应用的侧边栏`,wholeNote:`底色跟着指针移动，选中时金色底色会滑过去，文字的粗细沿着它的边缘变化。`,narrow:`窄屏`,narrowNote:`窗口窄于 breakpoint 时会变成抽屉。选中一项后自动关闭，焦点回到按钮。`,navigation:`笔记位置`,notes:`笔记`,search:`查找位置`,none:`没有找到`,person:`林 晓雯`,page:`所选位置的内容会显示在这里。`,mine:`我的`,team:`团队`,more:`其他`,inbox:`收件箱`,today:`今日安排`,drafts:`草稿`,starred:`已加星标`,minutes:`会议纪要`,documents:`资料`,knowledge:`知识库`,members:`成员`,archive:`归档`,settings:`设置`},en:{whole:`The sidebar of an app`,wholeNote:`One background follows the pointer, a golden one slides to the chosen item, and the letters change weight along its edge.`,narrow:`In a narrow window`,narrowNote:`Below breakpoint it becomes a drawer. Choosing an item closes it, and the focus returns to the button.`,navigation:`Places for notes`,notes:`Notes`,search:`Find a place`,none:`Nothing found`,person:`Maya Collins`,page:`The place you choose shows up here.`,mine:`Mine`,team:`Team`,more:`More`,inbox:`Inbox`,today:`Today`,drafts:`Drafts`,starred:`Starred`,minutes:`Minutes`,documents:`Documents`,knowledge:`Knowledge`,members:`Members`,archive:`Archive`,settings:`Settings`}}),F=[{name:`mine`,entries:[{place:`inbox`,icon:O,count:12},{place:`today`,icon:n,count:3},{place:`drafts`,icon:A},{place:`starred`,icon:C,count:128}]},{name:`team`,entries:[{place:`minutes`,icon:r,count:46},{place:`documents`,icon:t},{place:`members`,icon:w,count:9}]},{name:`more`,entries:[{place:`archive`,icon:e},{place:`settings`,icon:S}]}];function I({place:e,onPlace:t}){let n=f(P),[r,i]=(0,j.useState)(``),a=F.map(({name:e,entries:t})=>({name:e,entries:t.filter(e=>n[e.place].toLowerCase().includes(r.trim().toLowerCase()))})).filter(({entries:e})=>e.length>0);return(0,M.jsxs)(y,{label:n.navigation,children:[(0,M.jsx)(s,{children:(0,M.jsxs)(`div`,{className:`pv-sidebar-brand`,children:[(0,M.jsx)(d,{icon:A,size:20}),n.notes]})}),(0,M.jsx)(u,{label:n.search,value:r,onValueChange:i}),(0,M.jsxs)(o,{children:[a.map(({name:r,entries:i})=>(0,M.jsx)(b,{heading:n[r],children:i.map(r=>(0,M.jsx)(c,{icon:r.icon,trailing:r.count,current:r.place===e,onClick:()=>t(r.place),children:n[r.place]},r.place))},r)),a.length===0?(0,M.jsx)(_,{children:n.none}):null]}),(0,M.jsx)(p,{children:(0,M.jsxs)(`div`,{className:`pv-sidebar-account`,children:[(0,M.jsx)(d,{icon:E,size:20}),n.person]})})]})}function L({place:e}){let t=f(P);return(0,M.jsxs)(`div`,{className:`pv-sidebar-page`,children:[(0,M.jsx)(`h4`,{children:t[e]}),(0,M.jsx)(`p`,{children:t.page})]})}function R(){let e=f(P),[t,n]=(0,j.useState)(`today`),[r,i]=(0,j.useState)(`members`);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(v,{title:e.whole,props:[`current`,`icon`,`trailing`,`heading`],note:e.wholeNote,code:{ja:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="ノートの場所">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          ノート
        </div>
      </SidebarHeader>
      <SidebarSearch label="場所を探す" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>見つかりませんでした</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          佐藤 美咲
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>選んだ場所の内容がここに表示されます。</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");

<SidebarProvider breakpoint={0}>
  <div>
    <Places place={place} onPlace={setPlace} />
    <Page place={place} />
  </div>
</SidebarProvider>`,zh:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="笔记位置">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          笔记
        </div>
      </SidebarHeader>
      <SidebarSearch label="查找位置" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>没有找到</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          林 晓雯
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>所选位置的内容会显示在这里。</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");

<SidebarProvider breakpoint={0}>
  <div>
    <Places place={place} onPlace={setPlace} />
    <Page place={place} />
  </div>
</SidebarProvider>`,en:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="Places for notes">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          Notes
        </div>
      </SidebarHeader>
      <SidebarSearch label="Find a place" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>Nothing found</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          Maya Collins
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>The place you choose shows up here.</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");

<SidebarProvider breakpoint={0}>
  <div>
    <Places place={place} onPlace={setPlace} />
    <Page place={place} />
  </div>
</SidebarProvider>`},children:(0,M.jsx)(m,{breakpoint:0,children:(0,M.jsxs)(`div`,{className:`pv-sidebar-window`,children:[(0,M.jsx)(I,{place:t,onPlace:n}),(0,M.jsx)(L,{place:t})]})})}),(0,M.jsx)(v,{title:e.narrow,props:[`breakpoint`,`SidebarTrigger`],note:e.narrowNote,code:{ja:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="ノートの場所">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          ノート
        </div>
      </SidebarHeader>
      <SidebarSearch label="場所を探す" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>見つかりませんでした</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          佐藤 美咲
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>選んだ場所の内容がここに表示されます。</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");
const [narrowPlace, setNarrowPlace] = useState<Place>("members");

<SidebarProvider breakpoint={100_000}>
  <div>
    <header>
      <SidebarTrigger />
      ノート
    </header>
    <Page place={narrowPlace} />
  </div>
  <Places place={narrowPlace} onPlace={setNarrowPlace} />
</SidebarProvider>`,zh:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="笔记位置">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          笔记
        </div>
      </SidebarHeader>
      <SidebarSearch label="查找位置" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>没有找到</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          林 晓雯
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>所选位置的内容会显示在这里。</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");
const [narrowPlace, setNarrowPlace] = useState<Place>("members");

<SidebarProvider breakpoint={100_000}>
  <div>
    <header>
      <SidebarTrigger />
      笔记
    </header>
    <Page place={narrowPlace} />
  </div>
  <Places place={narrowPlace} onPlace={setNarrowPlace} />
</SidebarProvider>`,en:`import {
  Archive,
  BookOpen,
  CalendarDays,
  CircleUserRound,
  FileText,
  Inbox,
  type LucideIcon,
  NotebookPen,
  Settings,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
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
} from "./ui/sidebar";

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
    <Sidebar label="Places for notes">
      <SidebarHeader>
        <div>
          <Icon icon={NotebookPen} size={20} />
          Notes
        </div>
      </SidebarHeader>
      <SidebarSearch label="Find a place" value={word} onValueChange={setWord} />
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
        {found.length === 0 ? <SidebarNone>Nothing found</SidebarNone> : null}
      </SidebarContent>
      <SidebarFooter>
        <div>
          <Icon icon={CircleUserRound} size={20} />
          Maya Collins
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Page({ place }: { readonly place: Place }) {
  return (
    <div>
      <h4>{t[place]}</h4>
      <p>The place you choose shows up here.</p>
    </div>
  );
}

const [place, setPlace] = useState<Place>("today");
const [narrowPlace, setNarrowPlace] = useState<Place>("members");

<SidebarProvider breakpoint={100_000}>
  <div>
    <header>
      <SidebarTrigger />
      Notes
    </header>
    <Page place={narrowPlace} />
  </div>
  <Places place={narrowPlace} onPlace={setNarrowPlace} />
</SidebarProvider>`},children:(0,M.jsxs)(m,{breakpoint:1e5,children:[(0,M.jsxs)(`div`,{className:`pv-sidebar-phone`,children:[(0,M.jsxs)(`header`,{children:[(0,M.jsx)(l,{}),e.notes]}),(0,M.jsx)(L,{place:r})]}),(0,M.jsx)(I,{place:r,onPlace:i})]})})]})}export{R as default,N as meta};