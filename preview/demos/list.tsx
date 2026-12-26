import { FileText, FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListLabel,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リスト", zh: "列表", en: "List" },
  group: "layout",
  order: 9,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    compact: "詰めた行",
    busy: "読み込み中の行",
    columns: "列と見出し",
    rowActions: "行の操作",
    columnsNote: "見出しと行に同じ列の指定を渡します。",
    rowActionsNote: "ボタンには自分の場所があり、文字を隠しません。",
    actions: "操作のある一覧",
    actionsNote:
      "ボタンには自分の場所があり、文字を隠しません。削除した行はたたまれて消えます。",
    choosing: "選択",
    own: "設定の行",
    ownNote: "行の中に自分のボタンや切り替えを置けます。",
    documents: "文書",
    name: "名前",
    updated: "更新日",
    owner: "担当者",
    state: "状態",
    move: "移動",
    remove: "削除",
    undo: "元に戻す",
    recent: "最近の文書",
    weekly: "週次レポート",
    weeklyNote: "毎週月曜日の朝に届きます",
    change: "変更",
    language: "表示言語",
    japanese: "日本語",
    terms: "利用規約",
    termsNote: "行全体がリンクになります",
    d1: "来期の事業計画",
    d2: "採用サイトの原稿と写真の差し替えについてのまとめ",
    d3: "顧客アンケートの集計",
    d4: "オフィス移転の進め方",
    d5: "研修資料",
    day1: "12月17日",
    day2: "12月16日",
    day3: "12月12日",
    day4: "12月9日",
    day5: "12月5日",
    sato: "佐藤 美咲",
    suzuki: "鈴木 健太",
    takahashi: "高橋 彩",
    tanaka: "田中 翔",
    ito: "伊藤 直樹",
    public: "公開中",
    draft: "下書き",
    check: "要確認",
    planning: "企画部",
    dev: "開発部",
    press: "広報部",
  },
  zh: {
    basic: "基本用法",
    compact: "紧凑的行",
    busy: "加载中的行",
    columns: "分列与表头",
    rowActions: "行内操作",
    columnsNote: "表头和行使用同一套列设置。",
    rowActionsNote: "按钮有自己的位置，不会盖住文字。",
    actions: "带操作的列表",
    actionsNote: "操作按钮有自己的位置，不会盖住文字。删除时，行会收起。",
    choosing: "选择",
    own: "设置行",
    ownNote: "行内可以放自己的控件。",
    documents: "文档",
    name: "名称",
    updated: "更新日期",
    owner: "负责人",
    state: "状态",
    move: "移动",
    remove: "删除",
    undo: "撤销",
    recent: "最近的文档",
    weekly: "每周报告",
    weeklyNote: "每周一早上送达",
    change: "更改",
    language: "显示语言",
    japanese: "中文",
    terms: "服务条款",
    termsNote: "整行都是链接",
    d1: "下一季度业务计划",
    d2: "关于更换招聘网站文案与照片的汇总",
    d3: "客户问卷统计",
    d4: "办公室搬迁安排",
    d5: "培训资料",
    day1: "12 月 17 日",
    day2: "12 月 16 日",
    day3: "12 月 12 日",
    day4: "12 月 9 日",
    day5: "12 月 5 日",
    sato: "林 晓雯",
    suzuki: "陈 宇",
    takahashi: "赵 一帆",
    tanaka: "王 思远",
    ito: "周 可欣",
    public: "已公开",
    draft: "草稿",
    check: "待确认",
    planning: "策划部",
    dev: "研发部",
    press: "公关部",
  },
  en: {
    basic: "Basic",
    compact: "Compact rows",
    busy: "A busy row",
    columns: "Columns and a head",
    rowActions: "Actions on a row",
    columnsNote: "The head and the rows take the same columns.",
    rowActionsNote:
      "The buttons have a place of their own and never cover the text.",
    actions: "A list with actions",
    actionsNote:
      "The buttons have a place of their own and never cover the text. A deleted row folds away.",
    choosing: "Selection",
    own: "Rows of settings",
    ownNote: "Put your own controls inside a row.",
    documents: "Documents",
    name: "Name",
    updated: "Updated",
    owner: "Owner",
    state: "State",
    move: "Move",
    remove: "Delete",
    undo: "Undo",
    recent: "Recent documents",
    weekly: "Weekly report",
    weeklyNote: "Arrives every Monday morning",
    change: "Change",
    language: "Language",
    japanese: "English",
    terms: "Terms of use",
    termsNote: "The whole row is a link",
    d1: "Business plan for next quarter",
    d2: "Summary of the new copy and photographs for the careers site",
    d3: "Results of the customer survey",
    d4: "How we move the office",
    d5: "Training material",
    day1: "17 Dec",
    day2: "16 Dec",
    day3: "12 Dec",
    day4: "9 Dec",
    day5: "5 Dec",
    sato: "Maya Reed",
    suzuki: "Owen Clarke",
    takahashi: "Ines Duarte",
    tanaka: "Theo Lang",
    ito: "Ruth Okoye",
    public: "Published",
    draft: "Draft",
    check: "To check",
    planning: "Planning",
    dev: "Engineering",
    press: "Communications",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title={t.sato} description={t.planning} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.suzuki} description={t.dev} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.takahashi} description={t.press} />
        </ListRow>
      </ListItem>
    </List>
  );
}

function Compact() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 320 }}>
      <ListLabel>{t.recent}</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d1} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d2} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d3} />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}

function Selected() {
  const t = useTexts(texts);
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title={t.sato} description={t.planning} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title={t.suzuki} description={t.dev} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title={t.takahashi} description={t.press} />
        </ListRow>
      </ListItem>
    </List>
  );
}

function Busy() {
  const t = useTexts(texts);
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title={t.d1} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.d3} />
        </ListRow>
      </ListItem>
    </List>
  );
}

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

function Columns() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 640 }}>
      <ListHead {...layout}>
        <span>{t.name}</span>
        <span>{t.updated}</span>
        <span>{t.owner}</span>
      </ListHead>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title={t.d1} />
            <ListCell className="ui-tabular">{t.day1}</ListCell>
            <ListCell>{t.sato}</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title={t.d3} />
            <ListCell className="ui-tabular">{t.day3}</ListCell>
            <ListCell>{t.takahashi}</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title={t.d4} />
            <ListCell className="ui-tabular">{t.day4}</ListCell>
            <ListCell>{t.tanaka}</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}

function Actions() {
  const t = useTexts(texts);
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title={t.d1} />
        </ListRow>
        <ListRowActions>
          <IconButton label={t.remove} tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.d2} />
        </ListRow>
        <ListRowActions>
          <IconButton label={t.remove} tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}

function Settings() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title={t.weekly} description={t.weeklyNote} />
            <Button tone="ghost" size="small">
              {t.change}
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title={t.language} description={t.japanese} />
            <Button tone="ghost" size="small">
              {t.change}
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title={t.terms} description={t.termsNote} />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px",
  actions: 2,
  arrow: true,
};

function Documents() {
  const t = useTexts(texts);
  const documents = [
    {
      title: t.d1,
      date: t.day1,
      owner: t.sato,
      state: t.public,
      tone: "success" as const,
    },
    {
      title: t.d2,
      date: t.day2,
      owner: t.suzuki,
      state: t.draft,
      tone: "neutral" as const,
    },
    {
      title: t.d3,
      date: t.day3,
      owner: t.takahashi,
      state: t.check,
      tone: "warning" as const,
    },
    {
      title: t.d4,
      date: t.day4,
      owner: t.tanaka,
      state: t.draft,
      tone: "neutral" as const,
    },
    {
      title: t.d5,
      date: t.day5,
      owner: t.ito,
      state: t.public,
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>{t.documents}</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHead {...documentColumns}>
              <span>{t.name}</span>
              <span>{t.updated}</span>
              <span>{t.owner}</span>
              <span>{t.state}</span>
            </ListHead>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <span>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </span>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label={t.move} tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label={t.remove}
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        {t.undo}
      </Button>
    </div>
  );
}

export default function ListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.compact} of={Compact} />
      <Example title={t.choosing} of={Selected} />
      <Example title={t.busy} of={Busy} />
      <Example title={t.columns} note={t.columnsNote} of={Columns} />
      <Example title={t.rowActions} note={t.rowActionsNote} of={Actions} />
      <Example title={t.own} note={t.ownNote} ground="desk" of={Settings} />
      <Example
        title={t.actions}
        note={t.actionsNote}
        ground="desk"
        of={Documents}
      />
    </Examples>
  );
}
