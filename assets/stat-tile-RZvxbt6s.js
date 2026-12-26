import{$r as e,Gc as t,Kc as n,Ms as r,ci as i,ii as a,mr as o,oi as s,ri as c,uc as l}from"./index-D9v0Er-k.js";import{n as u,t as d}from"./stat-tile-DE9Z3Vw-.js";/* empty css             */var f=n(t(),1),p=l(),m={title:{ja:`数値タイル`,zh:`数据块`,en:`Stat tile`},group:`layout`,order:13},h=s({ja:{figures:`数字のまとまり`,figuresNote:`主役の数字は一つだけです。読み込み中も高さは変わりません。`,month:`今月の利用`,made:`作成した文書`,items:`件`,time:`編集時間`,change:`先月より12%増`,hours:`時間`,cost:`費用`,toggle:`読み込み中を切り替える`},zh:{figures:`一组数字`,figuresNote:`每组只有一个主角，加载时高度不变。`,month:`本月使用情况`,made:`创建的文档`,items:`份`,time:`编辑时长`,change:`比上月多 12%`,hours:`小时`,cost:`费用`,toggle:`切换加载状态`},en:{figures:`A group of figures`,figuresNote:`One figure leads the group, and the height holds while it loads.`,month:`This month`,made:`Documents`,items:`made`,time:`Editing`,change:`12% up`,hours:`hours`,cost:`Cost`,toggle:`Switch loading`}});function g(){let t=i(h),[n,s]=(0,f.useState)(!0);return(0,p.jsx)(o,{title:t.figures,props:[`main`,`long`],note:t.figuresNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

const [loaded, setLoaded] = useState(true);

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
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
      <StatTile
        label="費用"
        value={loaded ? "¥12,400" : undefined}
        long
      />
    </StatGroup>
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setLoaded((now) => !now)}
  >
    読み込み中を切り替える
  </Button>
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

const [loaded, setLoaded] = useState(true);

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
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
      <StatTile
        label="费用"
        value={loaded ? "¥12,400" : undefined}
        long
      />
    </StatGroup>
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setLoaded((now) => !now)}
  >
    切换加载状态
  </Button>
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

const [loaded, setLoaded] = useState(true);

<div>
  <Card style={{ width: "min(100%, 620px)" }}>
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
      <StatTile
        label="Cost"
        value={loaded ? "¥12,400" : undefined}
        long
      />
    </StatGroup>
  </Card>
  <Button
    tone="ghost"
    size="small"
    onClick={() => setLoaded((now) => !now)}
  >
    Switch loading
  </Button>
</div>`},children:(0,p.jsxs)(`div`,{className:`pv-desk`,children:[(0,p.jsxs)(e,{style:{width:`min(100%, 620px)`},children:[(0,p.jsx)(c,{children:(0,p.jsx)(a,{children:t.month})}),(0,p.jsxs)(d,{children:[(0,p.jsx)(u,{label:t.made,value:n?`128`:void 0,unit:t.items,main:!0}),(0,p.jsx)(u,{label:t.time,note:t.change,value:n?`46.5`:void 0,unit:t.hours}),(0,p.jsx)(u,{label:t.cost,value:n?`¥12,400`:void 0,long:!0})]})]}),(0,p.jsx)(r,{tone:`ghost`,size:`small`,onClick:()=>s(e=>!e),children:t.toggle})]})})}export{g as default,m as meta};