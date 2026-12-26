import{Cr as e,Hs as t,Nc as n,Sr as r,b as i,ci as a,d as o,g as s,h as c,l,ll as u,m as d,o as f,oi as p,p as m,ui as h,x as g}from"./index-D_pk6Zef.js";import{t as _}from"./separator-oNJvKs3l.js";var v=n(),y={title:{ja:`並ぶ情報`,zh:`并列信息`,en:`Facts`},group:`display`,order:12},b=p({ja:{basic:`基本`,even:`同じ太さ`,evenNote:`見出しの下の静かな一行では、どれも先に立てません。`,counts:`数を添える`,kindsNote:`点や縦棒は使わず、間隔と文字の太さだけで分けます。`,person:`佐藤 美咲`,team:`企画部`,place:`東京`,meetings:`会議`,hours:`時間`,tasks:`宿題`,compare:`区切りは間隔で`,spaced:`間隔と太さで、どこまでが一つかわかります。`,barred:`情報よりも先に、区切りの線が目に入ります。`,scene:`最近の文書`,rows:[[`来期の事業計画`,`佐藤 美咲`,`12月17日`,`3ページ`],[`顧客アンケートの集計`,`鈴木 健太`,`12月16日`,`12ページ`],[`研修資料`,`高橋 彩`,`12月12日`,`28ページ`]],documents:`文書`,comments:`コメント`,open:`未対応`},zh:{basic:`基本用法`,even:`同样字重`,evenNote:`标题下方那行次要信息，不突出任何一项。`,counts:`带数字`,kindsNote:`不用圆点或竖线，只靠间距和字重区分。`,person:`林晓雯`,team:`策划部`,place:`上海`,meetings:`会议`,hours:`时长`,tasks:`待办`,compare:`用间距分隔`,spaced:`间距和字重已经说明哪里是一项。`,barred:`分隔线比信息本身更显眼。`,scene:`最近的文档`,rows:[[`下一季度业务计划`,`林晓雯`,`12 月 17 日`,`3 页`],[`客户问卷统计`,`陈宇`,`12 月 16 日`,`12 页`],[`培训资料`,`赵一帆`,`12 月 12 日`,`28 页`]],documents:`文档`,comments:`评论`,open:`待处理`},en:{basic:`Basic`,even:`One weight`,evenNote:`In the quiet line below a title, none of them leads.`,counts:`With figures`,kindsNote:`No dots and no bars: space and weight tell them apart.`,person:`Maya Reed`,team:`Planning`,place:`London`,meetings:`Meetings`,hours:`Hours`,tasks:`Follow-ups`,compare:`Space is the separator`,spaced:`Space and weight show where one fact ends.`,barred:`The bars catch the eye before the facts do.`,scene:`Recent documents`,rows:[[`Business plan for next quarter`,`Maya Reed`,`17 Dec`,`3 pages`],[`Results of the customer survey`,`Owen Clarke`,`16 Dec`,`12 pages`],[`Training material`,`Ines Duarte`,`12 Dec`,`28 pages`]],documents:`Documents`,comments:`Comments`,open:`Open`}});function x(){let e=a(b);return(0,v.jsx)(r,{items:[e.person,e.team,e.place]})}function S(){let e=a(b);return(0,v.jsx)(r,{even:!0,items:[e.person,e.team,e.place]})}function C(){let t=a(b);return(0,v.jsx)(e,{items:[[t.meetings,24],[t.hours,18],[t.tasks,5]]})}function w(){let n=a(b),i=n.rows;return(0,v.jsxs)(h,{style:{width:520,padding:`var(--space-4)`},children:[(0,v.jsx)(f,{children:i.map(([e,...n])=>(0,v.jsx)(l,{children:(0,v.jsxs)(o,{render:(0,v.jsx)(`div`,{}),children:[(0,v.jsx)(t,{icon:u,size:20}),(0,v.jsx)(m,{title:e,description:(0,v.jsx)(r,{items:n})})]})},e))}),(0,v.jsx)(e,{items:[[n.documents,3],[n.comments,14],[n.open,2]],style:{display:`block`,padding:`var(--space-5) var(--space-6)`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`}})]})}function T(){let e=a(b);return(0,v.jsxs)(s,{children:[(0,v.jsx)(c,{id:`basic`,code:{ja:`import { Facts } from "./ui/facts";

export function Basic() {
  return <Facts items={["佐藤 美咲", "企画部", "東京"]} />;
}`,zh:`import { Facts } from "./ui/facts";

export function Basic() {
  return <Facts items={["林晓雯", "策划部", "上海"]} />;
}`,en:`import { Facts } from "./ui/facts";

export function Basic() {
  return <Facts items={["Maya Reed", "Planning", "London"]} />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.kindsNote,of:x}),(0,v.jsx)(c,{id:`even`,code:{ja:`import { Facts } from "./ui/facts";

export function Even() {
  return <Facts even items={["佐藤 美咲", "企画部", "東京"]} />;
}`,zh:`import { Facts } from "./ui/facts";

export function Even() {
  return <Facts even items={["林晓雯", "策划部", "上海"]} />;
}`,en:`import { Facts } from "./ui/facts";

export function Even() {
  return <Facts even items={["Maya Reed", "Planning", "London"]} />;
}`},needs:{parts:[],packages:[]},title:e.even,note:e.evenNote,of:S}),(0,v.jsx)(c,{id:`counts`,code:{ja:`import { Tallies } from "./ui/facts";

export function Counts() {
  return (
    <Tallies
      items={[
        ["会議", 24],
        ["時間", 18],
        ["宿題", 5],
      ]}
    />
  );
}`,zh:`import { Tallies } from "./ui/facts";

export function Counts() {
  return (
    <Tallies
      items={[
        ["会议", 24],
        ["时长", 18],
        ["待办", 5],
      ]}
    />
  );
}`,en:`import { Tallies } from "./ui/facts";

export function Counts() {
  return (
    <Tallies
      items={[
        ["Meetings", 24],
        ["Hours", 18],
        ["Follow-ups", 5],
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.counts,of:C}),(0,v.jsx)(c,{id:`in-a-list`,code:{ja:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["来期の事業計画", "佐藤 美咲", "12月17日", "3ページ"],
    ["顧客アンケートの集計", "鈴木 健太", "12月16日", "12ページ"],
    ["研修資料", "高橋 彩", "12月12日", "28ページ"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} size={20} />
              <ListText title={title} description={<Facts items={facts} />} />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <Tallies
        items={[
          ["文書", 3],
          ["コメント", 14],
          ["未対応", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      />
    </Surface>
  );
}`,zh:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["下一季度业务计划", "林晓雯", "12 月 17 日", "3 页"],
    ["客户问卷统计", "陈宇", "12 月 16 日", "12 页"],
    ["培训资料", "赵一帆", "12 月 12 日", "28 页"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} size={20} />
              <ListText title={title} description={<Facts items={facts} />} />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <Tallies
        items={[
          ["文档", 3],
          ["评论", 14],
          ["待处理", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      />
    </Surface>
  );
}`,en:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["Business plan for next quarter", "Maya Reed", "17 Dec", "3 pages"],
    ["Results of the customer survey", "Owen Clarke", "16 Dec", "12 pages"],
    ["Training material", "Ines Duarte", "12 Dec", "28 pages"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} size={20} />
              <ListText title={title} description={<Facts items={facts} />} />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <Tallies
        items={[
          ["Documents", 3],
          ["Comments", 14],
          ["Open", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      />
    </Surface>
  );
}`},needs:{parts:[`icon`,`list`,`surface`],packages:[]},title:e.scene,of:w}),(0,v.jsxs)(d,{title:e.compare,children:[(0,v.jsx)(i,{note:e.spaced,children:(0,v.jsx)(r,{items:[e.person,e.team,e.place]})}),(0,v.jsx)(g,{note:e.barred,children:(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`,height:16,lineHeight:`16px`},children:[e.person,(0,v.jsx)(_,{orientation:`vertical`}),e.team,(0,v.jsx)(_,{orientation:`vertical`}),e.place]})})]})]})}export{T as default,y as meta};