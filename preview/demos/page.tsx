import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { EntryPage, Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ページ", zh: "页面", en: "Page" },
  group: "layout",
  order: 10,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    panes: "二つの枠",
    whole: "画面全体",
    wholeNote:
      "ページは窓いっぱいに広がり、枠ごとにスクロールします。見出しの並びは、どの画面でも同じ位置です。",
    entry: "カード一枚の画面",
    entryNote: "ログイン、見つからないページ、エラーに使います。",
    title: "春の公開準備",
    untitled: "名称未設定",
    active: "進行中",
    switch: "画面の切り替え",
    tasks: "タスク",
    settings: "設定",
    add: "タスクを追加",
    sort: "並べ替え",
    progress: "進み具合",
    done: "完了",
    left: "残り",
    items: "件",
    memo: "メモ",
    memoText: "公開日は3月10日を予定しています。",
    missing: "ページが見つかりません",
    missingText: "削除されたか、アドレスが変わった可能性があります。",
    home: "ホームへ戻る",
    t1: "見積もりの確認",
    t2: "契約書のひな形を送る",
    t3: "説明会の会場を予約",
    t4: "移行対象の一覧を作る",
    t5: "問い合わせ窓口を決める",
    t6: "公開日を社内に共有",
    t7: "録画の公開範囲を決める",
    t8: "アンケートを準備",
  },
  zh: {
    basic: "基本用法",
    panes: "两个窗格",
    whole: "整屏",
    wholeNote:
      "页面填满窗口，每个窗格各自滚动。标题栏里的东西在每个页面都在同一位置。",
    entry: "单卡页面",
    entryNote: "用于登录、找不到页面和出错时。",
    title: "春季发布准备",
    untitled: "未命名",
    active: "进行中",
    switch: "切换页面",
    tasks: "任务",
    settings: "设置",
    add: "添加任务",
    sort: "排序",
    progress: "进度",
    done: "已完成",
    left: "剩余",
    items: "项",
    memo: "备忘",
    memoText: "计划于 3 月 10 日发布。",
    missing: "找不到页面",
    missingText: "页面可能已被删除，或者地址有变。",
    home: "返回首页",
    t1: "确认报价",
    t2: "发送合同模板",
    t3: "预订说明会场地",
    t4: "整理迁移对象清单",
    t5: "确定咨询窗口",
    t6: "在公司内公布发布日期",
    t7: "确定录像的公开范围",
    t8: "准备问卷",
  },
  en: {
    basic: "Basic",
    panes: "Two panes",
    whole: "A whole screen",
    wholeNote:
      "The page fills the window and each pane scrolls on its own. What is in the header stays in the same place on every screen.",
    entry: "A single card",
    entryNote: "For signing in, a missing page or an error.",
    title: "Spring launch",
    untitled: "Untitled",
    active: "Active",
    switch: "Switch the page",
    tasks: "Tasks",
    settings: "Settings",
    add: "Add a task",
    sort: "Sort",
    progress: "Progress",
    done: "Done",
    left: "Left",
    items: "tasks",
    memo: "Notes",
    memoText: "The launch is planned for 10 March.",
    missing: "Page not found",
    missingText: "It may have been deleted, or its address has changed.",
    home: "Back to the start",
    t1: "Review the quote",
    t2: "Send the contract template",
    t3: "Book a place for the briefing",
    t4: "List what has to move",
    t5: "Decide who takes questions",
    t6: "Announce the launch date",
    t7: "Decide who can see the recording",
    t8: "Prepare the survey",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title={t.title} />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>{t.memo}</CardTitle>
            </CardHeader>
            {t.memoText}
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}

function Panes() {
  const t = useTexts(texts);
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>{t.tasks}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.memo}</CardTitle>
            </CardHeader>
            {t.memoText}
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

function WholeScreen() {
  const t = useTexts(texts);
  const [title, setTitle] = useState(t.title);
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder={t.untitled}
            status={<Badge tone="success">{t.active}</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label={t.switch}>
            <Button tone="quiet" size="small">
              {t.tasks}
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label={t.settings} tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              {t.add}
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>{t.tasks}</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  {t.sort}
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title={t.t1} />
                <Task title={t.t2} />
                <Task title={t.t3} />
                <Task title={t.t4} />
                <Task title={t.t5} />
                <Task title={t.t6} />
                <Task title={t.t7} />
                <Task title={t.t8} />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>{t.progress}</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label={t.done} value="12" unit={t.items} main />
                <StatTile label={t.left} value="8" unit={t.items} />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>{t.memo}</CardTitle>
              </CardHeader>
              {t.memoText}
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}

function SingleCard() {
  const t = useTexts(texts);
  return (
    <div style={{ width: "100%", height: 300 }}>
      <EntryPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>{t.missing}</CardTitle>
          </CardHeader>
          {t.missingText}
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            {t.home}
          </Button>
        </Card>
      </EntryPage>
    </div>
  );
}

export default function PageDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} flush of={Basic} />
      <Example title={t.panes} flush of={Panes} />
      <Example title={t.entry} note={t.entryNote} flush of={SingleCard} />
      <Example title={t.whole} note={t.wholeNote} flush of={WholeScreen} />
    </Examples>
  );
}
