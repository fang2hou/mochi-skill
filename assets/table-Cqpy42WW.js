import{$r as e,C as t,D as n,E as r,Kr as i,Qi as a,S as o,T as s,Xr as c,Zr as l,b as u,rc as d,s as f,ti as p,w as m,x as h}from"./index-Ceqs20oN.js";/* empty css             */var g=d(),_={title:{ja:`テーブル`,zh:`表格`,en:`Table`},group:`layout`,order:8},v=e({ja:{figures:`数字の表`,figuresNote:`桁をそろえて右に寄せ、合計は最後の行に置きます。`,loading:`読み込み中`,loadingNote:`列の幅は中身で変わらないので、データが届いても動きません。`,usage:`月別の利用状況`,tax:`消費税を含みます`,oct:`10月`,nov:`11月`,dec:`12月`,total:`合計`,month:`月`,times:`回数`,minutes:`時間（分）`,cost:`費用`},zh:{figures:`数字`,figuresNote:`数字右对齐，逐位对应，合计放在表尾。`,loading:`加载中`,loadingNote:`列宽不随内容改变，数据到来时不会跳动。`,usage:`每月使用情况`,tax:`含消费税`,oct:`10 月`,nov:`11 月`,dec:`12 月`,total:`合计`,month:`月份`,times:`次数`,minutes:`时长（分钟）`,cost:`费用`},en:{figures:`Figures`,figuresNote:`Figures line up digit under digit, and the total comes last.`,loading:`Loading`,loadingNote:`The columns keep their width whatever they hold, so nothing jumps when the data arrives.`,usage:`Usage by month`,tax:`Tax included`,oct:`Oct`,nov:`Nov`,dec:`Dec`,total:`Total`,month:`Month`,times:`Meetings`,minutes:`Minutes`,cost:`Cost`}});function y(){let e=p(v),r=[[e.oct,`42`,`1,860`,`¥12,400`],[e.nov,`51`,`2,240`,`¥14,900`],[e.dec,`38`,`1,705`,`¥11,350`]];return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(f,{title:e.figures,props:[`numeric`],note:e.figuresNote,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>月</TableHead>
          <TableHead numeric>回数</TableHead>
          <TableHead numeric>時間（分）</TableHead>
          <TableHead numeric>費用</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["10月", "42", "1,860", "¥12,400"],
  ["11月", "51", "2,240", "¥14,900"],
  ["12月", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <CardHeader>
      <CardTitle>月別の利用状況</CardTitle>
    </CardHeader>
    <Table fixed>
      <TableCaption>消費税を含みます</TableCaption>
      <Heads />
      <TableBody>
        {months.map(([month, count, minutes, cost], index) => (
          <TableRow key={month} highlighted={index === 2}>
            <TableHead scope="row">{month}</TableHead>
            <TableCell numeric>{count}</TableCell>
            <TableCell numeric>{minutes}</TableCell>
            <TableCell numeric>{cost}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">合計</TableHead>
          <TableCell numeric>131</TableCell>
          <TableCell numeric>5,805</TableCell>
          <TableCell numeric>¥38,650</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </Card>
</div>`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>月份</TableHead>
          <TableHead numeric>次数</TableHead>
          <TableHead numeric>时长（分钟）</TableHead>
          <TableHead numeric>费用</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["10 月", "42", "1,860", "¥12,400"],
  ["11 月", "51", "2,240", "¥14,900"],
  ["12 月", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <CardHeader>
      <CardTitle>每月使用情况</CardTitle>
    </CardHeader>
    <Table fixed>
      <TableCaption>含消费税</TableCaption>
      <Heads />
      <TableBody>
        {months.map(([month, count, minutes, cost], index) => (
          <TableRow key={month} highlighted={index === 2}>
            <TableHead scope="row">{month}</TableHead>
            <TableCell numeric>{count}</TableCell>
            <TableCell numeric>{minutes}</TableCell>
            <TableCell numeric>{cost}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">合计</TableHead>
          <TableCell numeric>131</TableCell>
          <TableCell numeric>5,805</TableCell>
          <TableCell numeric>¥38,650</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </Card>
</div>`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>Month</TableHead>
          <TableHead numeric>Meetings</TableHead>
          <TableHead numeric>Minutes</TableHead>
          <TableHead numeric>Cost</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["Oct", "42", "1,860", "¥12,400"],
  ["Nov", "51", "2,240", "¥14,900"],
  ["Dec", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <CardHeader>
      <CardTitle>Usage by month</CardTitle>
    </CardHeader>
    <Table fixed>
      <TableCaption>Tax included</TableCaption>
      <Heads />
      <TableBody>
        {months.map(([month, count, minutes, cost], index) => (
          <TableRow key={month} highlighted={index === 2}>
            <TableHead scope="row">{month}</TableHead>
            <TableCell numeric>{count}</TableCell>
            <TableCell numeric>{minutes}</TableCell>
            <TableCell numeric>{cost}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">Total</TableHead>
          <TableCell numeric>131</TableCell>
          <TableCell numeric>5,805</TableCell>
          <TableCell numeric>¥38,650</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  </Card>
</div>`},children:(0,g.jsx)(`div`,{className:`pv-desk`,children:(0,g.jsxs)(i,{style:{width:`min(100%, 620px)`},children:[(0,g.jsx)(c,{children:(0,g.jsx)(l,{children:e.usage})}),(0,g.jsxs)(u,{fixed:!0,children:[(0,g.jsx)(o,{children:e.tax}),(0,g.jsx)(b,{}),(0,g.jsx)(h,{children:r.map(([e,r,i,a],o)=>(0,g.jsxs)(n,{highlighted:o===2,children:[(0,g.jsx)(s,{scope:`row`,children:e}),(0,g.jsx)(t,{numeric:!0,children:r}),(0,g.jsx)(t,{numeric:!0,children:i}),(0,g.jsx)(t,{numeric:!0,children:a})]},e))}),(0,g.jsx)(m,{children:(0,g.jsxs)(n,{children:[(0,g.jsx)(s,{scope:`row`,children:e.total}),(0,g.jsx)(t,{numeric:!0,children:`131`}),(0,g.jsx)(t,{numeric:!0,children:`5,805`}),(0,g.jsx)(t,{numeric:!0,children:`¥38,650`})]})})]})]})})}),(0,g.jsx)(f,{title:e.loading,props:[`fixed`],note:e.loadingNote,code:{ja:`import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>月</TableHead>
          <TableHead numeric>回数</TableHead>
          <TableHead numeric>時間（分）</TableHead>
          <TableHead numeric>費用</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["10月", "42", "1,860", "¥12,400"],
  ["11月", "51", "2,240", "¥14,900"],
  ["12月", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <Table fixed aria-busy>
      <Heads />
      <TableBody>
        {months.map(([month]) => (
          <TableRow key={month}>
            <TableHead scope="row">
              <Skeleton width={40} />
            </TableHead>
            <TableCell numeric>
              <Skeleton width={32} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={48} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={64} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Card>
</div>`,zh:`import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>月份</TableHead>
          <TableHead numeric>次数</TableHead>
          <TableHead numeric>时长（分钟）</TableHead>
          <TableHead numeric>费用</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["10 月", "42", "1,860", "¥12,400"],
  ["11 月", "51", "2,240", "¥14,900"],
  ["12 月", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <Table fixed aria-busy>
      <Heads />
      <TableBody>
        {months.map(([month]) => (
          <TableRow key={month}>
            <TableHead scope="row">
              <Skeleton width={40} />
            </TableHead>
            <TableCell numeric>
              <Skeleton width={32} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={48} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={64} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Card>
</div>`,en:`import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

function Heads() {
  return (
    <>
      <colgroup>
        <col style={{ width: "22%" }} />
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>Month</TableHead>
          <TableHead numeric>Meetings</TableHead>
          <TableHead numeric>Minutes</TableHead>
          <TableHead numeric>Cost</TableHead>
        </TableRow>
      </TableHeader>
    </>
  );
}

const months = [
  ["Oct", "42", "1,860", "¥12,400"],
  ["Nov", "51", "2,240", "¥14,900"],
  ["Dec", "38", "1,705", "¥11,350"],
] as const;

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
    <Table fixed aria-busy>
      <Heads />
      <TableBody>
        {months.map(([month]) => (
          <TableRow key={month}>
            <TableHead scope="row">
              <Skeleton width={40} />
            </TableHead>
            <TableCell numeric>
              <Skeleton width={32} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={48} />
            </TableCell>
            <TableCell numeric>
              <Skeleton width={64} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Card>
</div>`},children:(0,g.jsx)(`div`,{className:`pv-desk`,children:(0,g.jsx)(i,{style:{width:`min(100%, 620px)`},children:(0,g.jsxs)(u,{fixed:!0,"aria-busy":!0,children:[(0,g.jsx)(b,{}),(0,g.jsx)(h,{children:r.map(([e])=>(0,g.jsxs)(n,{children:[(0,g.jsx)(s,{scope:`row`,children:(0,g.jsx)(a,{width:40})}),(0,g.jsx)(t,{numeric:!0,children:(0,g.jsx)(a,{width:32})}),(0,g.jsx)(t,{numeric:!0,children:(0,g.jsx)(a,{width:48})}),(0,g.jsx)(t,{numeric:!0,children:(0,g.jsx)(a,{width:64})})]},e))})]})})})})]})}function b(){let e=p(v);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`colgroup`,{children:(0,g.jsx)(`col`,{style:{width:`22%`}})}),(0,g.jsx)(r,{children:(0,g.jsxs)(n,{children:[(0,g.jsx)(s,{children:e.month}),(0,g.jsx)(s,{numeric:!0,children:e.times}),(0,g.jsx)(s,{numeric:!0,children:e.minutes}),(0,g.jsx)(s,{numeric:!0,children:e.cost})]})})]})}export{y as default,_ as meta};