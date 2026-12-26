import{Ei as e,Es as t,Fc as n,Jr as r,Lc as i,Qr as a,Rc as o,Ts as s,Zr as c,_ as l,ei as u,f as d,h as f,nc as p,ni as m,ps as h,qr as g,rc as _,s as v,y}from"./index-B8a_ndTq.js";import{t as b}from"./plus-Y8lVwN9B.js";import{t as x}from"./settings-S-cux47d.js";import{i as S,n as C,r as w,t as T}from"./page-vLoNBgwV.js";import{i as E,n as D,r as O,t as k}from"./page-header-rvb6qNXF.js";import{n as A,t as j}from"./stat-tile-I_Og7YH3.js";var M={name:`folder-open`,size:24,node:[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,key:`usdka0`}]]};M.node;var N=n(M),P=o(i(),1),F=_(),I={title:{ja:`ページ`,zh:`页面`,en:`Page`},group:`layout`,order:10},L=u({ja:{whole:`画面全体`,wholeNote:`ページは窓いっぱいに広がり、枠ごとにスクロールします。見出しの並びは、どの画面でも同じ位置です。`,entry:`カード一枚の画面`,entryNote:`ログイン、見つからないページ、エラーに使います。`,title:`春の公開準備`,untitled:`名称未設定`,active:`進行中`,switch:`画面の切り替え`,tasks:`タスク`,settings:`設定`,add:`タスクを追加`,sort:`並べ替え`,progress:`進み具合`,done:`完了`,left:`残り`,items:`件`,memo:`メモ`,memoText:`公開日は3月10日を予定しています。`,missing:`ページが見つかりません`,missingText:`削除されたか、アドレスが変わった可能性があります。`,home:`ホームへ戻る`,t1:`見積もりの確認`,t2:`契約書のひな形を送る`,t3:`説明会の会場を予約`,t4:`移行対象の一覧を作る`,t5:`問い合わせ窓口を決める`,t6:`公開日を社内に共有`,t7:`録画の公開範囲を決める`,t8:`アンケートを準備`},zh:{whole:`整屏`,wholeNote:`页面填满窗口，每个窗格各自滚动。标题栏里的东西在每个页面都在同一位置。`,entry:`单卡页面`,entryNote:`用于登录、找不到页面和出错时。`,title:`春季发布准备`,untitled:`未命名`,active:`进行中`,switch:`切换页面`,tasks:`任务`,settings:`设置`,add:`添加任务`,sort:`排序`,progress:`进度`,done:`已完成`,left:`剩余`,items:`项`,memo:`备忘`,memoText:`计划于 3 月 10 日发布。`,missing:`找不到页面`,missingText:`页面可能已被删除，或者地址有变。`,home:`返回首页`,t1:`确认报价`,t2:`发送合同模板`,t3:`预订说明会场地`,t4:`整理迁移对象清单`,t5:`确定咨询窗口`,t6:`在公司内公布发布日期`,t7:`确定录像的公开范围`,t8:`准备问卷`},en:{whole:`A whole screen`,wholeNote:`The page fills the window and each pane scrolls on its own. What is in the header stays in the same place on every screen.`,entry:`A single card`,entryNote:`For signing in, a missing page or an error.`,title:`Spring launch`,untitled:`Untitled`,active:`Active`,switch:`Switch the page`,tasks:`Tasks`,settings:`Settings`,add:`Add a task`,sort:`Sort`,progress:`Progress`,done:`Done`,left:`Left`,items:`tasks`,memo:`Notes`,memoText:`The launch is planned for 10 March.`,missing:`Page not found`,missingText:`It may have been deleted, or its address has changed.`,home:`Back to the start`,t1:`Review the quote`,t2:`Send the contract template`,t3:`Book a place for the briefing`,t4:`List what has to move`,t5:`Decide who takes questions`,t6:`Announce the launch date`,t7:`Decide who can see the recording`,t8:`Prepare the survey`}});function R(){let n=m(L),i=[n.t1,n.t2,n.t3,n.t4,n.t5,n.t6,n.t7,n.t8],[o,u]=(0,P.useState)(n.title);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(v,{title:n.whole,note:n.wholeNote,code:{ja:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

const tasks = ["見積もりの確認", "契約書のひな形を送る", "説明会の会場を予約", "移行対象の一覧を作る", "問い合わせ窓口を決める", "公開日を社内に共有", "録画の公開範囲を決める", "アンケートを準備"] as const;
const [title, setTitle] = useState("春の公開準備");

<div>
  <Page>
    <PageHeader>
      <PageTitle
        icon={FolderOpen}
        title={title}
        placeholder="名称未設定"
        status={<Badge tone="success">進行中</Badge>}
        onRename={setTitle}
      />
      <PageHeaderNav aria-label="画面の切り替え">
        <Button tone="quiet" size="small">
          タスク
        </Button>
      </PageHeaderNav>
      <PageHeaderActions>
        <IconButton label="設定" tone="ghost" tooltipAlign="end">
          <Icon icon={Settings} size={20} />
        </IconButton>
        <Button tone="primary" leading={<Icon icon={Plus} />}>
          タスクを追加
        </Button>
      </PageHeaderActions>
    </PageHeader>
    <PageBody columns="minmax(0, 1fr) 300px">
      <Card>
        <CardHeader>
          <CardTitle>タスク</CardTitle>
          <CardActions>
            <Button tone="ghost" size="small">
              並べ替え
            </Button>
          </CardActions>
        </CardHeader>
        <ScrollArea>
          <List>
            {tasks.map((task) => (
              <ListItem key={task}>
                <ListRow>
                  <ListText title={task} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </Card>
      <PageColumn>
        <Card>
          <CardHeader>
            <CardTitle>進み具合</CardTitle>
          </CardHeader>
          <StatGroup>
            <StatTile label="完了" value="12" unit="件" main />
            <StatTile label="残り" value="8" unit="件" />
          </StatGroup>
        </Card>
        <Card data-fill="">
          <CardHeader>
            <CardTitle>メモ</CardTitle>
          </CardHeader>
          公開日は3月10日を予定しています。
        </Card>
      </PageColumn>
    </PageBody>
  </Page>
</div>`,zh:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

const tasks = ["确认报价", "发送合同模板", "预订说明会场地", "整理迁移对象清单", "确定咨询窗口", "在公司内公布发布日期", "确定录像的公开范围", "准备问卷"] as const;
const [title, setTitle] = useState("春季发布准备");

<div>
  <Page>
    <PageHeader>
      <PageTitle
        icon={FolderOpen}
        title={title}
        placeholder="未命名"
        status={<Badge tone="success">进行中</Badge>}
        onRename={setTitle}
      />
      <PageHeaderNav aria-label="切换页面">
        <Button tone="quiet" size="small">
          任务
        </Button>
      </PageHeaderNav>
      <PageHeaderActions>
        <IconButton label="设置" tone="ghost" tooltipAlign="end">
          <Icon icon={Settings} size={20} />
        </IconButton>
        <Button tone="primary" leading={<Icon icon={Plus} />}>
          添加任务
        </Button>
      </PageHeaderActions>
    </PageHeader>
    <PageBody columns="minmax(0, 1fr) 300px">
      <Card>
        <CardHeader>
          <CardTitle>任务</CardTitle>
          <CardActions>
            <Button tone="ghost" size="small">
              排序
            </Button>
          </CardActions>
        </CardHeader>
        <ScrollArea>
          <List>
            {tasks.map((task) => (
              <ListItem key={task}>
                <ListRow>
                  <ListText title={task} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </Card>
      <PageColumn>
        <Card>
          <CardHeader>
            <CardTitle>进度</CardTitle>
          </CardHeader>
          <StatGroup>
            <StatTile label="已完成" value="12" unit="项" main />
            <StatTile label="剩余" value="8" unit="项" />
          </StatGroup>
        </Card>
        <Card data-fill="">
          <CardHeader>
            <CardTitle>备忘</CardTitle>
          </CardHeader>
          计划于 3 月 10 日发布。
        </Card>
      </PageColumn>
    </PageBody>
  </Page>
</div>`,en:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

const tasks = ["Review the quote", "Send the contract template", "Book a place for the briefing", "List what has to move", "Decide who takes questions", "Announce the launch date", "Decide who can see the recording", "Prepare the survey"] as const;
const [title, setTitle] = useState("Spring launch");

<div>
  <Page>
    <PageHeader>
      <PageTitle
        icon={FolderOpen}
        title={title}
        placeholder="Untitled"
        status={<Badge tone="success">Active</Badge>}
        onRename={setTitle}
      />
      <PageHeaderNav aria-label="Switch the page">
        <Button tone="quiet" size="small">
          Tasks
        </Button>
      </PageHeaderNav>
      <PageHeaderActions>
        <IconButton label="Settings" tone="ghost" tooltipAlign="end">
          <Icon icon={Settings} size={20} />
        </IconButton>
        <Button tone="primary" leading={<Icon icon={Plus} />}>
          Add a task
        </Button>
      </PageHeaderActions>
    </PageHeader>
    <PageBody columns="minmax(0, 1fr) 300px">
      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardActions>
            <Button tone="ghost" size="small">
              Sort
            </Button>
          </CardActions>
        </CardHeader>
        <ScrollArea>
          <List>
            {tasks.map((task) => (
              <ListItem key={task}>
                <ListRow>
                  <ListText title={task} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </Card>
      <PageColumn>
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <StatGroup>
            <StatTile label="Done" value="12" unit="tasks" main />
            <StatTile label="Left" value="8" unit="tasks" />
          </StatGroup>
        </Card>
        <Card data-fill="">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          The launch is planned for 10 March.
        </Card>
      </PageColumn>
    </PageBody>
  </Page>
</div>`},children:(0,F.jsx)(`div`,{className:`pv-page-window`,children:(0,F.jsxs)(C,{children:[(0,F.jsxs)(k,{children:[(0,F.jsx)(E,{icon:N,title:o,placeholder:n.untitled,status:(0,F.jsx)(p,{tone:`success`,children:n.active}),onRename:u}),(0,F.jsx)(O,{"aria-label":n.switch,children:(0,F.jsx)(s,{tone:`quiet`,size:`small`,children:n.tasks})}),(0,F.jsxs)(D,{children:[(0,F.jsx)(t,{label:n.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,F.jsx)(h,{icon:x,size:20})}),(0,F.jsx)(s,{tone:`primary`,leading:(0,F.jsx)(h,{icon:b}),children:n.add})]})]}),(0,F.jsxs)(w,{columns:`minmax(0, 1fr) 300px`,children:[(0,F.jsxs)(g,{children:[(0,F.jsxs)(c,{children:[(0,F.jsx)(a,{children:n.tasks}),(0,F.jsx)(r,{children:(0,F.jsx)(s,{tone:`ghost`,size:`small`,children:n.sort})})]}),(0,F.jsx)(e,{children:(0,F.jsx)(d,{children:i.map(e=>(0,F.jsx)(f,{children:(0,F.jsx)(l,{children:(0,F.jsx)(y,{title:e})})},e))})})]}),(0,F.jsxs)(S,{children:[(0,F.jsxs)(g,{children:[(0,F.jsx)(c,{children:(0,F.jsx)(a,{children:n.progress})}),(0,F.jsxs)(j,{children:[(0,F.jsx)(A,{label:n.done,value:`12`,unit:n.items,main:!0}),(0,F.jsx)(A,{label:n.left,value:`8`,unit:n.items})]})]}),(0,F.jsxs)(g,{"data-fill":``,children:[(0,F.jsx)(c,{children:(0,F.jsx)(a,{children:n.memo})}),n.memoText]})]})]})]})})}),(0,F.jsx)(v,{title:n.entry,props:[`EntryPage`],note:n.entryNote,code:{ja:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

<div>
  <EntryPage>
    <Card size="large">
      <CardHeader>
        <CardTitle>ページが見つかりません</CardTitle>
      </CardHeader>
      削除されたか、アドレスが変わった可能性があります。
      <Button tone="primary" style={{ alignSelf: "flex-start" }}>
        ホームへ戻る
      </Button>
    </Card>
  </EntryPage>
</div>`,zh:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

<div>
  <EntryPage>
    <Card size="large">
      <CardHeader>
        <CardTitle>找不到页面</CardTitle>
      </CardHeader>
      页面可能已被删除，或者地址有变。
      <Button tone="primary" style={{ alignSelf: "flex-start" }}>
        返回首页
      </Button>
    </Card>
  </EntryPage>
</div>`,en:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

<div>
  <EntryPage>
    <Card size="large">
      <CardHeader>
        <CardTitle>Page not found</CardTitle>
      </CardHeader>
      It may have been deleted, or its address has changed.
      <Button tone="primary" style={{ alignSelf: "flex-start" }}>
        Back to the start
      </Button>
    </Card>
  </EntryPage>
</div>`},children:(0,F.jsx)(`div`,{className:`pv-page-window pv-page-window--low`,children:(0,F.jsx)(T,{children:(0,F.jsxs)(g,{size:`large`,children:[(0,F.jsx)(c,{children:(0,F.jsx)(a,{children:n.missing})}),n.missingText,(0,F.jsx)(s,{tone:`primary`,style:{alignSelf:`flex-start`},children:n.home})]})})})})]})}export{R as default,I as meta};