import{t as e}from"./archive-DOdBawu-.js";import{t}from"./calendar-DF5ISWyJ.js";import{$c as n,Ci as r,Hc as i,Si as a,Ts as o,_i as s,bi as c,fi as l,g as u,gc as d,gi as f,h as p,hi as m,nl as h,tl as g,ui as _,vi as v,wi as y,xi as b,yi as x}from"./index-SFltbzfK.js";import{t as S}from"./inbox-BQttiuWR.js";import{t as C}from"./notebook-pen-DA0agXHk.js";import{t as w}from"./settings-C6_MGlly.js";import{t as T}from"./star-TSGgOgrz.js";import{t as E}from"./users-round-n0_spKYT.js";var D={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};D.node;var O=n(D),k=h(g(),1),A=d(),j={title:{ja:`サイドバー`,zh:`侧边栏`,en:`Sidebar`},group:`layout`,order:8},M=_({ja:{basic:`基本`,basicNote:`current を付けた項目に、金色の背景が滑り込みます。`,grouped:`グループに分ける`,counted:`件数付き`,framed:`上と下に置くもの`,searched:`検索付き`,narrowNote:`画面が breakpoint より狭いと、ボタンで開くドロワーになります。項目を選ぶと閉じ、フォーカスはボタンに戻ります。`,whole:`アプリの画面`,wholeNote:`900 px より狭い画面では、サイドバーがドロワーに変わります。`,narrow:`幅の狭い画面`,navigation:`ノートの場所`,notes:`ノート`,search:`場所を探す`,none:`見つかりませんでした`,person:`佐藤 美咲`,page:`選んだ場所の内容がここに表示されます。`,mine:`自分用`,team:`チーム`,more:`そのほか`,inbox:`受信箱`,today:`今日の予定`,drafts:`下書き`,starred:`スター付き`,minutes:`議事録`,members:`メンバー`,archive:`アーカイブ`,settings:`設定`},zh:{basic:`基本用法`,basicNote:`金色底色会滑到带 current 的那一项。`,grouped:`分组`,counted:`带数量`,framed:`页眉与页脚`,searched:`带搜索`,narrowNote:`窗口窄于 breakpoint 时会变成用按钮打开的抽屉。选中一项后自动关闭，焦点回到按钮。`,whole:`完整的应用界面`,wholeNote:`窗口窄于 900 px 时，侧边栏变成抽屉。`,narrow:`窄屏`,navigation:`笔记位置`,notes:`笔记`,search:`查找位置`,none:`没有找到`,person:`林 晓雯`,page:`所选位置的内容会显示在这里。`,mine:`我的`,team:`团队`,more:`其他`,inbox:`收件箱`,today:`今日安排`,drafts:`草稿`,starred:`已加星标`,minutes:`会议纪要`,members:`成员`,archive:`归档`,settings:`设置`},en:{basic:`Basic`,basicNote:`The golden background slides to the item with current.`,grouped:`In groups`,counted:`With counts`,framed:`Header and footer`,searched:`With a search`,narrowNote:`Below breakpoint it becomes a drawer with a button to open it. Choosing an item closes it, and the focus returns to the button.`,whole:`The window of an app`,wholeNote:`In a window narrower than 900 px the sidebar turns into a drawer.`,narrow:`In a narrow window`,navigation:`Places for notes`,notes:`Notes`,search:`Find a place`,none:`Nothing found`,person:`Maya Collins`,page:`The place you choose shows up here.`,mine:`Mine`,team:`Team`,more:`More`,inbox:`Inbox`,today:`Today`,drafts:`Drafts`,starred:`Starred`,minutes:`Minutes`,members:`Members`,archive:`Archive`,settings:`Settings`}});function N(){let e=l(M),[n,r]=(0,k.useState)(`today`);return(0,A.jsx)(a,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(f,{children:(0,A.jsxs)(v,{children:[(0,A.jsx)(c,{icon:S,current:n===`inbox`,onClick:()=>r(`inbox`),children:e.inbox}),(0,A.jsx)(c,{icon:t,current:n===`today`,onClick:()=>r(`today`),children:e.today}),(0,A.jsx)(c,{icon:C,current:n===`drafts`,onClick:()=>r(`drafts`),children:e.drafts})]})})})})}function P(){let e=l(M);return(0,A.jsx)(a,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsxs)(f,{children:[(0,A.jsxs)(v,{heading:e.mine,children:[(0,A.jsx)(c,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(c,{icon:T,children:e.starred})]}),(0,A.jsxs)(v,{heading:e.team,children:[(0,A.jsx)(c,{icon:i,children:e.minutes}),(0,A.jsx)(c,{icon:E,children:e.members})]})]})})})}function F(){let e=l(M);return(0,A.jsx)(a,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(f,{children:(0,A.jsxs)(v,{children:[(0,A.jsx)(c,{icon:S,trailing:12,current:!0,children:e.inbox}),(0,A.jsx)(c,{icon:t,trailing:3,children:e.today}),(0,A.jsx)(c,{icon:T,trailing:128,children:e.starred})]})})})})}function I(){let e=l(M),t={display:`flex`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-2) var(--space-5)`};return(0,A.jsx)(a,{breakpoint:0,children:(0,A.jsxs)(m,{label:e.navigation,children:[(0,A.jsx)(x,{children:(0,A.jsxs)(`strong`,{style:t,children:[(0,A.jsx)(o,{icon:C,size:20}),e.notes]})}),(0,A.jsx)(f,{children:(0,A.jsxs)(v,{children:[(0,A.jsx)(c,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(c,{icon:T,children:e.starred})]})}),(0,A.jsx)(s,{children:(0,A.jsxs)(`div`,{style:t,children:[(0,A.jsx)(o,{icon:O,size:20}),e.person]})})]})})}function L(){let e=l(M),[t,n]=(0,k.useState)(``),i=[e.inbox,e.today,e.drafts,e.starred,e.minutes].filter(e=>e.toLowerCase().includes(t.trim().toLowerCase()));return(0,A.jsx)(a,{breakpoint:0,children:(0,A.jsxs)(m,{label:e.navigation,style:{height:260},children:[(0,A.jsx)(r,{label:e.search,value:t,onValueChange:n}),(0,A.jsx)(f,{children:(0,A.jsxs)(v,{children:[i.map(e=>(0,A.jsx)(c,{children:e},e)),i.length===0&&(0,A.jsx)(b,{children:e.none})]})})]})})}function R(){let e=l(M);return(0,A.jsxs)(a,{breakpoint:1e5,children:[(0,A.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`},children:[(0,A.jsx)(y,{}),(0,A.jsx)(`strong`,{children:e.notes})]}),(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(f,{children:(0,A.jsxs)(v,{children:[(0,A.jsx)(c,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(c,{icon:T,children:e.starred}),(0,A.jsx)(c,{icon:E,children:e.members})]})})})]})}function z(){let n=l(M),[r,o]=(0,k.useState)(n.today),s=e=>({current:e===r,onClick:()=>o(e),children:e});return(0,A.jsx)(a,{children:(0,A.jsxs)(`div`,{style:{display:`flex`,height:460,paddingTop:`var(--space-10)`,background:`var(--color-desk)`},children:[(0,A.jsx)(m,{label:n.navigation,children:(0,A.jsxs)(f,{children:[(0,A.jsxs)(v,{heading:n.mine,children:[(0,A.jsx)(c,{icon:S,trailing:12,...s(n.inbox)}),(0,A.jsx)(c,{icon:t,trailing:3,...s(n.today)}),(0,A.jsx)(c,{icon:C,...s(n.drafts)})]}),(0,A.jsxs)(v,{heading:n.team,children:[(0,A.jsx)(c,{icon:i,trailing:46,...s(n.minutes)}),(0,A.jsx)(c,{icon:E,trailing:9,...s(n.members)})]}),(0,A.jsxs)(v,{heading:n.more,children:[(0,A.jsx)(c,{icon:e,...s(n.archive)}),(0,A.jsx)(c,{icon:w,...s(n.settings)})]})]})}),(0,A.jsxs)(`main`,{style:{flex:1,padding:`0 var(--space-8)`},children:[(0,A.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`,height:40},children:[(0,A.jsx)(y,{}),(0,A.jsx)(`strong`,{children:r})]}),(0,A.jsx)(`p`,{children:n.page})]})]})})}function B(){let e=l(M);return(0,A.jsxs)(u,{children:[(0,A.jsx)(p,{id:`basic`,code:{ja:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ノートの場所">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              受信箱
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              今日の予定
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              下書き
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记位置">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              收件箱
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              今日安排
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              草稿
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Places for notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              Inbox
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              Today
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              Drafts
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,ground:`desk`,of:N}),(0,A.jsx)(p,{id:`groups`,code:{ja:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ノートの場所">
        <SidebarContent>
          <SidebarGroup heading="自分用">
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="チーム">
            <SidebarItem icon={FileText}>議事録</SidebarItem>
            <SidebarItem icon={UsersRound}>メンバー</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记位置">
        <SidebarContent>
          <SidebarGroup heading="我的">
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="团队">
            <SidebarItem icon={FileText}>会议纪要</SidebarItem>
            <SidebarItem icon={UsersRound}>成员</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Places for notes">
        <SidebarContent>
          <SidebarGroup heading="Mine">
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="Team">
            <SidebarItem icon={FileText}>Minutes</SidebarItem>
            <SidebarItem icon={UsersRound}>Members</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.grouped,ground:`desk`,of:P}),(0,A.jsx)(p,{id:`with-counts`,code:{ja:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ノートの場所">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              今日の予定
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              スター付き
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记位置">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              今日安排
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              已加星标
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Places for notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              Today
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              Starred
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.counted,ground:`desk`,of:F}),(0,A.jsx)(p,{id:`header-and-footer`,code:{ja:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ノートの場所">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            ノート
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            佐藤 美咲
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记位置">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            笔记
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />林 晓雯
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Places for notes">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            Notes
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            Maya Collins
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.framed,ground:`desk`,of:I}),(0,A.jsx)(p,{id:`with-search`,code:{ja:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarNone,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["受信箱", "今日の予定", "下書き", "スター付き", "議事録"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="ノートの場所" style={{ height: 260 }}>
        <SidebarSearch
          label="場所を探す"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && (
              <SidebarNone>見つかりませんでした</SidebarNone>
            )}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarNone,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["收件箱", "今日安排", "草稿", "已加星标", "会议纪要"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="笔记位置" style={{ height: 260 }}>
        <SidebarSearch label="查找位置" value={word} onValueChange={setWord} />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarNone>没有找到</SidebarNone>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarNone,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["Inbox", "Today", "Drafts", "Starred", "Minutes"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="Places for notes" style={{ height: 260 }}>
        <SidebarSearch
          label="Find a place"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarNone>Nothing found</SidebarNone>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.searched,ground:`desk`,of:L}),(0,A.jsx)(p,{id:`narrow`,code:{ja:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>ノート</strong>
      </header>
      <Sidebar label="ノートの場所">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              受信箱
            </SidebarItem>
            <SidebarItem icon={Star}>スター付き</SidebarItem>
            <SidebarItem icon={UsersRound}>メンバー</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,zh:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>笔记</strong>
      </header>
      <Sidebar label="笔记位置">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              收件箱
            </SidebarItem>
            <SidebarItem icon={Star}>已加星标</SidebarItem>
            <SidebarItem icon={UsersRound}>成员</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,en:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>Notes</strong>
      </header>
      <Sidebar label="Places for notes">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              Inbox
            </SidebarItem>
            <SidebarItem icon={Star}>Starred</SidebarItem>
            <SidebarItem icon={UsersRound}>Members</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.narrow,note:e.narrowNote,of:R}),(0,A.jsx)(p,{id:`app-window`,code:{ja:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("今日の予定");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider>
      <div
        style={{
          display: "flex",
          height: 460,
          paddingTop: "var(--space-10)",
          background: "var(--color-desk)",
        }}
      >
        <Sidebar label="ノートの場所">
          <SidebarContent>
            <SidebarGroup heading="自分用">
              <SidebarItem icon={Inbox} trailing={12} {...item("受信箱")} />
              <SidebarItem
                icon={Calendar}
                trailing={3}
                {...item("今日の予定")}
              />
              <SidebarItem icon={NotebookPen} {...item("下書き")} />
            </SidebarGroup>
            <SidebarGroup heading="チーム">
              <SidebarItem icon={FileText} trailing={46} {...item("議事録")} />
              <SidebarItem
                icon={UsersRound}
                trailing={9}
                {...item("メンバー")}
              />
            </SidebarGroup>
            <SidebarGroup heading="そのほか">
              <SidebarItem icon={Archive} {...item("アーカイブ")} />
              <SidebarItem icon={Settings} {...item("設定")} />
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <main style={{ flex: 1, padding: "0 var(--space-8)" }}>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              height: 40,
            }}
          >
            <SidebarTrigger />
            <strong>{place}</strong>
          </header>
          <p>選んだ場所の内容がここに表示されます。</p>
        </main>
      </div>
    </SidebarProvider>
  );
}`,zh:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("今日安排");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider>
      <div
        style={{
          display: "flex",
          height: 460,
          paddingTop: "var(--space-10)",
          background: "var(--color-desk)",
        }}
      >
        <Sidebar label="笔记位置">
          <SidebarContent>
            <SidebarGroup heading="我的">
              <SidebarItem icon={Inbox} trailing={12} {...item("收件箱")} />
              <SidebarItem icon={Calendar} trailing={3} {...item("今日安排")} />
              <SidebarItem icon={NotebookPen} {...item("草稿")} />
            </SidebarGroup>
            <SidebarGroup heading="团队">
              <SidebarItem
                icon={FileText}
                trailing={46}
                {...item("会议纪要")}
              />
              <SidebarItem icon={UsersRound} trailing={9} {...item("成员")} />
            </SidebarGroup>
            <SidebarGroup heading="其他">
              <SidebarItem icon={Archive} {...item("归档")} />
              <SidebarItem icon={Settings} {...item("设置")} />
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <main style={{ flex: 1, padding: "0 var(--space-8)" }}>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              height: 40,
            }}
          >
            <SidebarTrigger />
            <strong>{place}</strong>
          </header>
          <p>所选位置的内容会显示在这里。</p>
        </main>
      </div>
    </SidebarProvider>
  );
}`,en:`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("Today");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider>
      <div
        style={{
          display: "flex",
          height: 460,
          paddingTop: "var(--space-10)",
          background: "var(--color-desk)",
        }}
      >
        <Sidebar label="Places for notes">
          <SidebarContent>
            <SidebarGroup heading="Mine">
              <SidebarItem icon={Inbox} trailing={12} {...item("Inbox")} />
              <SidebarItem icon={Calendar} trailing={3} {...item("Today")} />
              <SidebarItem icon={NotebookPen} {...item("Drafts")} />
            </SidebarGroup>
            <SidebarGroup heading="Team">
              <SidebarItem icon={FileText} trailing={46} {...item("Minutes")} />
              <SidebarItem
                icon={UsersRound}
                trailing={9}
                {...item("Members")}
              />
            </SidebarGroup>
            <SidebarGroup heading="More">
              <SidebarItem icon={Archive} {...item("Archive")} />
              <SidebarItem icon={Settings} {...item("Settings")} />
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <main style={{ flex: 1, padding: "0 var(--space-8)" }}>
          <header
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              height: 40,
            }}
          >
            <SidebarTrigger />
            <strong>{place}</strong>
          </header>
          <p>The place you choose shows up here.</p>
        </main>
      </div>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.whole,note:e.wholeNote,flush:!0,of:z})]})}export{B as default,j as meta};