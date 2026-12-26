import{t as e}from"./archive-vQW2GMhJ.js";import{t}from"./calendar-ZZSsTrTE.js";import{Dc as n,Is as r,_i as i,di as a,dl as o,el as s,fi as c,g as l,gi as u,h as d,hi as f,ii as p,li as m,mi as h,ml as g,oi as _,pi as v,pl as y,ui as b,vi as x}from"./index-Bm6jfikJ.js";import{t as S}from"./inbox-CKIHwq-6.js";import{t as C}from"./notebook-pen-CKjwwkq3.js";import{t as w}from"./settings-BcyUyan6.js";import{t as T}from"./star-Dqv17DAw.js";import{t as E}from"./users-round-DGPMBsgX.js";var D={name:`circle-user-round`,size:24,node:[[`path`,{d:`M17.925 20.056a6 6 0 0 0-11.851.001`,key:`z69sun`}],[`circle`,{cx:`12`,cy:`11`,r:`4`,key:`1gt34v`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]],aliases:[`user-circle-2`]};D.node;var O=o(D),k=g(y(),1),A=n(),j={title:{ja:`サイドバー`,zh:`侧边栏`,en:`Sidebar`},group:`layout`,order:8},M=p({ja:{basic:`基本`,basicNote:`current を付けた項目に、金色の背景が滑り込みます。`,grouped:`グループに分ける`,counted:`件数付き`,framed:`上と下に置くもの`,searched:`検索付き`,narrowNote:`画面が breakpoint より狭いと、ボタンで開くドロワーになります。項目を選ぶと閉じ、フォーカスはボタンに戻ります。`,hiding:`隠す・広げる`,hidingNote:`collapsible を付けると、ボタンで隠せます。隠れている間は、左端にポインターを寄せるとページの上に出てきます。resizable を付けると、右の境目をドラッグして幅を変えられます。`,whole:`アプリの画面`,wholeNote:`900 px より狭い画面では、サイドバーがドロワーに変わります。storageKey を付けると、幅と隠したかどうかを覚えます。`,narrow:`幅の狭い画面`,navigation:`ノートの場所`,notes:`ノート`,search:`場所を探す`,none:`見つかりませんでした`,person:`佐藤 美咲`,page:`選んだ場所の内容がここに表示されます。`,mine:`自分用`,team:`チーム`,more:`そのほか`,inbox:`受信箱`,today:`今日の予定`,drafts:`下書き`,starred:`スター付き`,minutes:`議事録`,members:`メンバー`,archive:`アーカイブ`,settings:`設定`},zh:{basic:`基本用法`,basicNote:`金色底色会滑到带 current 的那一项。`,grouped:`分组`,counted:`带数量`,framed:`页眉与页脚`,searched:`带搜索`,narrowNote:`窗口窄于 breakpoint 时会变成用按钮打开的抽屉。选中一项后自动关闭，焦点回到按钮。`,hiding:`隐藏与调整宽度`,hidingNote:`加上 collapsible 可以用按钮隐藏，隐藏后把指针移到左边缘，侧边栏会浮现在页面上方。加上 resizable 可以拖动右侧的分界线调整宽度。`,whole:`完整的应用界面`,wholeNote:`窗口窄于 900 px 时，侧边栏变成抽屉。加上 storageKey 会记住宽度和隐藏状态。`,narrow:`窄屏`,navigation:`笔记位置`,notes:`笔记`,search:`查找位置`,none:`没有找到`,person:`林 晓雯`,page:`所选位置的内容会显示在这里。`,mine:`我的`,team:`团队`,more:`其他`,inbox:`收件箱`,today:`今日安排`,drafts:`草稿`,starred:`已加星标`,minutes:`会议纪要`,members:`成员`,archive:`归档`,settings:`设置`},en:{basic:`Basic`,basicNote:`The golden background slides to the item with current.`,grouped:`In groups`,counted:`With counts`,framed:`Header and footer`,searched:`With a search`,narrowNote:`Below breakpoint it becomes a drawer with a button to open it. Choosing an item closes it, and the focus returns to the button.`,hiding:`Hiding and widening`,hidingNote:`With collapsible the button hides it; while it is hidden, move the pointer to the left edge and it comes in over the page. With resizable its right edge can be dragged to change the width.`,whole:`The window of an app`,wholeNote:`In a window narrower than 900 px the sidebar turns into a drawer. With storageKey it remembers its width and whether it is hidden.`,narrow:`In a narrow window`,navigation:`Places for notes`,notes:`Notes`,search:`Find a place`,none:`Nothing found`,person:`Maya Collins`,page:`The place you choose shows up here.`,mine:`Mine`,team:`Team`,more:`More`,inbox:`Inbox`,today:`Today`,drafts:`Drafts`,starred:`Starred`,minutes:`Minutes`,members:`Members`,archive:`Archive`,settings:`Settings`}});function N(){let e=_(M),[n,r]=(0,k.useState)(`today`);return(0,A.jsx)(u,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[(0,A.jsx)(h,{icon:S,current:n===`inbox`,onClick:()=>r(`inbox`),children:e.inbox}),(0,A.jsx)(h,{icon:t,current:n===`today`,onClick:()=>r(`today`),children:e.today}),(0,A.jsx)(h,{icon:C,current:n===`drafts`,onClick:()=>r(`drafts`),children:e.drafts})]})})})})}function P(){let e=_(M);return(0,A.jsx)(u,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsxs)(b,{children:[(0,A.jsxs)(c,{heading:e.mine,children:[(0,A.jsx)(h,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(h,{icon:T,children:e.starred})]}),(0,A.jsxs)(c,{heading:e.team,children:[(0,A.jsx)(h,{icon:s,children:e.minutes}),(0,A.jsx)(h,{icon:E,children:e.members})]})]})})})}function F(){let e=_(M);return(0,A.jsx)(u,{breakpoint:0,children:(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[(0,A.jsx)(h,{icon:S,trailing:12,current:!0,children:e.inbox}),(0,A.jsx)(h,{icon:t,trailing:3,children:e.today}),(0,A.jsx)(h,{icon:T,trailing:128,children:e.starred})]})})})})}function I(){let e=_(M),t={display:`flex`,alignItems:`center`,gap:`var(--space-4)`,padding:`var(--space-2) var(--space-5)`};return(0,A.jsx)(u,{breakpoint:0,children:(0,A.jsxs)(m,{label:e.navigation,children:[(0,A.jsx)(v,{children:(0,A.jsxs)(`strong`,{style:t,children:[(0,A.jsx)(r,{icon:C,size:20}),e.notes]})}),(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[(0,A.jsx)(h,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(h,{icon:T,children:e.starred})]})}),(0,A.jsx)(a,{children:(0,A.jsxs)(`div`,{style:t,children:[(0,A.jsx)(r,{icon:O,size:20}),e.person]})})]})})}function L(){let e=_(M),[t,n]=(0,k.useState)(``),r=[e.inbox,e.today,e.drafts,e.starred,e.minutes].filter(e=>e.toLowerCase().includes(t.trim().toLowerCase()));return(0,A.jsx)(u,{breakpoint:0,children:(0,A.jsxs)(m,{label:e.navigation,style:{height:260},children:[(0,A.jsx)(i,{label:e.search,value:t,onValueChange:n}),(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[r.map(e=>(0,A.jsx)(h,{children:e},e)),r.length===0&&(0,A.jsx)(f,{children:e.none})]})})]})})}function R(){let e=_(M);return(0,A.jsxs)(u,{breakpoint:1e5,children:[(0,A.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`},children:[(0,A.jsx)(x,{}),(0,A.jsx)(`strong`,{children:e.notes})]}),(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[(0,A.jsx)(h,{icon:S,current:!0,children:e.inbox}),(0,A.jsx)(h,{icon:T,children:e.starred}),(0,A.jsx)(h,{icon:E,children:e.members})]})})})]})}function z(){let e=_(M),[n,r]=(0,k.useState)(`today`);return(0,A.jsx)(u,{collapsible:!0,resizable:!0,breakpoint:0,defaultWidth:220,minWidth:160,maxWidth:320,children:(0,A.jsxs)(`div`,{style:{background:`var(--color-desk)`},children:[(0,A.jsx)(`header`,{style:{padding:`var(--space-5) var(--space-6)`},children:(0,A.jsx)(x,{})}),(0,A.jsxs)(`div`,{style:{display:`flex`,height:280},children:[(0,A.jsx)(m,{label:e.navigation,children:(0,A.jsx)(b,{children:(0,A.jsxs)(c,{children:[(0,A.jsx)(h,{icon:S,trailing:12,current:n===`inbox`,onClick:()=>r(`inbox`),children:e.inbox}),(0,A.jsx)(h,{icon:t,trailing:3,current:n===`today`,onClick:()=>r(`today`),children:e.today}),(0,A.jsx)(h,{icon:T,current:n===`starred`,onClick:()=>r(`starred`),children:e.starred})]})})}),(0,A.jsx)(`main`,{style:{flex:1,padding:`0 var(--space-10)`},children:e.page})]})]})})}function B(){let n=_(M),[r,i]=(0,k.useState)(n.today),a=e=>({current:e===r,onClick:()=>i(e),children:e});return(0,A.jsx)(u,{collapsible:!0,resizable:!0,children:(0,A.jsxs)(`div`,{style:{background:`var(--color-desk)`},children:[(0,A.jsxs)(`header`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-3)`,padding:`var(--space-5) var(--space-6)`},children:[(0,A.jsx)(x,{}),(0,A.jsx)(`strong`,{children:r})]}),(0,A.jsxs)(`div`,{style:{display:`flex`,height:400},children:[(0,A.jsx)(m,{label:n.navigation,children:(0,A.jsxs)(b,{children:[(0,A.jsxs)(c,{heading:n.mine,children:[(0,A.jsx)(h,{icon:S,trailing:12,...a(n.inbox)}),(0,A.jsx)(h,{icon:t,trailing:3,...a(n.today)}),(0,A.jsx)(h,{icon:C,...a(n.drafts)})]}),(0,A.jsxs)(c,{heading:n.team,children:[(0,A.jsx)(h,{icon:s,trailing:46,...a(n.minutes)}),(0,A.jsx)(h,{icon:E,trailing:9,...a(n.members)})]}),(0,A.jsxs)(c,{heading:n.more,children:[(0,A.jsx)(h,{icon:e,...a(n.archive)}),(0,A.jsx)(h,{icon:w,...a(n.settings)})]})]})}),(0,A.jsx)(`main`,{style:{flex:1,padding:`0 var(--space-10)`},children:n.page})]})]})})}function V(){let e=_(M);return(0,A.jsxs)(l,{children:[(0,A.jsx)(d,{id:`basic`,code:{ja:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,ground:`desk`,of:N}),(0,A.jsx)(d,{id:`groups`,code:{ja:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.grouped,ground:`desk`,of:P}),(0,A.jsx)(d,{id:`with-counts`,code:{ja:`import { Calendar, Inbox, Star } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.counted,ground:`desk`,of:F}),(0,A.jsx)(d,{id:`header-and-footer`,code:{ja:`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.framed,ground:`desk`,of:I}),(0,A.jsx)(d,{id:`with-search`,code:{ja:`import { useState } from "react";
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
}`},needs:{parts:[],packages:[]},title:e.searched,ground:`desk`,of:L}),(0,A.jsx)(d,{id:`hide-and-widen`,code:{ja:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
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
          <Sidebar label="ノートの場所">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  受信箱
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  今日の予定
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  スター付き
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            選んだ場所の内容がここに表示されます。
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,zh:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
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
          <Sidebar label="笔记位置">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  收件箱
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  今日安排
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  已加星标
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            所选位置的内容会显示在这里。
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,en:`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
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
          <Sidebar label="Places for notes">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  Inbox
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  Today
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  Starred
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            The place you choose shows up here.
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.hiding,note:e.hidingNote,flush:!0,of:z}),(0,A.jsx)(d,{id:`narrow`,code:{ja:`import { Inbox, Star, UsersRound } from "lucide-react";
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
}`},needs:{parts:[],packages:[]},title:e.narrow,note:e.narrowNote,of:R}),(0,A.jsx)(d,{id:`app-window`,code:{ja:`import {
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
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("議事録")}
                />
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
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            選んだ場所の内容がここに表示されます。
          </main>
        </div>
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
          <Sidebar label="笔记位置">
            <SidebarContent>
              <SidebarGroup heading="我的">
                <SidebarItem icon={Inbox} trailing={12} {...item("收件箱")} />
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  {...item("今日安排")}
                />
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
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            所选位置的内容会显示在这里。
          </main>
        </div>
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
          <Sidebar label="Places for notes">
            <SidebarContent>
              <SidebarGroup heading="Mine">
                <SidebarItem icon={Inbox} trailing={12} {...item("Inbox")} />
                <SidebarItem icon={Calendar} trailing={3} {...item("Today")} />
                <SidebarItem icon={NotebookPen} {...item("Drafts")} />
              </SidebarGroup>
              <SidebarGroup heading="Team">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("Minutes")}
                />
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
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            The place you choose shows up here.
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`},needs:{parts:[],packages:[]},title:e.whole,note:e.wholeNote,flush:!0,of:B})]})}export{V as default,j as meta};