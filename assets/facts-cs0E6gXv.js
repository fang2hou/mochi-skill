import{Dc as e,_ as t,a as n,br as r,f as i,h as a,hs as o,i as s,ii as c,ni as l,o as u,oc as d,oi as f,r as p,s as m,y as h,yr as g}from"./index-DhEqkKWZ.js";import{t as _}from"./separator-B_O-mgMP.js";var v=d(),y={title:{ja:`並ぶ情報`,zh:`并列信息`,en:`Facts`},group:`display`,order:12},b=l({ja:{kinds:`二つの並べ方`,kindsNote:`点や縦棒は使わず、間隔と文字の太さだけで分けます。`,person:`佐藤 美咲`,team:`企画部`,place:`東京`,meetings:`会議`,hours:`時間`,tasks:`宿題`,compare:`区切りは間隔で`,spaced:`間隔と太さで、どこまでが一つかわかります。`,barred:`情報よりも先に、区切りの線が目に入ります。`,scene:`最近の文書`,rows:[[`来期の事業計画`,`佐藤 美咲`,`12月17日`,`3ページ`],[`顧客アンケートの集計`,`鈴木 健太`,`12月16日`,`12ページ`],[`研修資料`,`高橋 彩`,`12月12日`,`28ページ`]],documents:`文書`,comments:`コメント`,open:`未対応`},zh:{kinds:`两种并列方式`,kindsNote:`不用圆点或竖线，只靠间距和字重区分。`,person:`林晓雯`,team:`策划部`,place:`上海`,meetings:`会议`,hours:`时长`,tasks:`待办`,compare:`用间距分隔`,spaced:`间距和字重已经说明哪里是一项。`,barred:`分隔线比信息本身更显眼。`,scene:`最近的文档`,rows:[[`下一季度业务计划`,`林晓雯`,`12 月 17 日`,`3 页`],[`客户问卷统计`,`陈宇`,`12 月 16 日`,`12 页`],[`培训资料`,`赵一帆`,`12 月 12 日`,`28 页`]],documents:`文档`,comments:`评论`,open:`待处理`},en:{kinds:`Two kinds`,kindsNote:`No dots and no bars: space and weight tell them apart.`,person:`Maya Reed`,team:`Planning`,place:`London`,meetings:`Meetings`,hours:`Hours`,tasks:`Follow-ups`,compare:`Space is the separator`,spaced:`Space and weight show where one fact ends.`,barred:`The bars catch the eye before the facts do.`,scene:`Recent documents`,rows:[[`Business plan for next quarter`,`Maya Reed`,`17 Dec`,`3 pages`],[`Results of the customer survey`,`Owen Clarke`,`16 Dec`,`12 pages`],[`Training material`,`Ines Duarte`,`12 Dec`,`28 pages`]],documents:`Documents`,comments:`Comments`,open:`Open`}});function x(){let l=c(b);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(m,{title:l.kinds,note:l.kindsNote,code:{ja:`import { Facts, Tallies } from "./ui/facts";

<Facts items={["佐藤 美咲", "企画部", "東京"]} />

<Tallies
  items={[
    ["会議", 24],
    ["時間", 18],
    ["宿題", 5],
  ]}
/>`,zh:`import { Facts, Tallies } from "./ui/facts";

<Facts items={["林晓雯", "策划部", "上海"]} />

<Tallies
  items={[
    ["会议", 24],
    ["时长", 18],
    ["待办", 5],
  ]}
/>`,en:`import { Facts, Tallies } from "./ui/facts";

<Facts items={["Maya Reed", "Planning", "London"]} />

<Tallies
  items={[
    ["Meetings", 24],
    ["Hours", 18],
    ["Follow-ups", 5],
  ]}
/>`},children:[(0,v.jsx)(u,{name:`Facts`,children:(0,v.jsx)(g,{items:[l.person,l.team,l.place]})}),(0,v.jsx)(u,{name:`Tallies`,children:(0,v.jsx)(r,{items:[[l.meetings,24],[l.hours,18],[l.tasks,5]]})})]}),(0,v.jsx)(m,{title:l.compare,code:{ja:`import { Facts } from "./ui/facts";
import { Separator } from "./ui/separator";

<Facts items={["佐藤 美咲", "企画部", "東京"]} />

<div>
  佐藤 美咲
  <Separator orientation="vertical" />
  企画部
  <Separator orientation="vertical" />
  東京
</div>`,zh:`import { Facts } from "./ui/facts";
import { Separator } from "./ui/separator";

<Facts items={["林晓雯", "策划部", "上海"]} />

<div>
  林晓雯
  <Separator orientation="vertical" />
  策划部
  <Separator orientation="vertical" />
  上海
</div>`,en:`import { Facts } from "./ui/facts";
import { Separator } from "./ui/separator";

<Facts items={["Maya Reed", "Planning", "London"]} />

<div>
  Maya Reed
  <Separator orientation="vertical" />
  Planning
  <Separator orientation="vertical" />
  London
</div>`},children:(0,v.jsxs)(p,{children:[(0,v.jsx)(s,{note:l.spaced,children:(0,v.jsx)(g,{items:[l.person,l.team,l.place]})}),(0,v.jsx)(n,{note:l.barred,children:(0,v.jsxs)(`div`,{className:`pv-facts-barred`,children:[l.person,(0,v.jsx)(_,{orientation:`vertical`}),l.team,(0,v.jsx)(_,{orientation:`vertical`}),l.place]})})]})}),(0,v.jsx)(m,{title:l.scene,code:{ja:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

<Surface>
  <List>
    {function map() { [native code] }(([title, ...facts]) => (
      <ListItem key={title}>
        <ListRow render={<div />}>
          <Icon icon={FileText} size={20} />
          <ListText
            title={title}
            description={<Facts items={facts} />}
          />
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
  />
</Surface>`,zh:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

<Surface>
  <List>
    {function map() { [native code] }(([title, ...facts]) => (
      <ListItem key={title}>
        <ListRow render={<div />}>
          <Icon icon={FileText} size={20} />
          <ListText
            title={title}
            description={<Facts items={facts} />}
          />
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
  />
</Surface>`,en:`import { FileText } from "lucide-react";
import { Facts, Tallies } from "./ui/facts";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

<Surface>
  <List>
    {function map() { [native code] }(([title, ...facts]) => (
      <ListItem key={title}>
        <ListRow render={<div />}>
          <Icon icon={FileText} size={20} />
          <ListText
            title={title}
            description={<Facts items={facts} />}
          />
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
  />
</Surface>`},children:(0,v.jsxs)(f,{className:`pv-facts-panel`,children:[(0,v.jsx)(i,{children:l.rows.map(([n,...r])=>(0,v.jsx)(a,{children:(0,v.jsxs)(t,{render:(0,v.jsx)(`div`,{}),children:[(0,v.jsx)(o,{icon:e,size:20}),(0,v.jsx)(h,{title:n,description:(0,v.jsx)(g,{items:r})})]})},n))}),(0,v.jsx)(r,{className:`pv-facts-foot`,items:[[l.documents,3],[l.comments,14],[l.open,2]]})]})})]})}export{x as default,y as meta};