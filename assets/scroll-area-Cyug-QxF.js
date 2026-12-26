import{$s as e,Hr as t,Mc as n,Nc as r,Qs as i,Yr as a,Zr as o,_ as s,f as c,h as l,m as u,p as d,s as f,xi as p,xs as m,y as h}from"./index-C9-qxVSJ.js";/* empty css             */var g=r(n(),1),_=e(),v={title:{ja:`スクロール領域`,zh:`滚动区域`,en:`Scroll area`},group:`layout`,order:3},y=a({ja:{fades:`端のぼかしとスクロールバー`,fadesNote:`端のぼかしは最初から見えています。中身はスクロールバーの手前で終わります。`,header:`動かない見出しと横スクロール`,headerNote:`見出しは縦には動かず、横には中身と一緒に動きます。`,p1:`本日の打ち合わせでは、来春の公開に向けた全体の進め方を確認しました。`,p2:`画面の設計は年内に固め、年明けから開発に入ります。`,p3:`問い合わせの窓口は一本化し、返信は一営業日以内を目安とします。`,p4:`費用は月額と初期費用に分け、契約は年度ごとに更新します。`,p5:`移行の対象は直近三年分とし、それより前の記録は別途保管します。`,p6:`利用者向けの説明会を二回開き、録画を後日共有します。`,p7:`公開後の一か月は、毎週木曜日に状況を確認する場を設けます。`,p8:`次回は設計の初稿をもとに、画面ごとの優先順位を決めます。`,d1:`受発注システムの刷新`,d2:`店舗アプリの改修`,d3:`社内ポータルの移行`,d4:`分析基盤の構築`,d5:`予約サイトの多言語化`,d6:`勤怠管理の見直し`,d7:`請求書の電子化`,d8:`在庫連携の自動化`,d9:`会員基盤の統合`,d10:`問い合わせ窓口の一本化`,all:`全文を表示`,three:`3段落だけ表示`,sent:`見積もりを送付済み`,arranging:`日程を調整中`,active:`進行中`,preparing:`準備中`,name:`案件名`,updated:`更新日`,owner:`担当`,progress:`状況`,state:`状態`,day:e=>`12月${e}日`,sales:e=>`営業第${e}部`},zh:{fades:`淡出与滚动条`,fadesNote:`边缘的淡出从第一帧就在，内容在滚动条之前结束。`,header:`固定的标题与横向滚动`,headerNote:`标题在纵向上不动，横向则与内容一起移动。`,p1:`今天的会议确认了明年春季发布的整体推进方式。`,p2:`界面设计年内定稿，年后开始开发。`,p3:`统一咨询窗口，力争一个工作日内回复。`,p4:`费用分为月费和初始费用，合同每年续签。`,p5:`只迁移最近三年的记录，更早的另行保管。`,p6:`面向用户举办两场说明会，之后分享录像。`,p7:`发布后的一个月内，每周四开会检查进展。`,p8:`下次根据设计初稿，确定各界面的优先顺序。`,d1:`订单系统更新`,d2:`门店应用改造`,d3:`内部门户迁移`,d4:`搭建分析平台`,d5:`预约网站多语言化`,d6:`调整考勤管理`,d7:`发票电子化`,d8:`库存对接自动化`,d9:`会员系统整合`,d10:`统一咨询窗口`,all:`显示全文`,three:`只显示 3 段`,sent:`报价已发送`,arranging:`正在协调日程`,active:`进行中`,preparing:`准备中`,name:`项目名称`,updated:`更新日期`,owner:`负责部门`,progress:`进展`,state:`状态`,day:e=>`12 月 ${e} 日`,sales:e=>`销售${[`一`,`二`,`三`][e-1]}部`},en:{fades:`Fades and scrollbar`,fadesNote:`The fades are there from the first frame, and the content ends before the scrollbar.`,header:`Fixed heading, scrolled sideways`,headerNote:`The heading stays put up and down, and moves sideways with the content.`,p1:`Today we went through the whole path to a launch next spring.`,p2:`The design is settled this year, and development begins in January.`,p3:`There will be one address for questions, answered within a working day.`,p4:`The cost is split into a set-up fee and a monthly one, and the contract renews each year.`,p5:`The last three years move over. Older records are kept elsewhere.`,p6:`We hold two briefings for users and share the recordings afterwards.`,p7:`For a month after the launch we meet every Thursday to see how it goes.`,p8:`Next time we rank the screens, based on the first draft.`,d1:`New ordering system`,d2:`Rework of the store app`,d3:`Moving the intranet`,d4:`Building an analytics base`,d5:`Booking site in more languages`,d6:`Review of time tracking`,d7:`Paperless invoices`,d8:`Automatic stock updates`,d9:`One system for members`,d10:`One address for questions`,all:`Show everything`,three:`Show three paragraphs`,sent:`Quote sent`,arranging:`Finding a date`,active:`Active`,preparing:`Preparing`,name:`Project`,updated:`Updated`,owner:`Owner`,progress:`Progress`,state:`State`,day:e=>`${e} Dec`,sales:e=>`Sales team ${e}`}}),b={columns:`minmax(200px, 2fr) 120px 140px 220px 96px`};function x(){let e=o(y),n=[e.p1,e.p2,e.p3,e.p4,e.p5,e.p6,e.p7,e.p8],r=[e.d1,e.d2,e.d3,e.d4,e.d5,e.d6,e.d7,e.d8,e.d9,e.d10],[a,u]=(0,g.useState)(n.length);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(f,{title:e.fades,note:e.fadesNote,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraphs = ["本日の打ち合わせでは、来春の公開に向けた全体の進め方を確認しました。", "画面の設計は年内に固め、年明けから開発に入ります。", "問い合わせの窓口は一本化し、返信は一営業日以内を目安とします。", "費用は月額と初期費用に分け、契約は年度ごとに更新します。", "移行の対象は直近三年分とし、それより前の記録は別途保管します。", "利用者向けの説明会を二回開き、録画を後日共有します。", "公開後の一か月は、毎週木曜日に状況を確認する場を設けます。", "次回は設計の初稿をもとに、画面ごとの優先順位を決めます。"] as const;
const [count, setCount] = useState<number>(paragraphs.length);

<div>
  <div>
    <Card>
      <ScrollArea>
        {paragraphs.slice(0, count).map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
    <Card tone="accent">
      <ScrollArea>
        {paragraphs.map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
  </div>
  <Button
    tone="ghost"
    size="small"
    onClick={() =>
      setCount((now) => (now === 3 ? paragraphs.length : 3))
    }
  >
    {count === 3 ? "全文を表示" : "3段落だけ表示"}
  </Button>
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraphs = ["今天的会议确认了明年春季发布的整体推进方式。", "界面设计年内定稿，年后开始开发。", "统一咨询窗口，力争一个工作日内回复。", "费用分为月费和初始费用，合同每年续签。", "只迁移最近三年的记录，更早的另行保管。", "面向用户举办两场说明会，之后分享录像。", "发布后的一个月内，每周四开会检查进展。", "下次根据设计初稿，确定各界面的优先顺序。"] as const;
const [count, setCount] = useState<number>(paragraphs.length);

<div>
  <div>
    <Card>
      <ScrollArea>
        {paragraphs.slice(0, count).map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
    <Card tone="accent">
      <ScrollArea>
        {paragraphs.map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
  </div>
  <Button
    tone="ghost"
    size="small"
    onClick={() =>
      setCount((now) => (now === 3 ? paragraphs.length : 3))
    }
  >
    {count === 3 ? "显示全文" : "只显示 3 段"}
  </Button>
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraphs = ["Today we went through the whole path to a launch next spring.", "The design is settled this year, and development begins in January.", "There will be one address for questions, answered within a working day.", "The cost is split into a set-up fee and a monthly one, and the contract renews each year.", "The last three years move over. Older records are kept elsewhere.", "We hold two briefings for users and share the recordings afterwards.", "For a month after the launch we meet every Thursday to see how it goes.", "Next time we rank the screens, based on the first draft."] as const;
const [count, setCount] = useState<number>(paragraphs.length);

<div>
  <div>
    <Card>
      <ScrollArea>
        {paragraphs.slice(0, count).map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
    <Card tone="accent">
      <ScrollArea>
        {paragraphs.map((text) => (
          <p key={text}>
            {text}
          </p>
        ))}
      </ScrollArea>
    </Card>
  </div>
  <Button
    tone="ghost"
    size="small"
    onClick={() =>
      setCount((now) => (now === 3 ? paragraphs.length : 3))
    }
  >
    {count === 3 ? "Show everything" : "Show three paragraphs"}
  </Button>
</div>`},children:(0,_.jsxs)(`div`,{className:`pv-desk`,children:[(0,_.jsxs)(`div`,{className:`pv-scroll-pair`,children:[(0,_.jsx)(t,{className:`pv-scroll-card`,children:(0,_.jsx)(p,{children:n.slice(0,a).map(e=>(0,_.jsx)(`p`,{className:`pv-scroll-text`,children:e},e))})}),(0,_.jsx)(t,{tone:`accent`,className:`pv-scroll-card`,children:(0,_.jsx)(p,{children:n.map(e=>(0,_.jsx)(`p`,{className:`pv-scroll-text`,children:e},e))})})]}),(0,_.jsx)(m,{tone:`ghost`,size:`small`,onClick:()=>u(e=>e===3?n.length:3),children:a===3?e.all:e.three})]})}),(0,_.jsx)(f,{title:e.header,props:[`header`,`horizontal`],note:e.headerNote,code:{ja:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  ListRow,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

function Head() {
  return (
    <ListHead {...layout}>
      <span>案件名</span>
      <span>更新日</span>
      <span>担当</span>
      <span>状況</span>
      <span>状態</span>
    </ListHead>
  );
}

const deals = [
  "受発注システムの刷新",
  "店舗アプリの改修",
  "社内ポータルの移行",
  "分析基盤の構築",
  "予約サイトの多言語化",
  "勤怠管理の見直し",
  "請求書の電子化",
  "在庫連携の自動化",
  "会員基盤の統合",
  "問い合わせ窓口の一本化",
] as const;

<div>
  <Card>
    <ScrollArea horizontal header={<Head />}>
      <List divided {...layout}>
        {deals.map((deal, index) => (
          <ListItem key={deal}>
            <ListRow>
              <ListText title={deal} />
              <ListCell>{(day) => \`12\\u6708\${day}\\u65E5\`(index + 3)}</ListCell>
              <ListCell>{(team) => \`\\u55B6\\u696D\\u7B2C\${team}\\u90E8\`((index % 3) + 1)}</ListCell>
              <ListCell>
                {index % 2 === 0 ? "見積もりを送付済み" : "日程を調整中"}
              </ListCell>
              <span>
                <Badge
                  size="row"
                  tone={index % 2 === 0 ? "success" : "neutral"}
                >
                  {index % 2 === 0 ? "進行中" : "準備中"}
                </Badge>
              </span>
            </ListRow>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  </Card>
</div>`,zh:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  ListRow,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

function Head() {
  return (
    <ListHead {...layout}>
      <span>项目名称</span>
      <span>更新日期</span>
      <span>负责部门</span>
      <span>进展</span>
      <span>状态</span>
    </ListHead>
  );
}

const deals = [
  "订单系统更新",
  "门店应用改造",
  "内部门户迁移",
  "搭建分析平台",
  "预约网站多语言化",
  "调整考勤管理",
  "发票电子化",
  "库存对接自动化",
  "会员系统整合",
  "统一咨询窗口",
] as const;

    <div>
      <Card>
        <ScrollArea horizontal header={<Head />}>
          <List divided {...layout}>
            {deals.map((deal, index) => (
              <ListItem key={deal}>
                <ListRow>
                  <ListText title={deal} />
                  <ListCell>{(day) => \`12 \\u6708 \${day} \\u65E5\`(index + 3)}</ListCell>
                  <ListCell>{(team) => \`\\u9500\\u552E\${[
  "\\u4E00",
  "\\u4E8C",
  "\\u4E09"
][team - 1]}\\u90E8\`((index % 3) + 1)}</ListCell>
                  <ListCell>
                    {index % 2 === 0 ? "报价已发送" : "正在协调日程"}
                  </ListCell>
                  <span>
                    <Badge
                      size="row"
                      tone={index % 2 === 0 ? "success" : "neutral"}
                    >
                      {index % 2 === 0 ? "进行中" : "准备中"}
                    </Badge>
                  </span>
                </ListRow>
              </ListItem>
            ))}
          </List>
        </ScrollArea>
      </Card>
    </div>`,en:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  ListRow,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

function Head() {
  return (
    <ListHead {...layout}>
      <span>Project</span>
      <span>Updated</span>
      <span>Owner</span>
      <span>Progress</span>
      <span>State</span>
    </ListHead>
  );
}

const deals = [
  "New ordering system",
  "Rework of the store app",
  "Moving the intranet",
  "Building an analytics base",
  "Booking site in more languages",
  "Review of time tracking",
  "Paperless invoices",
  "Automatic stock updates",
  "One system for members",
  "One address for questions",
] as const;

<div>
  <Card>
    <ScrollArea horizontal header={<Head />}>
      <List divided {...layout}>
        {deals.map((deal, index) => (
          <ListItem key={deal}>
            <ListRow>
              <ListText title={deal} />
              <ListCell>{(day) => \`\${day} Dec\`(index + 3)}</ListCell>
              <ListCell>{(team) => \`Sales team \${team}\`((index % 3) + 1)}</ListCell>
              <ListCell>
                {index % 2 === 0 ? "Quote sent" : "Finding a date"}
              </ListCell>
              <span>
                <Badge
                  size="row"
                  tone={index % 2 === 0 ? "success" : "neutral"}
                >
                  {index % 2 === 0 ? "Active" : "Preparing"}
                </Badge>
              </span>
            </ListRow>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  </Card>
</div>`},children:(0,_.jsx)(`div`,{className:`pv-desk`,children:(0,_.jsx)(t,{className:`pv-scroll-table`,children:(0,_.jsx)(p,{horizontal:!0,header:(0,_.jsx)(S,{}),children:(0,_.jsx)(c,{divided:!0,...b,children:r.map((t,n)=>(0,_.jsx)(l,{children:(0,_.jsxs)(s,{children:[(0,_.jsx)(h,{title:t}),(0,_.jsx)(d,{children:e.day(n+3)}),(0,_.jsx)(d,{children:e.sales(n%3+1)}),(0,_.jsx)(d,{children:n%2==0?e.sent:e.arranging}),(0,_.jsx)(`span`,{children:(0,_.jsx)(i,{size:`row`,tone:n%2==0?`success`:`neutral`,children:n%2==0?e.active:e.preparing})})]})},t))})})})})})]})}function S(){let e=o(y);return(0,_.jsxs)(u,{...b,children:[(0,_.jsx)(`span`,{children:e.name}),(0,_.jsx)(`span`,{children:e.updated}),(0,_.jsx)(`span`,{children:e.owner}),(0,_.jsx)(`span`,{children:e.progress}),(0,_.jsx)(`span`,{children:e.state})]})}export{x as default,v as meta};