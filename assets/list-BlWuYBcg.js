import{$r as e,Dc as t,Hc as n,Oi as r,Os as i,Vc as a,Yr as o,_ as s,ac as c,ei as l,f as u,g as d,h as f,hs as p,ii as m,ks as h,m as g,ni as _,oc as v,p as y,s as b,v as x,y as S}from"./index-DhEqkKWZ.js";import{t as C}from"./folder-input-DkBklBKD.js";import{t as w}from"./trash-BhgzOXJe.js";/* empty css             */var T=n(a(),1),E=v(),D={title:{ja:`リスト`,zh:`列表`,en:`List`},group:`layout`,order:9},O=_({ja:{actions:`操作のある一覧`,actionsNote:`ボタンには自分の場所があり、文字を隠しません。削除した行はたたまれて消えます。`,choosing:`選択`,own:`設定の行`,ownNote:`行の中に自分のボタンや切り替えを置けます。`,documents:`文書`,name:`名前`,updated:`更新日`,owner:`担当者`,state:`状態`,move:`移動`,remove:`削除`,undo:`元に戻す`,recent:`最近の文書`,weekly:`週次レポート`,weeklyNote:`毎週月曜日の朝に届きます`,change:`変更`,language:`表示言語`,japanese:`日本語`,terms:`利用規約`,termsNote:`行全体がリンクになります`,d1:`来期の事業計画`,d2:`採用サイトの原稿と写真の差し替えについてのまとめ`,d3:`顧客アンケートの集計`,d4:`オフィス移転の進め方`,d5:`研修資料`,day1:`12月17日`,day2:`12月16日`,day3:`12月12日`,day4:`12月9日`,day5:`12月5日`,sato:`佐藤 美咲`,suzuki:`鈴木 健太`,takahashi:`高橋 彩`,tanaka:`田中 翔`,ito:`伊藤 直樹`,public:`公開中`,draft:`下書き`,check:`要確認`,planning:`企画部`,dev:`開発部`,press:`広報部`},zh:{actions:`带操作的列表`,actionsNote:`操作按钮有自己的位置，不会盖住文字。删除时，行会收起。`,choosing:`选择`,own:`设置行`,ownNote:`行内可以放自己的控件。`,documents:`文档`,name:`名称`,updated:`更新日期`,owner:`负责人`,state:`状态`,move:`移动`,remove:`删除`,undo:`撤销`,recent:`最近的文档`,weekly:`每周报告`,weeklyNote:`每周一早上送达`,change:`更改`,language:`显示语言`,japanese:`中文`,terms:`服务条款`,termsNote:`整行都是链接`,d1:`下一季度业务计划`,d2:`关于更换招聘网站文案与照片的汇总`,d3:`客户问卷统计`,d4:`办公室搬迁安排`,d5:`培训资料`,day1:`12 月 17 日`,day2:`12 月 16 日`,day3:`12 月 12 日`,day4:`12 月 9 日`,day5:`12 月 5 日`,sato:`林 晓雯`,suzuki:`陈 宇`,takahashi:`赵 一帆`,tanaka:`王 思远`,ito:`周 可欣`,public:`已公开`,draft:`草稿`,check:`待确认`,planning:`策划部`,dev:`研发部`,press:`公关部`},en:{actions:`A list with actions`,actionsNote:`The buttons have a place of their own and never cover the text. A deleted row folds away.`,choosing:`Selection`,own:`Rows of settings`,ownNote:`Put your own controls inside a row.`,documents:`Documents`,name:`Name`,updated:`Updated`,owner:`Owner`,state:`State`,move:`Move`,remove:`Delete`,undo:`Undo`,recent:`Recent documents`,weekly:`Weekly report`,weeklyNote:`Arrives every Monday morning`,change:`Change`,language:`Language`,japanese:`English`,terms:`Terms of use`,termsNote:`The whole row is a link`,d1:`Business plan for next quarter`,d2:`Summary of the new copy and photographs for the careers site`,d3:`Results of the customer survey`,d4:`How we move the office`,d5:`Training material`,day1:`17 Dec`,day2:`16 Dec`,day3:`12 Dec`,day4:`9 Dec`,day5:`5 Dec`,sato:`Maya Reed`,suzuki:`Owen Clarke`,takahashi:`Ines Duarte`,tanaka:`Theo Lang`,ito:`Ruth Okoye`,public:`Published`,draft:`Draft`,check:`To check`,planning:`Planning`,dev:`Engineering`,press:`Communications`}}),k={columns:`minmax(0, 2fr) 104px minmax(0, 1fr) 80px`,actions:2,arrow:!0};function A(){let n=m(O),a=[[n.d1,n.day1,n.sato,`success`],[n.d2,n.day2,n.suzuki,`neutral`],[n.d3,n.day3,n.takahashi,`warning`],[n.d4,n.day4,n.tanaka,`neutral`],[n.d5,n.day5,n.ito,`success`]],_={success:n.public,neutral:n.draft,warning:n.check},v=[[n.sato,n.planning],[n.suzuki,n.dev],[n.takahashi,n.press]],[D,A]=(0,T.useState)(new Set),[j,M]=(0,T.useState)(),[N,P]=(0,T.useState)(v[0][0]),F=e=>{M(e),window.setTimeout(()=>{A(t=>new Set(t).add(e)),M(void 0)},240)};return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(b,{title:n.actions,note:n.actionsNote,code:{ja:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr) 80px",
  actions: 2,
  arrow: true,
};

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["来期の事業計画", "12月17日", "佐藤 美咲", "success"],
  ["採用サイトの原稿と写真の差し替えについてのまとめ", "12月16日", "鈴木 健太", "neutral"],
  ["顧客アンケートの集計", "12月12日", "高橋 彩", "warning"],
  ["オフィス移転の進め方", "12月9日", "田中 翔", "neutral"],
  ["研修資料", "12月5日", "伊藤 直樹", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "公開中",
  neutral: "下書き",
  warning: "要確認",
};
const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
const [leaving, setLeaving] = useState<string>();
const remove = (title: string) => {
  setLeaving(title);
  window.setTimeout(() => {
    setGone((now) => new Set(now).add(title));
    setLeaving(undefined);
  }, listLeaveMs);
};

<div>
  <Card>
    <CardHeader>
      <CardTitle>文書</CardTitle>
    </CardHeader>
    <ScrollArea
      header={
        <ListHead {...layout}>
          <span>名前</span>
          <span>更新日</span>
          <span>担当者</span>
          <span>状態</span>
        </ListHead>
      }
    >
      <List divided {...layout}>
        {documents
          .filter(([title]) => !gone.has(title))
          .map(([title, date, owner, tone]) => (
            <ListItem key={title} leaving={leaving === title}>
              <ListRow>
                <ListText title={title} />
                <ListCell className="ui-tabular">{date}</ListCell>
                <ListCell>{owner}</ListCell>
                <span>
                  <Badge size="row" tone={tone}>
                    {states[tone]}
                  </Badge>
                </span>
              </ListRow>
              <ListRowActions>
                <IconButton label="移動" tone="plain" size="compact">
                  <Icon icon={FolderInput} />
                </IconButton>
                <IconButton
                  label="削除"
                  tone="plain"
                  size="compact"
                  onClick={() => remove(title)}
                >
                  <Icon icon={Trash2} />
                </IconButton>
              </ListRowActions>
            </ListItem>
          ))}
      </List>
    </ScrollArea>
  </Card>
  <Button
    tone="ghost"
    size="small"
    disabled={gone.size === 0}
    onClick={() => setGone(new Set())}
  >
    元に戻す
  </Button>
</div>`,zh:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr) 80px",
  actions: 2,
  arrow: true,
};

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["下一季度业务计划", "12 月 17 日", "林 晓雯", "success"],
  ["关于更换招聘网站文案与照片的汇总", "12 月 16 日", "陈 宇", "neutral"],
  ["客户问卷统计", "12 月 12 日", "赵 一帆", "warning"],
  ["办公室搬迁安排", "12 月 9 日", "王 思远", "neutral"],
  ["培训资料", "12 月 5 日", "周 可欣", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "已公开",
  neutral: "草稿",
  warning: "待确认",
};
const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
const [leaving, setLeaving] = useState<string>();
const remove = (title: string) => {
  setLeaving(title);
  window.setTimeout(() => {
    setGone((now) => new Set(now).add(title));
    setLeaving(undefined);
  }, listLeaveMs);
};

<div>
  <Card>
    <CardHeader>
      <CardTitle>文档</CardTitle>
    </CardHeader>
    <ScrollArea
      header={
        <ListHead {...layout}>
          <span>名称</span>
          <span>更新日期</span>
          <span>负责人</span>
          <span>状态</span>
        </ListHead>
      }
    >
      <List divided {...layout}>
        {documents
          .filter(([title]) => !gone.has(title))
          .map(([title, date, owner, tone]) => (
            <ListItem key={title} leaving={leaving === title}>
              <ListRow>
                <ListText title={title} />
                <ListCell className="ui-tabular">{date}</ListCell>
                <ListCell>{owner}</ListCell>
                <span>
                  <Badge size="row" tone={tone}>
                    {states[tone]}
                  </Badge>
                </span>
              </ListRow>
              <ListRowActions>
                <IconButton label="移动" tone="plain" size="compact">
                  <Icon icon={FolderInput} />
                </IconButton>
                <IconButton
                  label="删除"
                  tone="plain"
                  size="compact"
                  onClick={() => remove(title)}
                >
                  <Icon icon={Trash2} />
                </IconButton>
              </ListRowActions>
            </ListItem>
          ))}
      </List>
    </ScrollArea>
  </Card>
  <Button
    tone="ghost"
    size="small"
    disabled={gone.size === 0}
    onClick={() => setGone(new Set())}
  >
    撤销
  </Button>
</div>`,en:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout: ListLayout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr) 80px",
  actions: 2,
  arrow: true,
};

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["Business plan for next quarter", "17 Dec", "Maya Reed", "success"],
  ["Summary of the new copy and photographs for the careers site", "16 Dec", "Owen Clarke", "neutral"],
  ["Results of the customer survey", "12 Dec", "Ines Duarte", "warning"],
  ["How we move the office", "9 Dec", "Theo Lang", "neutral"],
  ["Training material", "5 Dec", "Ruth Okoye", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "Published",
  neutral: "Draft",
  warning: "To check",
};
const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
const [leaving, setLeaving] = useState<string>();
const remove = (title: string) => {
  setLeaving(title);
  window.setTimeout(() => {
    setGone((now) => new Set(now).add(title));
    setLeaving(undefined);
  }, listLeaveMs);
};

<div>
  <Card>
    <CardHeader>
      <CardTitle>Documents</CardTitle>
    </CardHeader>
    <ScrollArea
      header={
        <ListHead {...layout}>
          <span>Name</span>
          <span>Updated</span>
          <span>Owner</span>
          <span>State</span>
        </ListHead>
      }
    >
      <List divided {...layout}>
        {documents
          .filter(([title]) => !gone.has(title))
          .map(([title, date, owner, tone]) => (
            <ListItem key={title} leaving={leaving === title}>
              <ListRow>
                <ListText title={title} />
                <ListCell className="ui-tabular">{date}</ListCell>
                <ListCell>{owner}</ListCell>
                <span>
                  <Badge size="row" tone={tone}>
                    {states[tone]}
                  </Badge>
                </span>
              </ListRow>
              <ListRowActions>
                <IconButton label="Move" tone="plain" size="compact">
                  <Icon icon={FolderInput} />
                </IconButton>
                <IconButton
                  label="Delete"
                  tone="plain"
                  size="compact"
                  onClick={() => remove(title)}
                >
                  <Icon icon={Trash2} />
                </IconButton>
              </ListRowActions>
            </ListItem>
          ))}
      </List>
    </ScrollArea>
  </Card>
  <Button
    tone="ghost"
    size="small"
    disabled={gone.size === 0}
    onClick={() => setGone(new Set())}
  >
    Undo
  </Button>
</div>`},children:(0,E.jsxs)(`div`,{className:`pv-desk`,children:[(0,E.jsxs)(o,{className:`pv-list-card`,children:[(0,E.jsx)(e,{children:(0,E.jsx)(l,{children:n.documents})}),(0,E.jsx)(r,{header:(0,E.jsxs)(g,{...k,children:[(0,E.jsx)(`span`,{children:n.name}),(0,E.jsx)(`span`,{children:n.updated}),(0,E.jsx)(`span`,{children:n.owner}),(0,E.jsx)(`span`,{children:n.state})]}),children:(0,E.jsx)(u,{divided:!0,...k,children:a.filter(([e])=>!D.has(e)).map(([e,t,r,i])=>(0,E.jsxs)(f,{leaving:j===e,children:[(0,E.jsxs)(s,{children:[(0,E.jsx)(S,{title:e}),(0,E.jsx)(y,{className:`ui-tabular`,children:t}),(0,E.jsx)(y,{children:r}),(0,E.jsx)(`span`,{children:(0,E.jsx)(c,{size:`row`,tone:i,children:_[i]})})]}),(0,E.jsxs)(x,{children:[(0,E.jsx)(h,{label:n.move,tone:`plain`,size:`compact`,children:(0,E.jsx)(p,{icon:C})}),(0,E.jsx)(h,{label:n.remove,tone:`plain`,size:`compact`,onClick:()=>F(e),children:(0,E.jsx)(p,{icon:w})})]})]},e))})})]}),(0,E.jsx)(i,{tone:`ghost`,size:`small`,disabled:D.size===0,onClick:()=>A(new Set),children:n.undo})]})}),(0,E.jsx)(b,{title:n.choosing,props:[`selected`,`size`],code:{ja:`import { FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { type BadgeTone } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Card } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["来期の事業計画", "12月17日", "佐藤 美咲", "success"],
  ["採用サイトの原稿と写真の差し替えについてのまとめ", "12月16日", "鈴木 健太", "neutral"],
  ["顧客アンケートの集計", "12月12日", "高橋 彩", "warning"],
  ["オフィス移転の進め方", "12月9日", "田中 翔", "neutral"],
  ["研修資料", "12月5日", "伊藤 直樹", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "公開中",
  neutral: "下書き",
  warning: "要確認",
};
const people = [
  ["佐藤 美咲", "企画部"],
  ["鈴木 健太", "開発部"],
  ["高橋 彩", "広報部"],
] as const;
const [person, setPerson] = useState<string>(people[0][0]);

<div>
  <Card>
    <div>
      <ListLabel>担当者</ListLabel>
      <List>
        {people.map(([name, team]) => (
          <ListItem key={name}>
            <ListRow
              selected={person === name}
              onClick={() => setPerson(name)}
            >
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    </div>
    <div>
      <ListLabel>最近の文書</ListLabel>
      <List size="compact" actions={1}>
        {documents.slice(0, 3).map(([title]) => (
          <ListItem key={title}>
            <ListRow>
              <Icon icon={FileText} />
              <ListText title={title} />
            </ListRow>
            <ListRowActions>
              <IconButton label="削除" tone="plain" size="compact">
                <Icon icon={Trash2} />
              </IconButton>
            </ListRowActions>
          </ListItem>
        ))}
      </List>
    </div>
  </Card>
</div>`,zh:`import { FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { type BadgeTone } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Card } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["下一季度业务计划", "12 月 17 日", "林 晓雯", "success"],
  ["关于更换招聘网站文案与照片的汇总", "12 月 16 日", "陈 宇", "neutral"],
  ["客户问卷统计", "12 月 12 日", "赵 一帆", "warning"],
  ["办公室搬迁安排", "12 月 9 日", "王 思远", "neutral"],
  ["培训资料", "12 月 5 日", "周 可欣", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "已公开",
  neutral: "草稿",
  warning: "待确认",
};
const people = [
  ["林 晓雯", "策划部"],
  ["陈 宇", "研发部"],
  ["赵 一帆", "公关部"],
] as const;
const [person, setPerson] = useState<string>(people[0][0]);

<div>
  <Card>
    <div>
      <ListLabel>负责人</ListLabel>
      <List>
        {people.map(([name, team]) => (
          <ListItem key={name}>
            <ListRow
              selected={person === name}
              onClick={() => setPerson(name)}
            >
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    </div>
    <div>
      <ListLabel>最近的文档</ListLabel>
      <List size="compact" actions={1}>
        {documents.slice(0, 3).map(([title]) => (
          <ListItem key={title}>
            <ListRow>
              <Icon icon={FileText} />
              <ListText title={title} />
            </ListRow>
            <ListRowActions>
              <IconButton label="删除" tone="plain" size="compact">
                <Icon icon={Trash2} />
              </IconButton>
            </ListRowActions>
          </ListItem>
        ))}
      </List>
    </div>
  </Card>
</div>`,en:`import { FileText, Trash2 } from "lucide-react";
import { useState } from "react";
import { type BadgeTone } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Card } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";

const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["Business plan for next quarter", "17 Dec", "Maya Reed", "success"],
  ["Summary of the new copy and photographs for the careers site", "16 Dec", "Owen Clarke", "neutral"],
  ["Results of the customer survey", "12 Dec", "Ines Duarte", "warning"],
  ["How we move the office", "9 Dec", "Theo Lang", "neutral"],
  ["Training material", "5 Dec", "Ruth Okoye", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "Published",
  neutral: "Draft",
  warning: "To check",
};
const people = [
  ["Maya Reed", "Planning"],
  ["Owen Clarke", "Engineering"],
  ["Ines Duarte", "Communications"],
] as const;
const [person, setPerson] = useState<string>(people[0][0]);

<div>
  <Card>
    <div>
      <ListLabel>Owner</ListLabel>
      <List>
        {people.map(([name, team]) => (
          <ListItem key={name}>
            <ListRow
              selected={person === name}
              onClick={() => setPerson(name)}
            >
              <ListText title={name} description={team} />
            </ListRow>
          </ListItem>
        ))}
      </List>
    </div>
    <div>
      <ListLabel>Recent documents</ListLabel>
      <List size="compact" actions={1}>
        {documents.slice(0, 3).map(([title]) => (
          <ListItem key={title}>
            <ListRow>
              <Icon icon={FileText} />
              <ListText title={title} />
            </ListRow>
            <ListRowActions>
              <IconButton label="Delete" tone="plain" size="compact">
                <Icon icon={Trash2} />
              </IconButton>
            </ListRowActions>
          </ListItem>
        ))}
      </List>
    </div>
  </Card>
</div>`},children:(0,E.jsx)(`div`,{className:`pv-desk`,children:(0,E.jsxs)(o,{className:`pv-list-side`,children:[(0,E.jsxs)(`div`,{children:[(0,E.jsx)(d,{children:n.owner}),(0,E.jsx)(u,{children:v.map(([e,t])=>(0,E.jsx)(f,{children:(0,E.jsx)(s,{selected:N===e,onClick:()=>P(e),children:(0,E.jsx)(S,{title:e,description:t})})},e))})]}),(0,E.jsxs)(`div`,{children:[(0,E.jsx)(d,{children:n.recent}),(0,E.jsx)(u,{size:`compact`,actions:1,children:a.slice(0,3).map(([e])=>(0,E.jsxs)(f,{children:[(0,E.jsxs)(s,{children:[(0,E.jsx)(p,{icon:t}),(0,E.jsx)(S,{title:e})]}),(0,E.jsx)(x,{children:(0,E.jsx)(h,{label:n.remove,tone:`plain`,size:`compact`,children:(0,E.jsx)(p,{icon:w})})})]},e))})]})]})})}),(0,E.jsx)(b,{title:n.own,props:[`render`],note:n.ownNote,code:{ja:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <List divided>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="週次レポート" description="毎週月曜日の朝に届きます" />
          <Button tone="ghost" size="small">
            変更
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="表示言語" description="日本語" />
          <Button tone="ghost" size="small">
            変更
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<a href="#list" />}>
          <ListText title="利用規約" description="行全体がリンクになります" />
        </ListRow>
      </ListItem>
    </List>
  </Card>
</div>`,zh:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <List divided>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="每周报告" description="每周一早上送达" />
          <Button tone="ghost" size="small">
            更改
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="显示语言" description="中文" />
          <Button tone="ghost" size="small">
            更改
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<a href="#list" />}>
          <ListText title="服务条款" description="整行都是链接" />
        </ListRow>
      </ListItem>
    </List>
  </Card>
</div>`,en:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

<div>
  <Card style={{ width: "min(100%, 560px)" }}>
    <List divided>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="Weekly report" description="Arrives every Monday morning" />
          <Button tone="ghost" size="small">
            Change
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <ListText title="Language" description="English" />
          <Button tone="ghost" size="small">
            Change
          </Button>
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<a href="#list" />}>
          <ListText title="Terms of use" description="The whole row is a link" />
        </ListRow>
      </ListItem>
    </List>
  </Card>
</div>`},children:(0,E.jsx)(`div`,{className:`pv-desk`,children:(0,E.jsx)(o,{style:{width:`min(100%, 560px)`},children:(0,E.jsxs)(u,{divided:!0,children:[(0,E.jsx)(f,{children:(0,E.jsxs)(s,{render:(0,E.jsx)(`div`,{}),children:[(0,E.jsx)(S,{title:n.weekly,description:n.weeklyNote}),(0,E.jsx)(i,{tone:`ghost`,size:`small`,children:n.change})]})}),(0,E.jsx)(f,{children:(0,E.jsxs)(s,{render:(0,E.jsx)(`div`,{}),children:[(0,E.jsx)(S,{title:n.language,description:n.japanese}),(0,E.jsx)(i,{tone:`ghost`,size:`small`,children:n.change})]})}),(0,E.jsx)(f,{children:(0,E.jsx)(s,{render:(0,E.jsx)(`a`,{href:`#list`}),children:(0,E.jsx)(S,{title:n.terms,description:n.termsNote})})})]})})})})]})}export{A as default,D as meta};