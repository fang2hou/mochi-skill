import{$r as e,Gc as t,Kc as n,Ms as r,Ss as i,_ as a,ci as o,d as s,f as c,h as l,i as u,ii as d,l as f,mr as p,n as m,oi as h,p as g,pr as _,r as v,ri as y,s as b,ti as x,uc as S,v as C,y as w,z as T}from"./index-D9v0Er-k.js";var E=n(t(),1),D=S(),O={title:{ja:`読み込み中の形`,zh:`加载中的形状`,en:`Skeleton shapes`},group:`display`,order:8},k=h({ja:{shapes:`形と内容`,shapesNote:`左が読み込み中の形、右が届いた内容です。高さはどれも同じです。`,slow:`1.5秒かかる`,quick:`すぐ届く`,page:`ひとつの画面`,pageNote:`0.12秒以内に届けば形は出ません。一度出た形は、少なくとも0.3秒は残ります。`,text:`来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。`,people:[[`佐藤 美咲`,`営業部`],[`高橋 健`,`開発部`],[`中村 葵`,`人事部`]],head:[`内容`,`担当`,`期限`],rows:[[`見積もりの提出`,`佐藤`,`12月4日`],[`環境の準備`,`高橋`,`12月9日`],[`説明会の案内`,`中村`,`12月11日`],[`契約書の確認`,`佐藤`,`12月15日`]],card:`導入の準備`,cardText:`4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`]},zh:{shapes:`形状与内容`,shapesNote:`左边是加载中的形状，右边是到达后的内容，两者一样高。`,slow:`需要 1.5 秒`,quick:`马上就到`,page:`一个画面`,pageNote:`0.12 秒内到达就不出现骨架；骨架一旦出现，至少停留 0.3 秒。`,text:`为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。`,people:[[`林 晓雯`,`销售部`],[`陈 宇`,`研发部`],[`王 思远`,`人事部`]],head:[`内容`,`负责人`,`期限`],rows:[[`提交报价`,`林晓雯`,`12月4日`],[`准备环境`,`陈宇`,`12月9日`],[`说明会通知`,`王思远`,`12月11日`],[`核对合同`,`林晓雯`,`12月15日`]],card:`上线准备`,cardText:`4 项中已完成 2 项。其余由负责人在本周内确认，下周例会上汇报进展和结果。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`]},en:{shapes:`Shape and content`,shapesNote:`The shape while it loads, and beside it what arrives. Both are equally high.`,slow:`Takes 1.5 s`,quick:`Is there at once`,page:`One view`,pageNote:`What arrives within 0.12 s shows no skeleton; one that has come stays for at least 0.3 s.`,text:`We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.`,people:[[`Maya Reed`,`Sales`],[`Owen Clarke`,`Engineering`],[`Ines Duarte`,`People`]],head:[`Task`,`Owner`,`Due`],rows:[[`Send the quotes`,`Maya`,`4 Dec`],[`Set up the servers`,`Owen`,`9 Dec`],[`Invite to the briefing`,`Ines`,`11 Dec`],[`Check the contract`,`Maya`,`15 Dec`]],card:`Getting ready`,cardText:`Two of four tasks are done. Their owners check the others this week and report on Tuesday.`,chart:[`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`]}}),A=[52,61,58,74,80,96],j=[`text`,`row`,`table`,`card`,`chart`];function M({shape:t}){let n=o(k);return{text:()=>(0,D.jsx)(`p`,{className:`pv-skeleton-shape-text`,children:n.text}),row:()=>(0,D.jsx)(u,{children:n.people.map(([e=``,t])=>(0,D.jsx)(b,{children:(0,D.jsxs)(f,{render:(0,D.jsx)(`div`,{}),children:[(0,D.jsx)(T,{name:e}),(0,D.jsx)(s,{title:e,description:t})]})},e))}),table:()=>(0,D.jsxs)(c,{fixed:!0,children:[(0,D.jsx)(C,{children:(0,D.jsx)(w,{children:n.head.map(e=>(0,D.jsx)(a,{children:e},e))})}),(0,D.jsx)(g,{children:n.rows.map(e=>(0,D.jsx)(w,{children:e.map(e=>(0,D.jsx)(l,{children:e},e))},e[0]))})]}),card:()=>(0,D.jsxs)(e,{outlined:!0,children:[(0,D.jsx)(y,{children:(0,D.jsx)(d,{children:n.card})}),(0,D.jsx)(x,{className:`pv-skeleton-shape-text`,children:n.cardText})]}),chart:()=>(0,D.jsx)(`ol`,{className:`pv-skeleton-shape-chart`,children:n.chart.map((e,t)=>(0,D.jsxs)(`li`,{children:[(0,D.jsx)(`i`,{style:{height:A[t]}}),e]},e))})}[t]()}function N(){let e=o(k),[t,n]=(0,E.useState)();return(0,E.useEffect)(()=>{if(t===void 0)return;let e=window.setTimeout(()=>n(void 0),t);return()=>window.clearTimeout(e)},[t]),(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(p,{title:e.page,props:[`Exchange`],note:e.pageNote,code:{ja:`import { type ReactNode, useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonGroup,
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>導入の準備</CardTitle>
        </CardHeader>
        <CardDescription>
          4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

const [wait, setWait] = useState<number>();
useEffect(() => {
  if (wait === undefined) return undefined;
  const timer = window.setTimeout(() => setWait(undefined), wait);
  return () => window.clearTimeout(timer);
}, [wait]);

  <Button tone="primary" onClick={() => setWait(1500)}>
    1.5秒かかる
  </Button>
  <Button tone="ghost" onClick={() => setWait(60)}>
    すぐ届く
  </Button>

<Exchange
  value="view"
  loading={wait !== undefined}
  skeleton={
    <SkeletonGroup>
      <SkeletonShape shape="card" />
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  }
>
  <div>
    <Real shape="card" />
    <Real shape="row" />
  </div>
</Exchange>`,zh:`import { type ReactNode, useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonGroup,
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>上线准备</CardTitle>
        </CardHeader>
        <CardDescription>
          4 项中已完成 2 项。其余由负责人在本周内确认，下周例会上汇报进展和结果。
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

const [wait, setWait] = useState<number>();
useEffect(() => {
  if (wait === undefined) return undefined;
  const timer = window.setTimeout(() => setWait(undefined), wait);
  return () => window.clearTimeout(timer);
}, [wait]);

  <Button tone="primary" onClick={() => setWait(1500)}>
    需要 1.5 秒
  </Button>
  <Button tone="ghost" onClick={() => setWait(60)}>
    马上就到
  </Button>

<Exchange
  value="view"
  loading={wait !== undefined}
  skeleton={
    <SkeletonGroup>
      <SkeletonShape shape="card" />
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  }
>
  <div>
    <Real shape="card" />
    <Real shape="row" />
  </div>
</Exchange>`,en:`import { type ReactNode, useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonGroup,
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>Getting ready</CardTitle>
        </CardHeader>
        <CardDescription>
          Two of four tasks are done. Their owners check the others this week and report on Tuesday.
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

const [wait, setWait] = useState<number>();
useEffect(() => {
  if (wait === undefined) return undefined;
  const timer = window.setTimeout(() => setWait(undefined), wait);
  return () => window.clearTimeout(timer);
}, [wait]);

  <Button tone="primary" onClick={() => setWait(1500)}>
    Takes 1.5 s
  </Button>
  <Button tone="ghost" onClick={() => setWait(60)}>
    Is there at once
  </Button>

<Exchange
  value="view"
  loading={wait !== undefined}
  skeleton={
    <SkeletonGroup>
      <SkeletonShape shape="card" />
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  }
>
  <div>
    <Real shape="card" />
    <Real shape="row" />
  </div>
</Exchange>`},children:[(0,D.jsxs)(_,{children:[(0,D.jsx)(r,{tone:`primary`,onClick:()=>n(1500),children:e.slow}),(0,D.jsx)(r,{tone:`ghost`,onClick:()=>n(60),children:e.quick})]}),(0,D.jsx)(i,{value:`view`,loading:t!==void 0,skeleton:(0,D.jsxs)(m,{className:`pv-skeleton-shape-view`,children:[(0,D.jsx)(v,{shape:`card`}),(0,D.jsx)(v,{shape:`row`})]}),children:(0,D.jsxs)(`div`,{className:`pv-skeleton-shape-view`,children:[(0,D.jsx)(M,{shape:`card`}),(0,D.jsx)(M,{shape:`row`})]})})]}),(0,D.jsx)(p,{title:e.shapes,props:[`shape`],note:e.shapesNote,code:{ja:`import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>導入の準備</CardTitle>
        </CardHeader>
        <CardDescription>
          4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

{shapes.map((shape) => (
  <div key={shape}>
    <div>
      <SkeletonShape shape={shape} />
      <Real shape={shape} />
    </div>
  </div>
))}`,zh:`import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>上线准备</CardTitle>
        </CardHeader>
        <CardDescription>
          4 项中已完成 2 项。其余由负责人在本周内确认，下周例会上汇报进展和结果。
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

{shapes.map((shape) => (
  <div key={shape}>
    <div>
      <SkeletonShape shape={shape} />
      <Real shape={shape} />
    </div>
  </div>
))}`,en:`import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import {
  SkeletonShape,
  type SkeletonShapeProps,
} from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const figures = [52, 61, 58, 74, 80, 96] as const;

type Shape = SkeletonShapeProps["shape"];

const shapes: readonly Shape[] = ["text", "row", "table", "card", "chart"];

function Real({ shape }: { readonly shape: Shape }) {
  const real: Readonly<Record<Shape, () => ReactNode>> = {
    text: () => <p>We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.</p>,
    row: () => (
      <List>
        {function map() { [native code] }(([name = "", team]) => (
          <ListItem key={name}>
            <ListRow render={<div />}>
              <Avatar name={name} />
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    table: () => (
      <Table fixed>
        <TableHeader>
          <TableRow>
            {function map() { [native code] }((name) => (
              <TableHead key={name}>{name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {function map() { [native code] }((row) => (
            <TableRow key={row[0]}>
              {row.map((cell) => (
                <TableCell key={cell}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    card: () => (
      <Card outlined>
        <CardHeader>
          <CardTitle>Getting ready</CardTitle>
        </CardHeader>
        <CardDescription>
          Two of four tasks are done. Their owners check the others this week and report on Tuesday.
        </CardDescription>
      </Card>
    ),
    chart: () => (
      <ol>
        {function map() { [native code] }((name, index) => (
          <li key={name}>
            <i style={{ height: figures[index] }} />
            {name}
          </li>
        ))}
      </ol>
    ),
  };
  return real[shape]();
}

{shapes.map((shape) => (
  <div key={shape}>
    <div>
      <SkeletonShape shape={shape} />
      <Real shape={shape} />
    </div>
  </div>
))}`},children:j.map(e=>(0,D.jsx)(_,{name:e,children:(0,D.jsxs)(`div`,{className:`pv-skeleton-shape-pair`,children:[(0,D.jsx)(v,{shape:e}),(0,D.jsx)(M,{shape:e})]})},e))})]})}export{N as default,O as meta};