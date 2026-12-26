import{$r as e,Oi as t,Os as n,Pc as r,Qr as i,Xr as a,Yr as o,Zr as s,_ as c,ac as l,ei as u,f as d,h as f,hs as p,ii as m,ks as h,ni as g,oc as _,p as v,s as y,y as b}from"./index-DhEqkKWZ.js";import{t as x}from"./pencil-Cy2RMyZF.js";import{t as S}from"./plus-CpgvlM3S.js";/* empty css             */var C=_(),w={title:{ja:`カード`,zh:`卡片`,en:`Card`},group:`layout`,order:2},T=g({ja:{sizes:`サイズ`,sizesNote:`large は余白と見出しが一回り大きくなります。`,minutesTitle:`議事録`,shared:`共有中`,updated:`12月17日に更新`,rename:`名前を編集`,minutesText:`決定事項3件と宿題5件をまとめました。参加者は編集できます。`,notices:`通知の設定`,noticesText:`受け取る内容はいつでも変更できます`,digest:`毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。`,later:`あとで`,accept:`受け取る`,tones:`色調`,nextQuestion:`次に聞くこと`,skip:`スキップ`,checked:`確認済み`,question:`契約の開始日はいつを想定されていますか。`,open:`未対応の確認`,mismatch:`見積もりの有効期限が、先方の回答と食い違っています。`,scene:`議題の一覧`,sceneNote:`見出しは動かず、一覧だけがカードの中でスクロールします。スクロールバーはカードの余白に収まります。`,agendaTitle:`議題`,addItem:`議題を追加`,count:e=>`${e}件`,minutes:e=>`${e}分`,i1:`前回の宿題の確認`,i2:`導入スケジュールのすり合わせ`,i3:`費用と契約形態`,i4:`運用体制と問い合わせ窓口`,i5:`セキュリティ要件の回答`,i6:`次回の日程`,sato:`佐藤`,suzuki:`鈴木`,tanaka:`田中`,takahashi:`高橋`,ito:`伊藤`},zh:{sizes:`尺寸`,sizesNote:`large 的内边距和标题都大一号。`,minutesTitle:`会议纪要`,shared:`已共享`,updated:`12 月 17 日更新`,rename:`编辑名称`,minutesText:`汇总了 3 项决定和 5 项待办，参会人可以编辑。`,notices:`通知设置`,noticesText:`接收内容随时可以更改`,digest:`每天早上 9 点，汇总当天日程和临近截止的待办通知你。`,later:`以后再说`,accept:`接收`,tones:`色调`,nextQuestion:`接下来要问`,skip:`跳过`,checked:`已确认`,question:`您希望合同从哪天开始？`,open:`待处理的确认`,mismatch:`报价的有效期与对方的答复不一致。`,scene:`议题列表`,sceneNote:`标题留在原处，只有列表在卡片里滚动，滚动条落在卡片的内边距里。`,agendaTitle:`议题`,addItem:`添加议题`,count:e=>`${e} 项`,minutes:e=>`${e} 分钟`,i1:`确认上次的待办`,i2:`对齐上线日程`,i3:`费用与合同形式`,i4:`运营分工与咨询窗口`,i5:`答复安全要求`,i6:`下次会议的日期`,sato:`林晓雯`,suzuki:`陈宇`,tanaka:`王思远`,takahashi:`赵一帆`,ito:`周可欣`},en:{sizes:`Sizes`,sizesNote:`The large one has more padding and a larger title.`,minutesTitle:`Minutes`,shared:`Shared`,updated:`Updated 17 December`,rename:`Rename`,minutesText:`Three decisions and five follow-ups. Everyone who attended can edit.`,notices:`Notifications`,noticesText:`Change what you receive at any time`,digest:`Every morning at nine, the day’s meetings and whatever is due soon.`,later:`Later`,accept:`Turn on`,tones:`Tones`,nextQuestion:`Ask next`,skip:`Skip`,checked:`Asked`,question:`When would you like the contract to start?`,open:`Still open`,mismatch:`The quote expires on another day than the customer wrote.`,scene:`An agenda`,sceneNote:`The title stays while the list scrolls in the card, with the scrollbar in the card’s padding.`,agendaTitle:`Agenda`,addItem:`Add an item`,count:e=>`${e} items`,minutes:e=>`${e} min`,i1:`Follow-ups from last time`,i2:`Agree on the launch schedule`,i3:`Cost and type of contract`,i4:`Support and who to contact`,i5:`Answers on security`,i6:`Date of the next meeting`,sato:`Maya`,suzuki:`Owen`,tanaka:`Theo`,takahashi:`Ines`,ito:`Ruth`}});function E(){let g=m(T),_=[[g.i1,g.sato,10],[g.i2,g.suzuki,20],[g.i3,g.tanaka,15],[g.i4,g.takahashi,15],[g.i5,g.ito,10],[g.i6,g.sato,5]];return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(y,{title:g.sizes,props:[`size`],note:g.sizesNote,code:{ja:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">共有中</Badge>}>
          議事録
        </CardTitle>
        <CardDescription>12月17日に更新</CardDescription>
        <CardActions>
          <IconButton label="名前を編集" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      決定事項3件と宿題5件をまとめました。参加者は編集できます。
    </Card>
    <Card size="large">
      <CardHeader>
        <CardTitle>通知の設定</CardTitle>
        <CardDescription>受け取る内容はいつでも変更できます</CardDescription>
      </CardHeader>
      毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。
      <CardFooter>
        <Button tone="ghost">あとで</Button>
        <Button tone="primary">受け取る</Button>
      </CardFooter>
    </Card>
  </div>
</div>`,zh:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">已共享</Badge>}>
          会议纪要
        </CardTitle>
        <CardDescription>12 月 17 日更新</CardDescription>
        <CardActions>
          <IconButton label="编辑名称" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      汇总了 3 项决定和 5 项待办，参会人可以编辑。
    </Card>
    <Card size="large">
      <CardHeader>
        <CardTitle>通知设置</CardTitle>
        <CardDescription>接收内容随时可以更改</CardDescription>
      </CardHeader>
      每天早上 9 点，汇总当天日程和临近截止的待办通知你。
      <CardFooter>
        <Button tone="ghost">以后再说</Button>
        <Button tone="primary">接收</Button>
      </CardFooter>
    </Card>
  </div>
</div>`,en:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">Shared</Badge>}>
          Minutes
        </CardTitle>
        <CardDescription>Updated 17 December</CardDescription>
        <CardActions>
          <IconButton label="Rename" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      Three decisions and five follow-ups. Everyone who attended can edit.
    </Card>
    <Card size="large">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Change what you receive at any time</CardDescription>
      </CardHeader>
      Every morning at nine, the day’s meetings and whatever is due soon.
      <CardFooter>
        <Button tone="ghost">Later</Button>
        <Button tone="primary">Turn on</Button>
      </CardFooter>
    </Card>
  </div>
</div>`},children:(0,C.jsx)(`div`,{className:`pv-desk`,children:(0,C.jsxs)(`div`,{className:`pv-card-pair`,children:[(0,C.jsxs)(o,{children:[(0,C.jsxs)(e,{children:[(0,C.jsx)(u,{trailing:(0,C.jsx)(l,{tone:`success`,children:g.shared}),children:g.minutesTitle}),(0,C.jsx)(s,{children:g.updated}),(0,C.jsx)(a,{children:(0,C.jsx)(h,{label:g.rename,tone:`plain`,size:`small`,children:(0,C.jsx)(p,{icon:x})})})]}),g.minutesText]}),(0,C.jsxs)(o,{size:`large`,children:[(0,C.jsxs)(e,{children:[(0,C.jsx)(u,{children:g.notices}),(0,C.jsx)(s,{children:g.noticesText})]}),g.digest,(0,C.jsxs)(i,{children:[(0,C.jsx)(n,{tone:`ghost`,children:g.later}),(0,C.jsx)(n,{tone:`primary`,children:g.accept})]})]})]})})}),(0,C.jsx)(y,{title:g.tones,props:[`tone`,`outlined`],code:{ja:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card tone="accent" outlined>
      <CardHeader>
        <CardTitle>次に聞くこと</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            スキップ
          </Button>
          <Button
            tone="primary"
            size="small"
            leading={<Icon icon={Check} />}
          >
            確認済み
          </Button>
        </CardActions>
      </CardHeader>
      契約の開始日はいつを想定されていますか。
    </Card>
    <Card tone="danger" outlined>
      <CardHeader>
        <CardTitle>未対応の確認</CardTitle>
      </CardHeader>
      見積もりの有効期限が、先方の回答と食い違っています。
    </Card>
  </div>
</div>`,zh:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card tone="accent" outlined>
      <CardHeader>
        <CardTitle>接下来要问</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            跳过
          </Button>
          <Button
            tone="primary"
            size="small"
            leading={<Icon icon={Check} />}
          >
            已确认
          </Button>
        </CardActions>
      </CardHeader>
      您希望合同从哪天开始？
    </Card>
    <Card tone="danger" outlined>
      <CardHeader>
        <CardTitle>待处理的确认</CardTitle>
      </CardHeader>
      报价的有效期与对方的答复不一致。
    </Card>
  </div>
</div>`,en:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card tone="accent" outlined>
      <CardHeader>
        <CardTitle>Ask next</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            Skip
          </Button>
          <Button
            tone="primary"
            size="small"
            leading={<Icon icon={Check} />}
          >
            Asked
          </Button>
        </CardActions>
      </CardHeader>
      When would you like the contract to start?
    </Card>
    <Card tone="danger" outlined>
      <CardHeader>
        <CardTitle>Still open</CardTitle>
      </CardHeader>
      The quote expires on another day than the customer wrote.
    </Card>
  </div>
</div>`},children:(0,C.jsx)(`div`,{className:`pv-desk`,children:(0,C.jsxs)(`div`,{className:`pv-card-pair`,children:[(0,C.jsxs)(o,{tone:`accent`,outlined:!0,children:[(0,C.jsxs)(e,{children:[(0,C.jsx)(u,{children:g.nextQuestion}),(0,C.jsxs)(a,{children:[(0,C.jsx)(n,{tone:`surface`,size:`small`,children:g.skip}),(0,C.jsx)(n,{tone:`primary`,size:`small`,leading:(0,C.jsx)(p,{icon:r}),children:g.checked})]})]}),g.question]}),(0,C.jsxs)(o,{tone:`danger`,outlined:!0,children:[(0,C.jsx)(e,{children:(0,C.jsx)(u,{children:g.open})}),g.mismatch]})]})})}),(0,C.jsx)(y,{title:g.scene,note:g.sceneNote,code:{ja:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const agenda = [
  ["前回の宿題の確認", "佐藤", 10],
  ["導入スケジュールのすり合わせ", "鈴木", 20],
  ["費用と契約形態", "田中", 15],
  ["運用体制と問い合わせ窓口", "高橋", 15],
  ["セキュリティ要件の回答", "伊藤", 10],
  ["次回の日程", "佐藤", 5],
] as const;

<div>
  <Card>
    <CardHeader>
      <CardTitle
        trailing={
          <Badge className="ui-tabular">{(count) => \`\${count}\\u4EF6\`(agenda.length)}</Badge>
        }
      >
        議題
      </CardTitle>
      <CardActions>
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Plus} />}
        >
          議題を追加
        </Button>
      </CardActions>
    </CardHeader>
    <ScrollArea>
      <List size="compact" columns="minmax(0, 1fr) 64px 56px">
        {agenda.map(([title, person, length]) => (
          <ListItem key={title}>
            <ListRow>
              <ListText title={title} />
              <ListCell>{person}</ListCell>
              <ListCell className="ui-tabular">
                {(count) => \`\${count}\\u5206\`(length)}
              </ListCell>
            </ListRow>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  </Card>
</div>`,zh:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const agenda = [
  ["确认上次的待办", "林晓雯", 10],
  ["对齐上线日程", "陈宇", 20],
  ["费用与合同形式", "王思远", 15],
  ["运营分工与咨询窗口", "赵一帆", 15],
  ["答复安全要求", "周可欣", 10],
  ["下次会议的日期", "林晓雯", 5],
] as const;

<div>
  <Card>
    <CardHeader>
      <CardTitle
        trailing={
          <Badge className="ui-tabular">{(count) => \`\${count} \\u9879\`(agenda.length)}</Badge>
        }
      >
        议题
      </CardTitle>
      <CardActions>
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Plus} />}
        >
          添加议题
        </Button>
      </CardActions>
    </CardHeader>
    <ScrollArea>
      <List size="compact" columns="minmax(0, 1fr) 64px 56px">
        {agenda.map(([title, person, length]) => (
          <ListItem key={title}>
            <ListRow>
              <ListText title={title} />
              <ListCell>{person}</ListCell>
              <ListCell className="ui-tabular">
                {(count) => \`\${count} \\u5206\\u949F\`(length)}
              </ListCell>
            </ListRow>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  </Card>
</div>`,en:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const agenda = [
  ["Follow-ups from last time", "Maya", 10],
  ["Agree on the launch schedule", "Owen", 20],
  ["Cost and type of contract", "Theo", 15],
  ["Support and who to contact", "Ines", 15],
  ["Answers on security", "Ruth", 10],
  ["Date of the next meeting", "Maya", 5],
] as const;

<div>
  <Card>
    <CardHeader>
      <CardTitle
        trailing={
          <Badge className="ui-tabular">{(count) => \`\${count} items\`(agenda.length)}</Badge>
        }
      >
        Agenda
      </CardTitle>
      <CardActions>
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Plus} />}
        >
          Add an item
        </Button>
      </CardActions>
    </CardHeader>
    <ScrollArea>
      <List size="compact" columns="minmax(0, 1fr) 64px 56px">
        {agenda.map(([title, person, length]) => (
          <ListItem key={title}>
            <ListRow>
              <ListText title={title} />
              <ListCell>{person}</ListCell>
              <ListCell className="ui-tabular">
                {(count) => \`\${count} min\`(length)}
              </ListCell>
            </ListRow>
          </ListItem>
        ))}
      </List>
    </ScrollArea>
  </Card>
</div>`},children:(0,C.jsx)(`div`,{className:`pv-desk`,children:(0,C.jsxs)(o,{className:`pv-card-scroll`,children:[(0,C.jsxs)(e,{children:[(0,C.jsx)(u,{trailing:(0,C.jsx)(l,{className:`ui-tabular`,children:g.count(_.length)}),children:g.agendaTitle}),(0,C.jsx)(a,{children:(0,C.jsx)(n,{tone:`secondary`,size:`small`,leading:(0,C.jsx)(p,{icon:S}),children:g.addItem})})]}),(0,C.jsx)(t,{children:(0,C.jsx)(d,{size:`compact`,columns:`minmax(0, 1fr) 64px 56px`,children:_.map(([e,t,n])=>(0,C.jsx)(f,{children:(0,C.jsxs)(c,{children:[(0,C.jsx)(b,{title:e}),(0,C.jsx)(v,{children:t}),(0,C.jsx)(v,{className:`ui-tabular`,children:g.minutes(n)})]})},e))})})]})})})]})}export{E as default,w as meta};