import{Fs as e,Pi as t,Ps as n,Qc as r,Yc as i,Zc as a,ai as o,ci as s,d as c,dc as l,dr as u,fc as d,fr as f,i as p,l as m,ni as h,oi as g,s as _,ti as v,ui as y,xs as b}from"./index-Bz7w2ZOD.js";import{t as x}from"./plus-J-CjjSpD.js";import{t as S}from"./settings-D4Dt75zu.js";import{i as C,n as w,r as T,t as E}from"./page-DCVbE5cP.js";import{i as D,n as O,r as k,t as A}from"./page-header-C7UL43ZQ.js";import{n as j,t as M}from"./stat-tile-DXdr4xJo.js";var N={name:`folder-open`,size:24,node:[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,key:`usdka0`}]]};N.node;var P=i(N),F=r(a(),1),I=d(),L={title:{ja:`ページ`,zh:`页面`,en:`Page`},group:`layout`,order:10},R=s({ja:{basic:`基本`,panes:`二つの枠`,whole:`画面全体`,wholeNote:`ページは窓いっぱいに広がり、枠ごとにスクロールします。見出しの並びは、どの画面でも同じ位置です。`,entry:`カード一枚の画面`,entryNote:`ログイン、見つからないページ、エラーに使います。`,title:`春の公開準備`,untitled:`名称未設定`,active:`進行中`,switch:`画面の切り替え`,tasks:`タスク`,settings:`設定`,add:`タスクを追加`,sort:`並べ替え`,progress:`進み具合`,done:`完了`,left:`残り`,items:`件`,memo:`メモ`,memoText:`公開日は3月10日を予定しています。`,missing:`ページが見つかりません`,missingText:`削除されたか、アドレスが変わった可能性があります。`,home:`ホームへ戻る`,t1:`見積もりの確認`,t2:`契約書のひな形を送る`,t3:`説明会の会場を予約`,t4:`移行対象の一覧を作る`,t5:`問い合わせ窓口を決める`,t6:`公開日を社内に共有`,t7:`録画の公開範囲を決める`,t8:`アンケートを準備`},zh:{basic:`基本用法`,panes:`两个窗格`,whole:`整屏`,wholeNote:`页面填满窗口，每个窗格各自滚动。标题栏里的东西在每个页面都在同一位置。`,entry:`单卡页面`,entryNote:`用于登录、找不到页面和出错时。`,title:`春季发布准备`,untitled:`未命名`,active:`进行中`,switch:`切换页面`,tasks:`任务`,settings:`设置`,add:`添加任务`,sort:`排序`,progress:`进度`,done:`已完成`,left:`剩余`,items:`项`,memo:`备忘`,memoText:`计划于 3 月 10 日发布。`,missing:`找不到页面`,missingText:`页面可能已被删除，或者地址有变。`,home:`返回首页`,t1:`确认报价`,t2:`发送合同模板`,t3:`预订说明会场地`,t4:`整理迁移对象清单`,t5:`确定咨询窗口`,t6:`在公司内公布发布日期`,t7:`确定录像的公开范围`,t8:`准备问卷`},en:{basic:`Basic`,panes:`Two panes`,whole:`A whole screen`,wholeNote:`The page fills the window and each pane scrolls on its own. What is in the header stays in the same place on every screen.`,entry:`A single card`,entryNote:`For signing in, a missing page or an error.`,title:`Spring launch`,untitled:`Untitled`,active:`Active`,switch:`Switch the page`,tasks:`Tasks`,settings:`Settings`,add:`Add a task`,sort:`Sort`,progress:`Progress`,done:`Done`,left:`Left`,items:`tasks`,memo:`Notes`,memoText:`The launch is planned for 10 March.`,missing:`Page not found`,missingText:`It may have been deleted, or its address has changed.`,home:`Back to the start`,t1:`Review the quote`,t2:`Send the contract template`,t3:`Book a place for the briefing`,t4:`List what has to move`,t5:`Decide who takes questions`,t6:`Announce the launch date`,t7:`Decide who can see the recording`,t8:`Prepare the survey`}});function z(){let e=y(R);return(0,I.jsx)(`div`,{style:{width:`100%`,height:320},children:(0,I.jsxs)(w,{children:[(0,I.jsx)(A,{children:(0,I.jsx)(D,{icon:P,title:e.title})}),(0,I.jsx)(T,{children:(0,I.jsxs)(v,{children:[(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:e.memo})}),e.memoText]})})]})})}function B(){let e=y(R);return(0,I.jsx)(`div`,{style:{width:`100%`,height:320},children:(0,I.jsx)(w,{children:(0,I.jsxs)(T,{columns:`minmax(0, 1fr) minmax(0, 1fr)`,children:[(0,I.jsx)(v,{children:(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:e.tasks})})}),(0,I.jsxs)(v,{children:[(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:e.memo})}),e.memoText]})]})})})}function V({title:e}){return(0,I.jsx)(_,{children:(0,I.jsx)(m,{children:(0,I.jsx)(c,{title:e})})})}function H(){let r=y(R),[i,a]=(0,F.useState)(r.title);return(0,I.jsx)(`div`,{style:{width:`100%`,height:560},children:(0,I.jsxs)(w,{children:[(0,I.jsxs)(A,{children:[(0,I.jsx)(D,{icon:P,title:i,placeholder:r.untitled,status:(0,I.jsx)(l,{tone:`success`,children:r.active}),onRename:a}),(0,I.jsx)(k,{"aria-label":r.switch,children:(0,I.jsx)(n,{tone:`quiet`,size:`small`,children:r.tasks})}),(0,I.jsxs)(O,{children:[(0,I.jsx)(e,{label:r.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,I.jsx)(b,{icon:S,size:20})}),(0,I.jsx)(n,{tone:`primary`,leading:(0,I.jsx)(b,{icon:x}),children:r.add})]})]}),(0,I.jsxs)(T,{columns:`minmax(0, 1fr) 300px`,children:[(0,I.jsxs)(v,{children:[(0,I.jsxs)(o,{children:[(0,I.jsx)(g,{children:r.tasks}),(0,I.jsx)(h,{children:(0,I.jsx)(n,{tone:`ghost`,size:`small`,children:r.sort})})]}),(0,I.jsx)(t,{children:(0,I.jsxs)(p,{children:[(0,I.jsx)(V,{title:r.t1}),(0,I.jsx)(V,{title:r.t2}),(0,I.jsx)(V,{title:r.t3}),(0,I.jsx)(V,{title:r.t4}),(0,I.jsx)(V,{title:r.t5}),(0,I.jsx)(V,{title:r.t6}),(0,I.jsx)(V,{title:r.t7}),(0,I.jsx)(V,{title:r.t8})]})})]}),(0,I.jsxs)(C,{children:[(0,I.jsxs)(v,{children:[(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:r.progress})}),(0,I.jsxs)(M,{children:[(0,I.jsx)(j,{label:r.done,value:`12`,unit:r.items,main:!0}),(0,I.jsx)(j,{label:r.left,value:`8`,unit:r.items})]})]}),(0,I.jsxs)(v,{"data-fill":``,children:[(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:r.memo})}),r.memoText]})]})]})]})})}function U(){let e=y(R);return(0,I.jsx)(`div`,{style:{width:`100%`,height:300},children:(0,I.jsx)(E,{children:(0,I.jsxs)(v,{size:`large`,children:[(0,I.jsx)(o,{children:(0,I.jsx)(g,{children:e.missing})}),e.missingText,(0,I.jsx)(n,{tone:`primary`,style:{alignSelf:`flex-start`},children:e.home})]})})})}function W(){let e=y(R);return(0,I.jsxs)(f,{children:[(0,I.jsx)(u,{id:`basic`,code:{ja:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="春の公開準備" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>メモ</CardTitle>
            </CardHeader>
            公開日は3月10日を予定しています。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,zh:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="春季发布准备" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>备忘</CardTitle>
            </CardHeader>
            计划于 3 月 10 日发布。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,en:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="Spring launch" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            The launch is planned for 10 March.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`},needs:{parts:[`card`,`page-header`],packages:[]},title:e.basic,flush:!0,of:z}),(0,I.jsx)(u,{id:`panes`,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>タスク</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>メモ</CardTitle>
            </CardHeader>
            公開日は3月10日を予定しています。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>任务</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>备忘</CardTitle>
            </CardHeader>
            计划于 3 月 10 日发布。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            The launch is planned for 10 March.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.panes,flush:!0,of:B}),(0,I.jsx)(u,{id:`single-card`,code:{ja:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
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
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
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
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EntryPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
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
    </div>
  );
}`},needs:{parts:[`button`,`card`],packages:[]},title:e.entry,note:e.entryNote,flush:!0,of:U}),(0,I.jsx)(u,{id:`whole-screen`,code:{ja:`import { FolderOpen, Plus, Settings } from "lucide-react";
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

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("春の公開準備");
  return (
    <div style={{ width: "100%", height: 560 }}>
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
                <Task title="見積もりの確認" />
                <Task title="契約書のひな形を送る" />
                <Task title="説明会の会場を予約" />
                <Task title="移行対象の一覧を作る" />
                <Task title="問い合わせ窓口を決める" />
                <Task title="公開日を社内に共有" />
                <Task title="録画の公開範囲を決める" />
                <Task title="アンケートを準備" />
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
    </div>
  );
}`,zh:`import { FolderOpen, Plus, Settings } from "lucide-react";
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

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("春季发布准备");
  return (
    <div style={{ width: "100%", height: 560 }}>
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
                <Task title="确认报价" />
                <Task title="发送合同模板" />
                <Task title="预订说明会场地" />
                <Task title="整理迁移对象清单" />
                <Task title="确定咨询窗口" />
                <Task title="在公司内公布发布日期" />
                <Task title="确定录像的公开范围" />
                <Task title="准备问卷" />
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
    </div>
  );
}`,en:`import { FolderOpen, Plus, Settings } from "lucide-react";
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

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("Spring launch");
  return (
    <div style={{ width: "100%", height: 560 }}>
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
                <Task title="Review the quote" />
                <Task title="Send the contract template" />
                <Task title="Book a place for the briefing" />
                <Task title="List what has to move" />
                <Task title="Decide who takes questions" />
                <Task title="Announce the launch date" />
                <Task title="Decide who can see the recording" />
                <Task title="Prepare the survey" />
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
    </div>
  );
}`},needs:{parts:[`badge`,`button`,`card`,`icon`,`list`,`page-header`,`scroll-area`,`stat-tile`],packages:[]},title:e.whole,note:e.wholeNote,flush:!0,of:H})]})}export{W as default,L as meta};