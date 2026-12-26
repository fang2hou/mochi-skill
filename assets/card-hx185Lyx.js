import{Fs as e,Gc as t,Pi as n,Ps as r,a as i,ai as a,ci as o,d as s,dc as c,dr as l,fc as u,fr as d,i as f,ii as p,l as m,ni as h,oi as g,pr as _,ri as v,s as y,ti as b,ui as x,xs as S}from"./index-C4WDyg1P.js";import{t as C}from"./pencil-DLz0YDiz.js";import{t as w}from"./plus-DwWad40m.js";var T=u(),E={title:{ja:`カード`,zh:`卡片`,en:`Card`},group:`layout`,order:2},D=o({ja:{basic:`基本`,actions:`見出しに操作`,footer:`下の操作`,accent:`次の一手を示す`,danger:`問題を知らせる`,sizes:`サイズ`,sizesNote:`large は余白と見出しが一回り大きくなります。`,minutesTitle:`議事録`,shared:`共有中`,updated:`12月17日に更新`,rename:`名前を編集`,minutesText:`決定事項3件と宿題5件をまとめました。参加者は編集できます。`,notices:`通知の設定`,noticesText:`受け取る内容はいつでも変更できます`,digest:`毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。`,later:`あとで`,accept:`受け取る`,nextQuestion:`次に聞くこと`,skip:`スキップ`,checked:`確認済み`,question:`契約の開始日はいつを想定されていますか。`,open:`未対応の確認`,mismatch:`見積もりの有効期限が、先方の回答と食い違っています。`,scene:`議題の一覧`,sceneNote:`見出しは動かず、一覧だけがカードの中でスクロールします。スクロールバーはカードの余白に収まります。`,agendaTitle:`議題`,addItem:`議題を追加`,count:e=>`${e}件`,minutes:e=>`${e}分`,i1:`前回の宿題の確認`,i2:`導入スケジュールのすり合わせ`,i3:`費用と契約形態`,i4:`運用体制と問い合わせ窓口`,i5:`セキュリティ要件の回答`,i6:`次回の日程`,sato:`佐藤`,suzuki:`鈴木`,tanaka:`田中`,takahashi:`高橋`,ito:`伊藤`},zh:{basic:`基本用法`,actions:`标题旁的操作`,footer:`底部操作`,accent:`提示下一步`,danger:`指出问题`,sizes:`尺寸`,sizesNote:`large 的内边距和标题都大一号。`,minutesTitle:`会议纪要`,shared:`已共享`,updated:`12 月 17 日更新`,rename:`编辑名称`,minutesText:`汇总了 3 项决定和 5 项待办，参会人可以编辑。`,notices:`通知设置`,noticesText:`接收内容随时可以更改`,digest:`每天早上 9 点，汇总当天日程和临近截止的待办通知你。`,later:`以后再说`,accept:`接收`,nextQuestion:`接下来要问`,skip:`跳过`,checked:`已确认`,question:`您希望合同从哪天开始？`,open:`待处理的确认`,mismatch:`报价的有效期与对方的答复不一致。`,scene:`议题列表`,sceneNote:`标题留在原处，只有列表在卡片里滚动，滚动条落在卡片的内边距里。`,agendaTitle:`议题`,addItem:`添加议题`,count:e=>`${e} 项`,minutes:e=>`${e} 分钟`,i1:`确认上次的待办`,i2:`对齐上线日程`,i3:`费用与合同形式`,i4:`运营分工与咨询窗口`,i5:`答复安全要求`,i6:`下次会议的日期`,sato:`林晓雯`,suzuki:`陈宇`,tanaka:`王思远`,takahashi:`赵一帆`,ito:`周可欣`},en:{basic:`Basic`,actions:`Actions in the header`,footer:`Actions at the foot`,accent:`The next step`,danger:`Something wrong`,sizes:`Sizes`,sizesNote:`The large one has more padding and a larger title.`,minutesTitle:`Minutes`,shared:`Shared`,updated:`Updated 17 December`,rename:`Rename`,minutesText:`Three decisions and five follow-ups. Everyone who attended can edit.`,notices:`Notifications`,noticesText:`Change what you receive at any time`,digest:`Every morning at nine, the day’s meetings and whatever is due soon.`,later:`Later`,accept:`Turn on`,nextQuestion:`Ask next`,skip:`Skip`,checked:`Asked`,question:`When would you like the contract to start?`,open:`Still open`,mismatch:`The quote expires on another day than the customer wrote.`,scene:`An agenda`,sceneNote:`The title stays while the list scrolls in the card, with the scrollbar in the card’s padding.`,agendaTitle:`Agenda`,addItem:`Add an item`,count:e=>`${e} items`,minutes:e=>`${e} min`,i1:`Follow-ups from last time`,i2:`Agree on the launch schedule`,i3:`Cost and type of contract`,i4:`Support and who to contact`,i5:`Answers on security`,i6:`Date of the next meeting`,sato:`Maya`,suzuki:`Owen`,tanaka:`Theo`,takahashi:`Ines`,ito:`Ruth`}});function O(){let e=x(D);return(0,T.jsxs)(b,{style:{width:360},children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{children:e.minutesTitle}),(0,T.jsx)(v,{children:e.updated})]}),e.minutesText]})}function k(){let t=x(D);return(0,T.jsxs)(b,{style:{width:360},children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{trailing:(0,T.jsx)(c,{tone:`success`,children:t.shared}),children:t.minutesTitle}),(0,T.jsx)(v,{children:t.updated}),(0,T.jsx)(h,{children:(0,T.jsx)(e,{label:t.rename,tone:`plain`,size:`small`,children:(0,T.jsx)(S,{icon:C})})})]}),t.minutesText]})}function A(){let e=x(D);return(0,T.jsxs)(b,{style:{width:360},children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{children:e.notices}),(0,T.jsx)(v,{children:e.noticesText})]}),e.digest,(0,T.jsxs)(p,{children:[(0,T.jsx)(r,{tone:`ghost`,children:e.later}),(0,T.jsx)(r,{tone:`primary`,children:e.accept})]})]})}function j(){let e=x(D);return(0,T.jsxs)(_,{by:`size`,wide:!0,children:[(0,T.jsxs)(b,{size:`regular`,children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{children:e.notices}),(0,T.jsx)(v,{children:e.noticesText})]}),e.digest]}),(0,T.jsxs)(b,{size:`large`,children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{children:e.notices}),(0,T.jsx)(v,{children:e.noticesText})]}),e.digest]})]})}function M(){let e=x(D);return(0,T.jsxs)(b,{tone:`accent`,outlined:!0,style:{width:420},children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{children:e.nextQuestion}),(0,T.jsxs)(h,{children:[(0,T.jsx)(r,{tone:`surface`,size:`small`,children:e.skip}),(0,T.jsx)(r,{tone:`primary`,size:`small`,leading:(0,T.jsx)(S,{icon:t}),children:e.checked})]})]}),e.question]})}function N(){let e=x(D);return(0,T.jsxs)(b,{tone:`danger`,outlined:!0,style:{width:420},children:[(0,T.jsx)(a,{children:(0,T.jsx)(g,{children:e.open})}),e.mismatch]})}function P(){let e=x(D),t=[{title:e.i1,person:e.sato,length:10},{title:e.i2,person:e.suzuki,length:20},{title:e.i3,person:e.tanaka,length:15},{title:e.i4,person:e.takahashi,length:15},{title:e.i5,person:e.ito,length:10},{title:e.i6,person:e.sato,length:5}];return(0,T.jsxs)(b,{style:{display:`flex`,flexDirection:`column`,width:460,height:340},children:[(0,T.jsxs)(a,{children:[(0,T.jsx)(g,{trailing:(0,T.jsx)(c,{className:`ui-tabular`,children:e.count(t.length)}),children:e.agendaTitle}),(0,T.jsx)(h,{children:(0,T.jsx)(r,{tone:`secondary`,size:`small`,leading:(0,T.jsx)(S,{icon:w}),children:e.addItem})})]}),(0,T.jsx)(n,{children:(0,T.jsx)(f,{size:`compact`,columns:`minmax(0, 1fr) 64px 56px`,children:t.map(({title:t,person:n,length:r})=>(0,T.jsx)(y,{children:(0,T.jsxs)(m,{children:[(0,T.jsx)(s,{title:t}),(0,T.jsx)(i,{children:n}),(0,T.jsx)(i,{className:`ui-tabular`,children:e.minutes(r)})]})},t))})})]})}function F(){let e=x(D);return(0,T.jsxs)(d,{children:[(0,T.jsx)(l,{id:`basic`,code:{ja:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>議事録</CardTitle>
        <CardDescription>12月17日に更新</CardDescription>
      </CardHeader>
      決定事項3件と宿題5件をまとめました。参加者は編集できます。
    </Card>
  );
}`,zh:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>会议纪要</CardTitle>
        <CardDescription>12 月 17 日更新</CardDescription>
      </CardHeader>
      汇总了 3 项决定和 5 项待办，参会人可以编辑。
    </Card>
  );
}`,en:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>Minutes</CardTitle>
        <CardDescription>Updated 17 December</CardDescription>
      </CardHeader>
      Three decisions and five follow-ups. Everyone who attended can edit.
    </Card>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,ground:`desk`,of:O}),(0,T.jsx)(l,{id:`header-actions`,code:{ja:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`,zh:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`,en:`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`},needs:{parts:[`badge`,`button`,`icon`],packages:[]},title:e.actions,ground:`desk`,of:k}),(0,T.jsx)(l,{id:`with-footer`,code:{ja:`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`,zh:`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`,en:`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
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
  );
}`},needs:{parts:[`button`],packages:[]},title:e.footer,ground:`desk`,of:A}),(0,T.jsx)(l,{id:`sizes`,code:{ja:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>通知の設定</CardTitle>
          <CardDescription>受け取る内容はいつでも変更できます</CardDescription>
        </CardHeader>
        毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>通知の設定</CardTitle>
          <CardDescription>受け取る内容はいつでも変更できます</CardDescription>
        </CardHeader>
        毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。
      </Card>
    </div>
  );
}`,zh:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>通知设置</CardTitle>
          <CardDescription>接收内容随时可以更改</CardDescription>
        </CardHeader>
        每天早上 9 点，汇总当天日程和临近截止的待办通知你。
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>通知设置</CardTitle>
          <CardDescription>接收内容随时可以更改</CardDescription>
        </CardHeader>
        每天早上 9 点，汇总当天日程和临近截止的待办通知你。
      </Card>
    </div>
  );
}`,en:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Change what you receive at any time</CardDescription>
        </CardHeader>
        Every morning at nine, the day’s meetings and whatever is due soon.
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Change what you receive at any time</CardDescription>
        </CardHeader>
        Every morning at nine, the day’s meetings and whatever is due soon.
      </Card>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,ground:`desk`,of:j}),(0,T.jsx)(l,{id:`accent`,code:{ja:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>次に聞くこと</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            スキップ
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            確認済み
          </Button>
        </CardActions>
      </CardHeader>
      契約の開始日はいつを想定されていますか。
    </Card>
  );
}`,zh:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>接下来要问</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            跳过
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            已确认
          </Button>
        </CardActions>
      </CardHeader>
      您希望合同从哪天开始？
    </Card>
  );
}`,en:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Ask next</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            Skip
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            Asked
          </Button>
        </CardActions>
      </CardHeader>
      When would you like the contract to start?
    </Card>
  );
}`},needs:{parts:[`button`,`icon`],packages:[]},title:e.accent,ground:`desk`,of:M}),(0,T.jsx)(l,{id:`danger`,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>未対応の確認</CardTitle>
      </CardHeader>
      見積もりの有効期限が、先方の回答と食い違っています。
    </Card>
  );
}`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>待处理的确认</CardTitle>
      </CardHeader>
      报价的有效期与对方的答复不一致。
    </Card>
  );
}`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Still open</CardTitle>
      </CardHeader>
      The quote expires on another day than the customer wrote.
    </Card>
  );
}`},needs:{parts:[],packages:[]},title:e.danger,ground:`desk`,of:N}),(0,T.jsx)(l,{id:`agenda`,code:{ja:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "前回の宿題の確認", person: "佐藤", length: 10 },
    { title: "導入スケジュールのすり合わせ", person: "鈴木", length: 20 },
    { title: "費用と契約形態", person: "田中", length: 15 },
    { title: "運用体制と問い合わせ窓口", person: "高橋", length: 15 },
    { title: "セキュリティ要件の回答", person: "伊藤", length: 10 },
    { title: "次回の日程", person: "佐藤", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`\${agenda.length}件\`}</Badge>
          }
        >
          議題
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            議題を追加
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length}分\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`,zh:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "确认上次的待办", person: "林晓雯", length: 10 },
    { title: "对齐上线日程", person: "陈宇", length: 20 },
    { title: "费用与合同形式", person: "王思远", length: 15 },
    { title: "运营分工与咨询窗口", person: "赵一帆", length: 15 },
    { title: "答复安全要求", person: "周可欣", length: 10 },
    { title: "下次会议的日期", person: "林晓雯", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`\${agenda.length} 项\`}</Badge>
          }
        >
          议题
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            添加议题
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length} 分钟\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`,en:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "Follow-ups from last time", person: "Maya", length: 10 },
    { title: "Agree on the launch schedule", person: "Owen", length: 20 },
    { title: "Cost and type of contract", person: "Theo", length: 15 },
    { title: "Support and who to contact", person: "Ines", length: 15 },
    { title: "Answers on security", person: "Ruth", length: 10 },
    { title: "Date of the next meeting", person: "Maya", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`\${agenda.length} items\`}</Badge>
          }
        >
          Agenda
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            Add an item
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length} min\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`},needs:{parts:[`badge`,`button`,`icon`,`list`,`scroll-area`],packages:[]},title:e.scene,note:e.sceneNote,ground:`desk`,of:P})]})}export{F as default,E as meta};