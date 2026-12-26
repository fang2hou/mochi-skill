import{Ps as e,Qc as t,Zc as n,ai as r,ci as i,dr as a,fc as o,fr as s,oi as c,ti as l,ui as u}from"./index-C4WDyg1P.js";import{n as d,t as f}from"./stat-tile-CpqgimQZ.js";var p=t(n(),1),m=o(),h={title:{ja:`数値タイル`,zh:`数据块`,en:`Stat tile`},group:`layout`,order:13},g=i({ja:{basic:`基本`,main:`主役の数字`,noted:`補足を添える`,long:`長い値`,loading:`読み込み中`,mainNote:`主役にする数字は、まとまりの中で一つだけです。`,loadingNote:`値がまだないあいだも、高さは変わりません。`,figures:`数字のまとまり`,month:`今月の利用`,made:`作成した文書`,items:`件`,time:`編集時間`,change:`先月より12%増`,hours:`時間`,cost:`費用`,toggle:`読み込み中を切り替える`},zh:{basic:`基本用法`,main:`主要数字`,noted:`附带说明`,long:`较长的值`,loading:`加载中`,mainNote:`每组只让一个数字当主角。`,loadingNote:`数值还没到时，高度也不变。`,figures:`一组数字`,month:`本月使用情况`,made:`创建的文档`,items:`份`,time:`编辑时长`,change:`比上月多 12%`,hours:`小时`,cost:`费用`,toggle:`切换加载状态`},en:{basic:`Basic`,main:`The leading figure`,noted:`With a note`,long:`A long value`,loading:`Loading`,mainNote:`Only one figure leads a group.`,loadingNote:`The height holds while there is no value yet.`,figures:`A group of figures`,month:`This month`,made:`Documents`,items:`made`,time:`Editing`,change:`12% up`,hours:`hours`,cost:`Cost`,toggle:`Switch loading`}});function _(){let e=u(g);return(0,m.jsx)(l,{style:{width:620},children:(0,m.jsxs)(f,{children:[(0,m.jsx)(d,{label:e.made,value:`128`,unit:e.items}),(0,m.jsx)(d,{label:e.time,value:`46.5`,unit:e.hours})]})})}function v(){let e=u(g);return(0,m.jsx)(l,{style:{width:620},children:(0,m.jsxs)(f,{children:[(0,m.jsx)(d,{label:e.made,value:`128`,unit:e.items,main:!0}),(0,m.jsx)(d,{label:e.time,value:`46.5`,unit:e.hours})]})})}function y(){let e=u(g);return(0,m.jsx)(l,{style:{width:620},children:(0,m.jsx)(f,{children:(0,m.jsx)(d,{label:e.time,note:e.change,value:`46.5`,unit:e.hours})})})}function b(){let e=u(g);return(0,m.jsx)(l,{style:{width:620},children:(0,m.jsxs)(f,{children:[(0,m.jsx)(d,{label:e.made,value:`128`,unit:e.items}),(0,m.jsx)(d,{label:e.cost,value:`¥12,400`,long:!0})]})})}function x(){let e=u(g);return(0,m.jsx)(l,{style:{width:620},children:(0,m.jsxs)(f,{children:[(0,m.jsx)(d,{label:e.made,value:void 0,unit:e.items}),(0,m.jsx)(d,{label:e.time,value:void 0,unit:e.hours})]})})}function S(){let t=u(g),[n,i]=(0,p.useState)(!0);return(0,m.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`minmax(0, 1fr)`,justifyItems:`start`,gap:`var(--space-8)`},children:[(0,m.jsxs)(l,{style:{width:620,maxWidth:`100%`},children:[(0,m.jsx)(r,{children:(0,m.jsx)(c,{children:t.month})}),(0,m.jsxs)(f,{children:[(0,m.jsx)(d,{label:t.made,value:n?`128`:void 0,unit:t.items,main:!0}),(0,m.jsx)(d,{label:t.time,note:t.change,value:n?`46.5`:void 0,unit:t.hours}),(0,m.jsx)(d,{label:t.cost,value:n?`¥12,400`:void 0,long:!0})]})]}),(0,m.jsx)(e,{tone:`ghost`,size:`small`,onClick:()=>i(!n),children:t.toggle})]})}function C(){let e=u(g);return(0,m.jsxs)(s,{children:[(0,m.jsx)(a,{id:`basic`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" />
        <StatTile label="編集時間" value="46.5" unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="创建的文档" value="128" unit="份" />
        <StatTile label="编辑时长" value="46.5" unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="made" />
        <StatTile label="Editing" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.basic,ground:`desk`,of:_}),(0,m.jsx)(a,{id:`main`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" main />
        <StatTile label="編集時間" value="46.5" unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="创建的文档" value="128" unit="份" main />
        <StatTile label="编辑时长" value="46.5" unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="made" main />
        <StatTile label="Editing" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.main,note:e.mainNote,ground:`desk`,of:v}),(0,m.jsx)(a,{id:`with-note`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="編集時間"
          note="先月より12%増"
          value="46.5"
          unit="時間"
        />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="编辑时长"
          note="比上月多 12%"
          value="46.5"
          unit="小时"
        />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Editing" note="12% up" value="46.5" unit="hours" />
      </StatGroup>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.noted,ground:`desk`,of:y}),(0,m.jsx)(a,{id:`long-value`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value="128" unit="件" />
        <StatTile label="費用" value="¥12,400" long />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="创建的文档" value="128" unit="份" />
        <StatTile label="费用" value="¥12,400" long />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value="128" unit="made" />
        <StatTile label="Cost" value="¥12,400" long />
      </StatGroup>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.long,ground:`desk`,of:b}),(0,m.jsx)(a,{id:`loading`,code:{ja:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="作成した文書" value={undefined} unit="件" />
        <StatTile label="編集時間" value={undefined} unit="時間" />
      </StatGroup>
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="创建的文档" value={undefined} unit="份" />
        <StatTile label="编辑时长" value={undefined} unit="小时" />
      </StatGroup>
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="Documents" value={undefined} unit="made" />
        <StatTile label="Editing" value={undefined} unit="hours" />
      </StatGroup>
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.loading,note:e.loadingNote,ground:`desk`,of:x}),(0,m.jsx)(a,{id:`month`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>今月の利用</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="作成した文書"
            value={loaded ? "128" : undefined}
            unit="件"
            main
          />
          <StatTile
            label="編集時間"
            note="先月より12%増"
            value={loaded ? "46.5" : undefined}
            unit="時間"
          />
          <StatTile label="費用" value={loaded ? "¥12,400" : undefined} long />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        読み込み中を切り替える
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>本月使用情况</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="创建的文档"
            value={loaded ? "128" : undefined}
            unit="份"
            main
          />
          <StatTile
            label="编辑时长"
            note="比上月多 12%"
            value={loaded ? "46.5" : undefined}
            unit="小时"
          />
          <StatTile label="费用" value={loaded ? "¥12,400" : undefined} long />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        切换加载状态
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>This month</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="Documents"
            value={loaded ? "128" : undefined}
            unit="made"
            main
          />
          <StatTile
            label="Editing"
            note="12% up"
            value={loaded ? "46.5" : undefined}
            unit="hours"
          />
          <StatTile label="Cost" value={loaded ? "¥12,400" : undefined} long />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        Switch loading
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`card`],packages:[]},title:e.figures,ground:`desk`,of:S})]})}export{C as default,h as meta};