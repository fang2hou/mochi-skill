import{Ps as e,Qc as t,Zc as n,_ as r,ai as i,ci as a,d as o,dr as s,f as c,fc as l,fr as u,h as d,i as f,l as p,n as m,oi as h,p as g,r as _,ri as v,s as y,ti as b,ui as x,v as S,ws as C,y as w,z as T}from"./index-ifZtnBK4.js";var E=t(n(),1),D=l(),O={title:{ja:`読み込み中の形`,zh:`加载中的形状`,en:`Skeleton shapes`},group:`display`,order:8},k=a({ja:{basic:`基本`,textShape:`文章`,rowShape:`一覧の行`,tableShape:`表`,cardShape:`カード`,chartShape:`グラフ`,shapes:`形と内容`,shapesNote:`左が読み込み中の形、右が届いた内容です。高さはどれも同じです。`,slow:`1.5秒かかる`,quick:`すぐ届く`,page:`ひとつの画面`,pageNote:`0.12秒以内に届けば形は出ません。一度出た形は、少なくとも0.3秒は残ります。`,text:`来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。`,people:[[`佐藤 美咲`,`営業部`],[`高橋 健`,`開発部`],[`中村 葵`,`人事部`]],head:[`内容`,`担当`,`期限`],rows:[[`見積もりの提出`,`佐藤`,`12月4日`],[`環境の準備`,`高橋`,`12月9日`],[`説明会の案内`,`中村`,`12月11日`],[`契約書の確認`,`佐藤`,`12月15日`]],card:`導入の準備`,cardText:`4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`]},zh:{basic:`基本用法`,textShape:`文字段落`,rowShape:`列表行`,tableShape:`表格`,cardShape:`卡片`,chartShape:`图表`,shapes:`形状与内容`,shapesNote:`左边是加载中的形状，右边是到达后的内容，两者一样高。`,slow:`需要 1.5 秒`,quick:`马上就到`,page:`一个画面`,pageNote:`0.12 秒内到达就不出现骨架；骨架一旦出现，至少停留 0.3 秒。`,text:`为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。`,people:[[`林 晓雯`,`销售部`],[`陈 宇`,`研发部`],[`王 思远`,`人事部`]],head:[`内容`,`负责人`,`期限`],rows:[[`提交报价`,`林晓雯`,`12月4日`],[`准备环境`,`陈宇`,`12月9日`],[`说明会通知`,`王思远`,`12月11日`],[`核对合同`,`林晓雯`,`12月15日`]],card:`上线准备`,cardText:`4 项中已完成 2 项。其余由负责人在本周内确认，下周例会上汇报进展和结果。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`]},en:{basic:`Basic`,textShape:`Text`,rowShape:`Rows of a list`,tableShape:`Table`,cardShape:`Card`,chartShape:`Chart`,shapes:`Shape and content`,shapesNote:`The shape while it loads, and beside it what arrives. Both are equally high.`,slow:`Takes 1.5 s`,quick:`Is there at once`,page:`One view`,pageNote:`What arrives within 0.12 s shows no skeleton; one that has come stays for at least 0.3 s.`,text:`We agreed to send two quotes ahead of next month’s launch. A table will show how they differ in cost and time, and everyone involved gets it by Friday.`,people:[[`Maya Reed`,`Sales`],[`Owen Clarke`,`Engineering`],[`Ines Duarte`,`People`]],head:[`Task`,`Owner`,`Due`],rows:[[`Send the quotes`,`Maya`,`4 Dec`],[`Set up the servers`,`Owen`,`9 Dec`],[`Invite to the briefing`,`Ines`,`11 Dec`],[`Check the contract`,`Maya`,`15 Dec`]],card:`Getting ready`,cardText:`Two of four tasks are done. Their owners check the others this week and report on Tuesday.`,chart:[`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`]}}),A={display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`,alignItems:`start`,gap:`var(--space-16)`,width:`100%`},j={margin:0,color:`var(--color-text)`,fontSize:`var(--text-md)`,lineHeight:`22px`};function M(){return(0,D.jsx)(m,{style:{width:360},children:(0,D.jsx)(_,{shape:`row`})})}function N(){let e=x(k);return(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsx)(_,{shape:`text`}),(0,D.jsx)(`p`,{style:j,children:e.text})]})}function P({name:e,team:t}){return(0,D.jsx)(y,{children:(0,D.jsxs)(p,{render:(0,D.jsx)(`div`,{}),children:[(0,D.jsx)(T,{name:e}),(0,D.jsx)(o,{title:e,description:t})]})})}function F(){let e=x(k);return(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsx)(_,{shape:`row`}),(0,D.jsxs)(f,{children:[(0,D.jsx)(P,{name:e.people[0][0],team:e.people[0][1]}),(0,D.jsx)(P,{name:e.people[1][0],team:e.people[1][1]}),(0,D.jsx)(P,{name:e.people[2][0],team:e.people[2][1]})]})]})}function I({task:e,owner:t,due:n}){return(0,D.jsxs)(w,{children:[(0,D.jsx)(d,{children:e}),(0,D.jsx)(d,{children:t}),(0,D.jsx)(d,{children:n})]})}function L(){let e=x(k);return(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsx)(_,{shape:`table`}),(0,D.jsxs)(c,{fixed:!0,children:[(0,D.jsx)(S,{children:(0,D.jsxs)(w,{children:[(0,D.jsx)(r,{children:e.head[0]}),(0,D.jsx)(r,{children:e.head[1]}),(0,D.jsx)(r,{children:e.head[2]})]})}),(0,D.jsxs)(g,{children:[(0,D.jsx)(I,{task:e.rows[0][0],owner:e.rows[0][1],due:e.rows[0][2]}),(0,D.jsx)(I,{task:e.rows[1][0],owner:e.rows[1][1],due:e.rows[1][2]}),(0,D.jsx)(I,{task:e.rows[2][0],owner:e.rows[2][1],due:e.rows[2][2]}),(0,D.jsx)(I,{task:e.rows[3][0],owner:e.rows[3][1],due:e.rows[3][2]})]})]})]})}function R(){let e=x(k);return(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsx)(_,{shape:`card`}),(0,D.jsxs)(b,{outlined:!0,children:[(0,D.jsx)(i,{children:(0,D.jsx)(h,{children:e.card})}),(0,D.jsx)(v,{style:j,children:e.cardText})]})]})}function z({name:e,height:t}){return(0,D.jsxs)(`li`,{style:{display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,gap:`var(--space-2)`},children:[(0,D.jsx)(`i`,{style:{height:t,borderRadius:`var(--radius-button-tiny)`,cornerShape:`squircle`,background:`var(--color-border-strong)`}}),e]})}function B(){let e=x(k);return(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsx)(_,{shape:`chart`}),(0,D.jsxs)(`ol`,{style:{display:`grid`,gridAutoFlow:`column`,gridAutoColumns:`minmax(0, 1fr)`,gap:`var(--space-4)`,height:132,margin:0,padding:0,color:`var(--color-text-2)`,fontSize:`var(--text-xs)`,lineHeight:`18px`,textAlign:`center`,listStyle:`none`},children:[(0,D.jsx)(z,{name:e.chart[0],height:52}),(0,D.jsx)(z,{name:e.chart[1],height:61}),(0,D.jsx)(z,{name:e.chart[2],height:58}),(0,D.jsx)(z,{name:e.chart[3],height:74}),(0,D.jsx)(z,{name:e.chart[4],height:80}),(0,D.jsx)(z,{name:e.chart[5],height:96})]})]})}function V(){let t=x(k),[n,r]=(0,E.useState)();return(0,E.useEffect)(()=>{if(n===void 0)return;let e=window.setTimeout(()=>r(void 0),n);return()=>window.clearTimeout(e)},[n]),(0,D.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:`100%`},children:[(0,D.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`},children:[(0,D.jsx)(e,{tone:`primary`,onClick:()=>r(1500),children:t.slow}),(0,D.jsx)(e,{tone:`ghost`,onClick:()=>r(60),children:t.quick})]}),(0,D.jsx)(C,{value:`view`,loading:n!==void 0,skeleton:(0,D.jsxs)(m,{style:A,children:[(0,D.jsx)(_,{shape:`card`}),(0,D.jsx)(_,{shape:`row`})]}),children:(0,D.jsxs)(`div`,{style:A,children:[(0,D.jsxs)(b,{outlined:!0,children:[(0,D.jsx)(i,{children:(0,D.jsx)(h,{children:t.card})}),(0,D.jsx)(v,{style:j,children:t.cardText})]}),(0,D.jsxs)(f,{children:[(0,D.jsx)(P,{name:t.people[0][0],team:t.people[0][1]}),(0,D.jsx)(P,{name:t.people[1][0],team:t.people[1][1]}),(0,D.jsx)(P,{name:t.people[2][0],team:t.people[2][1]})]})]})})]})}function H(){let e=x(k);return(0,D.jsxs)(u,{children:[(0,D.jsx)(s,{id:`basic`,code:{ja:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,zh:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,en:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:M}),(0,D.jsx)(s,{id:`text`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        来月の導入に向けて、見積もりを2案で提出することになりました。費用と期間の違いは表にまとめ、金曜日までに関係者へ共有します。質問は水曜日の定例で受け付けます。
      </p>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        为了下个月上线，我们决定提交两个报价方案。费用和工期的差别会整理成表格，周五之前发给相关同事。有疑问可以在周三的例会上提出，会后统一回复。
      </p>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        We agreed to send two quotes ahead of next month’s launch. A table will
        show how they differ in cost and time, and everyone involved gets it by
        Friday.
      </p>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.textShape,note:e.shapesNote,of:N}),(0,D.jsx)(s,{id:`rows`,code:{ja:`import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="佐藤 美咲" team="営業部" />
        <Person name="高橋 健" team="開発部" />
        <Person name="中村 葵" team="人事部" />
      </List>
    </div>
  );
}`,zh:`import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="林 晓雯" team="销售部" />
        <Person name="陈 宇" team="研发部" />
        <Person name="王 思远" team="人事部" />
      </List>
    </div>
  );
}`,en:`import { Avatar } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="Maya Reed" team="Sales" />
        <Person name="Owen Clarke" team="Engineering" />
        <Person name="Ines Duarte" team="People" />
      </List>
    </div>
  );
}`},needs:{parts:[`avatar`],packages:[]},title:e.rowShape,of:F}),(0,D.jsx)(s,{id:`tasks`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>内容</TableHead>
            <TableHead>担当</TableHead>
            <TableHead>期限</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="見積もりの提出" owner="佐藤" due="12月4日" />
          <Task task="環境の準備" owner="高橋" due="12月9日" />
          <Task task="説明会の案内" owner="中村" due="12月11日" />
          <Task task="契約書の確認" owner="佐藤" due="12月15日" />
        </TableBody>
      </Table>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>内容</TableHead>
            <TableHead>负责人</TableHead>
            <TableHead>期限</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="提交报价" owner="林晓雯" due="12月4日" />
          <Task task="准备环境" owner="陈宇" due="12月9日" />
          <Task task="说明会通知" owner="王思远" due="12月11日" />
          <Task task="核对合同" owner="林晓雯" due="12月15日" />
        </TableBody>
      </Table>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="Send the quotes" owner="Maya" due="4 Dec" />
          <Task task="Set up the servers" owner="Owen" due="9 Dec" />
          <Task task="Invite to the briefing" owner="Ines" due="11 Dec" />
          <Task task="Check the contract" owner="Maya" due="15 Dec" />
        </TableBody>
      </Table>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tableShape,of:L}),(0,D.jsx)(s,{id:`summary`,code:{ja:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>導入の準備</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
        </CardDescription>
      </Card>
    </div>
  );
}`,zh:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>上线准备</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          4 项中已完成 2
          项。其余由负责人在本周内确认，下周例会上汇报进展和结果。
        </CardDescription>
      </Card>
    </div>
  );
}`,en:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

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

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>Getting ready</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          Two of four tasks are done. Their owners check the others this week
          and report on Tuesday.
        </CardDescription>
      </Card>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.cardShape,of:R}),(0,D.jsx)(s,{id:`chart`,code:{ja:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Chart() {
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
        <Bar name="7月" height={52} />
        <Bar name="8月" height={61} />
        <Bar name="9月" height={58} />
        <Bar name="10月" height={74} />
        <Bar name="11月" height={80} />
        <Bar name="12月" height={96} />
      </ol>
    </div>
  );
}`,zh:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Chart() {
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
        <Bar name="7月" height={52} />
        <Bar name="8月" height={61} />
        <Bar name="9月" height={58} />
        <Bar name="10月" height={74} />
        <Bar name="11月" height={80} />
        <Bar name="12月" height={96} />
      </ol>
    </div>
  );
}`,en:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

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

export function Chart() {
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
        <Bar name="Jul" height={52} />
        <Bar name="Aug" height={61} />
        <Bar name="Sep" height={58} />
        <Bar name="Oct" height={74} />
        <Bar name="Nov" height={80} />
        <Bar name="Dec" height={96} />
      </ol>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.chartShape,of:B}),(0,D.jsx)(s,{id:`one-view`,code:{ja:`import { useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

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

export function OneView() {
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
          1.5秒かかる
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          すぐ届く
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
              <CardTitle>導入の準備</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              4件のうち2件が終わりました。残りは今週中に担当者が確認し、来週の定例で報告します。
            </CardDescription>
          </Card>
          <List>
            <Person name="佐藤 美咲" team="営業部" />
            <Person name="高橋 健" team="開発部" />
            <Person name="中村 葵" team="人事部" />
          </List>
        </div>
      </Exchange>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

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

export function OneView() {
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
          需要 1.5 秒
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          马上就到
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
              <CardTitle>上线准备</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              4 项中已完成 2
              项。其余由负责人在本周内确认，下周例会上汇报进展和结果。
            </CardDescription>
          </Card>
          <List>
            <Person name="林 晓雯" team="销售部" />
            <Person name="陈 宇" team="研发部" />
            <Person name="王 思远" team="人事部" />
          </List>
        </div>
      </Exchange>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Exchange } from "./ui/exchange";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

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

export function OneView() {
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
          Takes 1.5 s
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          Is there at once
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
              <CardTitle>Getting ready</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              Two of four tasks are done. Their owners check the others this
              week and report on Tuesday.
            </CardDescription>
          </Card>
          <List>
            <Person name="Maya Reed" team="Sales" />
            <Person name="Owen Clarke" team="Engineering" />
            <Person name="Ines Duarte" team="People" />
          </List>
        </div>
      </Exchange>
    </div>
  );
}`},needs:{parts:[`avatar`,`button`,`exchange`],packages:[]},title:e.page,note:e.pageNote,of:V})]})}export{H as default,O as meta};