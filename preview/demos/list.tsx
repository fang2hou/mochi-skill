import { FileText, FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListLabel,
  type ListLayout,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";
import "./list.css";

export const meta: DemoMeta = {
  title: { ja: "リスト", zh: "列表", en: "List" },
  group: "layout",
  order: 9,
};

const texts = defineTexts({
  ja: {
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

const layout: ListLayout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr) 80px",
  actions: 2,
  arrow: true,
};

export default function ListDemo() {
  const t = useTexts(texts);
  const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
    [t.d1, t.day1, t.sato, "success"],
    [t.d2, t.day2, t.suzuki, "neutral"],
    [t.d3, t.day3, t.takahashi, "warning"],
    [t.d4, t.day4, t.tanaka, "neutral"],
    [t.d5, t.day5, t.ito, "success"],
  ];
  const states: Partial<Record<BadgeTone, string>> = {
    success: t.public,
    neutral: t.draft,
    warning: t.check,
  };
  const people = [
    [t.sato, t.planning],
    [t.suzuki, t.dev],
    [t.takahashi, t.press],
  ] as const;
  const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
  const [leaving, setLeaving] = useState<string>();
  const [person, setPerson] = useState<string>(people[0][0]);
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => new Set(now).add(title));
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <>
      <DemoSection title={t.actions} note={t.actionsNote}>
        <div className="pv-desk">
          <Card className="pv-list-card">
            <CardHeader>
              <CardTitle>{t.documents}</CardTitle>
            </CardHeader>
            <ScrollArea
              header={
                <ListHead {...layout}>
                  <span>{t.name}</span>
                  <span>{t.updated}</span>
                  <span>{t.owner}</span>
                  <span>{t.state}</span>
                </ListHead>
              }
            >
              <List divided {...layout}>
                {documents
                  .filter(([title]) => !gone.has(title))
                  .map(([title, date, owner, tone]) => (
                    <ListItem key={title} leaving={leaving === title}>
                      <ListRow>
                        <ListText title={title} />
                        <ListCell className="ui-tabular">{date}</ListCell>
                        <ListCell>{owner}</ListCell>
                        <span>
                          <Badge size="row" tone={tone}>
                            {states[tone]}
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
            disabled={gone.size === 0}
            onClick={() => setGone(new Set())}
          >
            {t.undo}
          </Button>
        </div>
      </DemoSection>
      <DemoSection title={t.choosing} props={["selected", "size"]}>
        <div className="pv-desk">
          <Card className="pv-list-side">
            <div>
              <ListLabel>{t.owner}</ListLabel>
              <List>
                {people.map(([name, team]) => (
                  <ListItem key={name}>
                    <ListRow
                      selected={person === name}
                      onClick={() => setPerson(name)}
                    >
                      <ListText title={name} description={team} />
                    </ListRow>
                  </ListItem>
                ))}
              </List>
            </div>
            <div>
              <ListLabel>{t.recent}</ListLabel>
              <List size="compact" actions={1}>
                {documents.slice(0, 3).map(([title]) => (
                  <ListItem key={title}>
                    <ListRow>
                      <Icon icon={FileText} />
                      <ListText title={title} />
                    </ListRow>
                    <ListRowActions>
                      <IconButton label={t.remove} tone="plain" size="compact">
                        <Icon icon={Trash2} />
                      </IconButton>
                    </ListRowActions>
                  </ListItem>
                ))}
              </List>
            </div>
          </Card>
        </div>
      </DemoSection>
      <DemoSection title={t.own} props={["render"]} note={t.ownNote}>
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 560px)" }}>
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
        </div>
      </DemoSection>
    </>
  );
}
