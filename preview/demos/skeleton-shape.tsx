import { useEffect, useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Exchange } from "../../registry/ui/exchange";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "読み込み中の形",
    zh: "加载中的形状",
    en: "Skeleton shapes",
  },
  group: "display",
  order: 8,
};

type Pair = [string, string];
type Row = [string, string, string];
type Months = [string, string, string, string, string, string];

const texts = defineTexts({
  ja: {
    basic: "基本",
    textShape: "文章",
    rowShape: "一覧の行",
    tableShape: "表",
    cardShape: "カード",
    chartShape: "グラフ",
    shapes: "形と内容",
    shapesNote:
      "左が読み込み中の形、右が届いた内容です。高さはどれも同じです。",
    slow: "1.5秒かかる",
    quick: "すぐ届く",
    page: "ひとつの画面",
    pageNote:
      "0.12秒以内に届けば形は出ません。一度出た形は、少なくとも0.3秒は残ります。",
    text: "来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。",
    people: [
      ["佐藤 美咲", "営業部"],
      ["高橋 健", "開発部"],
      ["中村 葵", "人事部"],
    ] as [Pair, Pair, Pair],
    head: ["内容", "担当", "期限"] as Row,
    rows: [
      ["見積もりの提出", "佐藤", "12月4日"],
      ["環境の準備", "高橋", "12月9日"],
      ["説明会の案内", "中村", "12月11日"],
      ["契約書の確認", "佐藤", "12月15日"],
    ] as [Row, Row, Row, Row],
    card: "導入の準備",
    cardText:
      "4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。",
    chart: ["7月", "8月", "9月", "10月", "11月", "12月"] as Months,
  },
  zh: {
    basic: "基本用法",
    textShape: "文字段落",
    rowShape: "列表行",
    tableShape: "表格",
    cardShape: "卡片",
    chartShape: "图表",
    shapes: "形状与内容",
    shapesNote: "左边是加载中的形状，右边是到达后的内容，两者一样高。",
    slow: "需要 1.5 秒",
    quick: "马上就到",
    page: "一个画面",
    pageNote: "0.12 秒内到达就不出现骨架；骨架一旦出现，至少停留 0.3 秒。",
    text: "为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。",
    people: [
      ["林 晓雯", "销售部"],
      ["陈 宇", "研发部"],
      ["王 思远", "人事部"],
    ] as [Pair, Pair, Pair],
    head: ["内容", "负责人", "期限"] as Row,
    rows: [
      ["提交报价", "林晓雯", "12月4日"],
      ["准备环境", "陈宇", "12月9日"],
      ["说明会通知", "王思远", "12月11日"],
      ["核对合同", "林晓雯", "12月15日"],
    ] as [Row, Row, Row, Row],
    card: "上线准备",
    cardText:
      "4 项中已完成 2 项。其余由负责人在本周内确认，下周例会上汇报进展和结果。",
    chart: ["7月", "8月", "9月", "10月", "11月", "12月"] as Months,
  },
  en: {
    basic: "Basic",
    textShape: "Text",
    rowShape: "Rows of a list",
    tableShape: "Table",
    cardShape: "Card",
    chartShape: "Chart",
    shapes: "Shape and content",
    shapesNote:
      "The shape while it loads, and beside it what arrives. Both are equally high.",
    slow: "Takes 1.5 s",
    quick: "Is there at once",
    page: "One view",
    pageNote:
      "What arrives within 0.12 s shows no skeleton; one that has come stays for at least 0.3 s.",
    text: "We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.",
    people: [
      ["Maya Reed", "Sales"],
      ["Owen Clarke", "Engineering"],
      ["Ines Duarte", "People"],
    ] as [Pair, Pair, Pair],
    head: ["Task", "Owner", "Due"] as Row,
    rows: [
      ["Send the quotes", "Maya", "4 Dec"],
      ["Set up the servers", "Owen", "9 Dec"],
      ["Invite to the briefing", "Ines", "11 Dec"],
      ["Check the contract", "Maya", "15 Dec"],
    ] as [Row, Row, Row, Row],
    card: "Getting ready",
    cardText:
      "Two of four tasks are done. Their owners check the others this week and report on Tuesday.",
    chart: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as Months,
  },
});

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-md)",
  lineHeight: "22px",
} as const;

function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}

function Text() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>{t.text}</p>
    </div>
  );
}

function Person({
  name,
  team,
}: {
  readonly name: string;
  readonly team: string;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

function Rows() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name={t.people[0][0]} team={t.people[0][1]} />
        <Person name={t.people[1][0]} team={t.people[1][1]} />
        <Person name={t.people[2][0]} team={t.people[2][1]} />
      </List>
    </div>
  );
}

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

function Tasks() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>{t.head[0]}</TableHead>
            <TableHead>{t.head[1]}</TableHead>
            <TableHead>{t.head[2]}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task={t.rows[0][0]} owner={t.rows[0][1]} due={t.rows[0][2]} />
          <Task task={t.rows[1][0]} owner={t.rows[1][1]} due={t.rows[1][2]} />
          <Task task={t.rows[2][0]} owner={t.rows[2][1]} due={t.rows[2][2]} />
          <Task task={t.rows[3][0]} owner={t.rows[3][1]} due={t.rows[3][2]} />
        </TableBody>
      </Table>
    </div>
  );
}

function Summary() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>{t.card}</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>{t.cardText}</CardDescription>
      </Card>
    </div>
  );
}

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

function Chart() {
  const t = useTexts(texts);
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-xs)",
          lineHeight: "18px",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name={t.chart[0]} height={52} />
        <Bar name={t.chart[1]} height={61} />
        <Bar name={t.chart[2]} height={58} />
        <Bar name={t.chart[3]} height={74} />
        <Bar name={t.chart[4]} height={80} />
        <Bar name={t.chart[5]} height={96} />
      </ol>
    </div>
  );
}

function OneView() {
  const t = useTexts(texts);
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          {t.slow}
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          {t.quick}
        </Button>
      </div>
      <Exchange
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>{t.card}</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>{t.cardText}</CardDescription>
          </Card>
          <List>
            <Person name={t.people[0][0]} team={t.people[0][1]} />
            <Person name={t.people[1][0]} team={t.people[1][1]} />
            <Person name={t.people[2][0]} team={t.people[2][1]} />
          </List>
        </div>
      </Exchange>
    </div>
  );
}

export default function SkeletonShapeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.textShape} note={t.shapesNote} of={Text} />
      <Example title={t.rowShape} of={Rows} />
      <Example title={t.tableShape} of={Tasks} />
      <Example title={t.cardShape} of={Summary} />
      <Example title={t.chartShape} of={Chart} />
      <Example title={t.page} note={t.pageNote} of={OneView} />
    </Examples>
  );
}
