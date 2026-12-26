import{$r as e,Os as t,Xt as n,Yr as r,Yt as i,Zt as a,_ as o,ei as s,f as c,h as l,hs as u,ii as d,ni as f,oc as p,s as m,y as h,zc as g}from"./index-DhEqkKWZ.js";/* empty css             */var _={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};_.node;var v=g(_),y=p(),b={title:{ja:`折りたたみ`,zh:`折叠`,en:`Collapsible`},group:`layout`,order:5},x=f({ja:{groups:`見出しで開く`,groupsNote:`矢印が回り、中身が広がりながら現れます。`,own:`自分のボタンで開く`,ownNote:`どのボタンでも開くきっかけにできます。framed を付けた箱は、開閉中も角の形が変わりません。`,list:`確認リスト`,contract:`契約について`,c1:`開始日の確認`,c2:`支払い条件`,c3:`解約時の取り扱い`,running:`運用について`,r1:`問い合わせ窓口`,r2:`障害時の連絡手段`,other:`その他`,nothing:`項目はありません`,count:e=>`${e}件`,history:`変更履歴`,historyText:`12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。`},zh:{groups:`分组标题`,groupsNote:`箭头转动，内容展开并淡入。`,own:`自己的按钮`,ownNote:`可以换成任意按钮。加上 framed 的方框在展开和收起时圆角始终不变。`,list:`确认清单`,contract:`关于合同`,c1:`确认开始日期`,c2:`付款条件`,c3:`解约时的处理`,running:`关于运营`,r1:`咨询窗口`,r2:`故障时的联系方式`,other:`其他`,nothing:`没有内容`,count:e=>`${e} 项`,history:`更改历史`,historyText:`12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。`},en:{groups:`Opened by a heading`,groupsNote:`The arrow turns, and the content opens and fades in.`,own:`Opened by your own button`,ownNote:`Any button can open it. A framed box keeps its corners while it opens and closes.`,list:`Checklist`,contract:`The contract`,c1:`Confirm the start date`,c2:`Terms of payment`,c3:`What happens on cancellation`,running:`Day to day`,r1:`Who to contact`,r2:`How to report an outage`,other:`Other`,nothing:`Nothing here`,count:e=>String(e),history:`History`,historyText:`Maya changed the start date on 17 December. Owen added the terms of payment on 15 December.`}});function S(){let f=d(x),p=[[f.contract,[f.c1,f.c2,f.c3]],[f.running,[f.r1,f.r2]]];return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(m,{title:f.groups,note:f.groupsNote,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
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
</div>`},children:(0,y.jsx)(`div`,{className:`pv-desk`,children:(0,y.jsxs)(r,{style:{width:`min(100%, 420px)`},children:[(0,y.jsx)(e,{children:(0,y.jsx)(s,{children:f.list})}),p.map(([e,t],r)=>(0,y.jsxs)(i,{defaultOpen:r===0,children:[(0,y.jsx)(a,{trailing:f.count(t.length),children:e}),(0,y.jsx)(n,{children:(0,y.jsx)(c,{size:`compact`,children:t.map(e=>(0,y.jsx)(l,{children:(0,y.jsx)(o,{children:(0,y.jsx)(h,{title:e})})},e))})})]},e)),(0,y.jsxs)(i,{disabled:!0,children:[(0,y.jsx)(a,{trailing:f.count(0),children:f.other}),(0,y.jsx)(n,{children:f.nothing})]})]})})}),(0,y.jsx)(m,{title:f.own,props:[`render`,`framed`],note:f.ownNote,code:{ja:`import { ChevronsUpDown } from "lucide-react";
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
</Collapsible>`},children:(0,y.jsxs)(i,{style:{width:`min(100%, 420px)`},children:[(0,y.jsx)(a,{render:(0,y.jsx)(t,{tone:`ghost`,size:`small`,trailing:(0,y.jsx)(u,{icon:v})}),children:f.history}),(0,y.jsx)(n,{framed:!0,children:f.historyText})]})})]})}export{S as default,b as meta};