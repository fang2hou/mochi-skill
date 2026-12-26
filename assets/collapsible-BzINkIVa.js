import{$r as e,Ms as t,Uc as n,_r as r,ci as i,d as a,i as o,ii as s,l as c,mr as l,oi as u,ri as d,s as f,uc as p,vr as m,yr as h,ys as g}from"./index-DxttYhgb.js";/* empty css             */var _={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};_.node;var v=n(_),y=p(),b={title:{ja:`折りたたみ`,zh:`折叠`,en:`Collapsible`},group:`layout`,order:5},x=u({ja:{groups:`見出しで開く`,groupsNote:`矢印が回り、中身が広がりながら現れます。`,own:`自分のボタンで開く`,ownNote:`どのボタンでも開くきっかけにできます。framed を付けた箱は、開閉中も角の形が変わりません。`,list:`確認リスト`,contract:`契約について`,c1:`開始日の確認`,c2:`支払い条件`,c3:`解約時の取り扱い`,running:`運用について`,r1:`問い合わせ窓口`,r2:`障害時の連絡手段`,other:`その他`,nothing:`項目はありません`,count:e=>`${e}件`,history:`変更履歴`,historyText:`12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。`},zh:{groups:`分组标题`,groupsNote:`箭头转动，内容展开并淡入。`,own:`自己的按钮`,ownNote:`可以换成任意按钮。加上 framed 的方框在展开和收起时圆角始终不变。`,list:`确认清单`,contract:`关于合同`,c1:`确认开始日期`,c2:`付款条件`,c3:`解约时的处理`,running:`关于运营`,r1:`咨询窗口`,r2:`故障时的联系方式`,other:`其他`,nothing:`没有内容`,count:e=>`${e} 项`,history:`更改历史`,historyText:`12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。`},en:{groups:`Opened by a heading`,groupsNote:`The arrow turns, and the content opens and fades in.`,own:`Opened by your own button`,ownNote:`Any button can open it. A framed box keeps its corners while it opens and closes.`,list:`Checklist`,contract:`The contract`,c1:`Confirm the start date`,c2:`Terms of payment`,c3:`What happens on cancellation`,running:`Day to day`,r1:`Who to contact`,r2:`How to report an outage`,other:`Other`,nothing:`Nothing here`,count:e=>String(e),history:`History`,historyText:`Maya changed the start date on 17 December. Owen added the terms of payment on 15 December.`}});function S(){let n=i(x),u=[[n.contract,[n.c1,n.c2,n.c3]],[n.running,[n.r1,n.r2]]];return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(l,{title:n.groups,note:n.groupsNote,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

const groups = [
  ["契約について", ["開始日の確認", "支払い条件", "解約時の取り扱い"]],
  ["運用について", ["問い合わせ窓口", "障害時の連絡手段"]],
] as const;

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    <CardHeader>
      <CardTitle>確認リスト</CardTitle>
    </CardHeader>
    {groups.map(([group, items], index) => (
      <Collapsible key={group} defaultOpen={index === 0}>
        <CollapsibleTrigger trailing={(count) => \`\${count}\\u4EF6\`(items.length)}>
          {group}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            {items.map((item) => (
              <ListItem key={item}>
                <ListRow>
                  <ListText title={item} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </CollapsiblePanel>
      </Collapsible>
    ))}
    <Collapsible disabled>
      <CollapsibleTrigger trailing="0件">
        その他
      </CollapsibleTrigger>
      <CollapsiblePanel>項目はありません</CollapsiblePanel>
    </Collapsible>
  </Card>
</div>`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

const groups = [
  ["关于合同", ["确认开始日期", "付款条件", "解约时的处理"]],
  ["关于运营", ["咨询窗口", "故障时的联系方式"]],
] as const;

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    <CardHeader>
      <CardTitle>确认清单</CardTitle>
    </CardHeader>
    {groups.map(([group, items], index) => (
      <Collapsible key={group} defaultOpen={index === 0}>
        <CollapsibleTrigger trailing={(count) => \`\${count} \\u9879\`(items.length)}>
          {group}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            {items.map((item) => (
              <ListItem key={item}>
                <ListRow>
                  <ListText title={item} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </CollapsiblePanel>
      </Collapsible>
    ))}
    <Collapsible disabled>
      <CollapsibleTrigger trailing="0 项">
        其他
      </CollapsibleTrigger>
      <CollapsiblePanel>没有内容</CollapsiblePanel>
    </Collapsible>
  </Card>
</div>`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

const groups = [
  ["The contract", ["Confirm the start date", "Terms of payment", "What happens on cancellation"]],
  ["Day to day", ["Who to contact", "How to report an outage"]],
] as const;

<div>
  <Card style={{ width: "min(100%, 420px)" }}>
    <CardHeader>
      <CardTitle>Checklist</CardTitle>
    </CardHeader>
    {groups.map(([group, items], index) => (
      <Collapsible key={group} defaultOpen={index === 0}>
        <CollapsibleTrigger trailing={(count) => String(count)(items.length)}>
          {group}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            {items.map((item) => (
              <ListItem key={item}>
                <ListRow>
                  <ListText title={item} />
                </ListRow>
              </ListItem>
            ))}
          </List>
        </CollapsiblePanel>
      </Collapsible>
    ))}
    <Collapsible disabled>
      <CollapsibleTrigger trailing="0">
        Other
      </CollapsibleTrigger>
      <CollapsiblePanel>Nothing here</CollapsiblePanel>
    </Collapsible>
  </Card>
</div>`},children:(0,y.jsx)(`div`,{className:`pv-desk`,children:(0,y.jsxs)(e,{style:{width:`min(100%, 420px)`},children:[(0,y.jsx)(d,{children:(0,y.jsx)(s,{children:n.list})}),u.map(([e,t],i)=>(0,y.jsxs)(r,{defaultOpen:i===0,children:[(0,y.jsx)(h,{trailing:n.count(t.length),children:e}),(0,y.jsx)(m,{children:(0,y.jsx)(o,{size:`compact`,children:t.map(e=>(0,y.jsx)(f,{children:(0,y.jsx)(c,{children:(0,y.jsx)(a,{title:e})})},e))})})]},e)),(0,y.jsxs)(r,{disabled:!0,children:[(0,y.jsx)(h,{trailing:n.count(0),children:n.other}),(0,y.jsx)(m,{children:n.nothing})]})]})})}),(0,y.jsx)(l,{title:n.own,props:[`render`,`framed`],note:n.ownNote,code:{ja:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

<Collapsible style={{ width: "min(100%, 420px)" }}>
  <CollapsibleTrigger
    render={
      <Button
        tone="ghost"
        size="small"
        trailing={<Icon icon={ChevronsUpDown} />}
      />
    }
  >
    変更履歴
  </CollapsibleTrigger>
  <CollapsiblePanel framed>12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。</CollapsiblePanel>
</Collapsible>`,zh:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

<Collapsible style={{ width: "min(100%, 420px)" }}>
  <CollapsibleTrigger
    render={
      <Button
        tone="ghost"
        size="small"
        trailing={<Icon icon={ChevronsUpDown} />}
      />
    }
  >
    更改历史
  </CollapsibleTrigger>
  <CollapsiblePanel framed>12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。</CollapsiblePanel>
</Collapsible>`,en:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

<Collapsible style={{ width: "min(100%, 420px)" }}>
  <CollapsibleTrigger
    render={
      <Button
        tone="ghost"
        size="small"
        trailing={<Icon icon={ChevronsUpDown} />}
      />
    }
  >
    History
  </CollapsibleTrigger>
  <CollapsiblePanel framed>Maya changed the start date on 17 December. Owen added the terms of payment on 15 December.</CollapsiblePanel>
</Collapsible>`},children:(0,y.jsxs)(r,{style:{width:`min(100%, 420px)`},children:[(0,y.jsx)(h,{render:(0,y.jsx)(t,{tone:`ghost`,size:`small`,trailing:(0,y.jsx)(g,{icon:v})}),children:n.history}),(0,y.jsx)(m,{framed:!0,children:n.historyText})]})})]})}export{S as default,b as meta};