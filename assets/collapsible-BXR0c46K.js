import{Ps as e,Yc as t,_r as n,ai as r,ci as i,d as a,dr as o,fc as s,fr as c,gr as l,i as u,l as d,oi as f,s as p,ti as m,ui as h,vr as g,xs as _}from"./index-C4WDyg1P.js";var v={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};v.node;var y=t(v),b=s(),x={title:{ja:`折りたたみ`,zh:`折叠`,en:`Collapsible`},group:`layout`,order:5},S=i({ja:{groups:`基本`,counted:`件数を添える`,disabled:`無効`,scene:`確認リスト`,groupsNote:`矢印が回り、中身が広がりながら現れます。`,own:`自分のボタンで開く`,ownNote:`どのボタンでも開くきっかけにできます。framed を付けた箱は、開閉中も角の形が変わりません。`,list:`確認リスト`,contract:`契約について`,c1:`開始日の確認`,c2:`支払い条件`,c3:`解約時の取り扱い`,running:`運用について`,r1:`問い合わせ窓口`,r2:`障害時の連絡手段`,other:`その他`,nothing:`項目はありません`,count:e=>`${e}件`,history:`変更履歴`,historyText:`12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。`},zh:{groups:`基本用法`,counted:`附带数量`,disabled:`禁用`,scene:`确认清单`,groupsNote:`箭头转动，内容展开并淡入。`,own:`自己的按钮`,ownNote:`可以换成任意按钮。加上 framed 的方框在展开和收起时圆角始终不变。`,list:`确认清单`,contract:`关于合同`,c1:`确认开始日期`,c2:`付款条件`,c3:`解约时的处理`,running:`关于运营`,r1:`咨询窗口`,r2:`故障时的联系方式`,other:`其他`,nothing:`没有内容`,count:e=>`${e} 项`,history:`更改历史`,historyText:`12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。`},en:{groups:`Basic`,counted:`With a count`,disabled:`Disabled`,scene:`A checklist`,groupsNote:`The arrow turns, and the content opens and fades in.`,own:`Opened by your own button`,ownNote:`Any button can open it. A framed box keeps its corners while it opens and closes.`,list:`Checklist`,contract:`The contract`,c1:`Confirm the start date`,c2:`Terms of payment`,c3:`What happens on cancellation`,running:`Day to day`,r1:`Who to contact`,r2:`How to report an outage`,other:`Other`,nothing:`Nothing here`,count:e=>String(e),history:`History`,historyText:`Maya changed the start date on 17 December. Owen added the terms of payment on 15 December.`}});function C(){let e=h(S);return(0,b.jsxs)(l,{style:{width:420},children:[(0,b.jsx)(g,{children:e.history}),(0,b.jsx)(n,{children:e.historyText})]})}function w(){let e=h(S);return(0,b.jsxs)(l,{defaultOpen:!0,style:{width:420},children:[(0,b.jsx)(g,{trailing:e.count(2),children:e.running}),(0,b.jsx)(n,{children:(0,b.jsxs)(u,{size:`compact`,children:[(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.r1})})}),(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.r2})})})]})})]})}function T(){let t=h(S);return(0,b.jsxs)(l,{style:{width:420},children:[(0,b.jsx)(g,{render:(0,b.jsx)(e,{tone:`ghost`,size:`small`,trailing:(0,b.jsx)(_,{icon:y})}),children:t.history}),(0,b.jsx)(n,{framed:!0,children:t.historyText})]})}function E(){let e=h(S);return(0,b.jsxs)(l,{disabled:!0,style:{width:420},children:[(0,b.jsx)(g,{trailing:e.count(0),children:e.other}),(0,b.jsx)(n,{children:e.nothing})]})}function D(){let e=h(S);return(0,b.jsxs)(m,{style:{width:420},children:[(0,b.jsx)(r,{children:(0,b.jsx)(f,{children:e.list})}),(0,b.jsxs)(l,{defaultOpen:!0,children:[(0,b.jsx)(g,{trailing:e.count(3),children:e.contract}),(0,b.jsx)(n,{children:(0,b.jsxs)(u,{size:`compact`,children:[(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.c1})})}),(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.c2})})}),(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.c3})})})]})})]}),(0,b.jsxs)(l,{children:[(0,b.jsx)(g,{trailing:e.count(2),children:e.running}),(0,b.jsx)(n,{children:(0,b.jsxs)(u,{size:`compact`,children:[(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.r1})})}),(0,b.jsx)(p,{children:(0,b.jsx)(d,{children:(0,b.jsx)(a,{title:e.r2})})})]})})]})]})}function O(){let e=h(S);return(0,b.jsxs)(c,{children:[(0,b.jsx)(o,{id:`basic`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>変更履歴</CollapsibleTrigger>
      <CollapsiblePanel>
        12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>更改历史</CollapsibleTrigger>
      <CollapsiblePanel>
        12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>History</CollapsibleTrigger>
      <CollapsiblePanel>
        Maya changed the start date on 17 December. Owen added the terms of
        payment on 15 December.
      </CollapsiblePanel>
    </Collapsible>
  );
}`},needs:{parts:[],packages:[]},title:e.groups,note:e.groupsNote,of:C}),(0,b.jsx)(o,{id:`with-count`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2件">運用について</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="問い合わせ窓口" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="障害時の連絡手段" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2 项">关于运营</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="咨询窗口" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="故障时的联系方式" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2">Day to day</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="Who to contact" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="How to report an outage" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`},needs:{parts:[`list`],packages:[]},title:e.counted,of:w}),(0,b.jsx)(o,{id:`own-button`,code:{ja:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

export function OwnButton() {
  return (
    <Collapsible style={{ width: 420 }}>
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
      <CollapsiblePanel framed>
        12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

export function OwnButton() {
  return (
    <Collapsible style={{ width: 420 }}>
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
      <CollapsiblePanel framed>
        12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import { ChevronsUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Icon } from "./ui/icon";

export function OwnButton() {
  return (
    <Collapsible style={{ width: 420 }}>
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
      <CollapsiblePanel framed>
        Maya changed the start date on 17 December. Owen added the terms of
        payment on 15 December.
      </CollapsiblePanel>
    </Collapsible>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.own,note:e.ownNote,of:T}),(0,b.jsx)(o,{id:`disabled`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0件">その他</CollapsibleTrigger>
      <CollapsiblePanel>項目はありません</CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0 项">其他</CollapsibleTrigger>
      <CollapsiblePanel>没有内容</CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0">Other</CollapsibleTrigger>
      <CollapsiblePanel>Nothing here</CollapsiblePanel>
    </Collapsible>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:E}),(0,b.jsx)(o,{id:`checklist`,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>確認リスト</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3件">契約について</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="開始日の確認" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="支払い条件" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="解約時の取り扱い" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2件">運用について</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="問い合わせ窓口" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="障害時の連絡手段" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>确认清单</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3 项">关于合同</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="确认开始日期" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="付款条件" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="解约时的处理" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2 项">关于运营</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="咨询窗口" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="故障时的联系方式" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Checklist</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3">The contract</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Confirm the start date" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Terms of payment" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="What happens on cancellation" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2">Day to day</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Who to contact" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="How to report an outage" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`},needs:{parts:[`card`,`list`],packages:[]},title:e.scene,ground:`desk`,of:D})]})}export{O as default,x as meta};