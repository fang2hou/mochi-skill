import{$r as e,Fr as t,Gc as n,Kc as r,Lr as i,Ms as a,Oc as o,Rr as s,Si as c,Uc as l,ci as u,lc as d,mr as f,oi as p,pr as m,uc as h,ys as g}from"./index-D9v0Er-k.js";import{t as _}from"./refresh-cw-fUePZT3f.js";import{t as v}from"./empty-state-DJZjQNrq.js";var y={name:`file-search`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`circle`,{cx:`11.5`,cy:`14.5`,r:`2.5`,key:`1bq0ko`}],[`path`,{d:`M13.3 16.3 15 18`,key:`2quom7`}]]};y.node;var b=l(y),x=r(n(),1),S=h(),C={title:{ja:`スピナー`,zh:`加载指示`,en:`Spinner`},group:`display`,order:6},w=p({ja:{form:`かたち`,formNote:`お餅をこねるように、細く伸びてから、ふっくらまとまります。隣の文字と同じ色です。`,enlarged:`拡大`,placed:`置く場所`,placedNote:`読み上げるのは隣の言葉です。単体で使うときは名前を付けます。`,button:`ボタン`,badge:`バッジ`,field:`入力欄`,alone:`単体`,refresh:`最新の状態に更新`,checking:`確認中`,sending:`送信中`,syncing:`同期中`,address:`郵便番号`,addressValue:`150-0001`,addressNote:`住所を探しています`,loading:`読み込み中`,scene:`契約書を探す`,sceneNote:`結果が出る場所で待つので、画面の高さは変わりません。`,contracts:`契約書`,search:`もう一度探す`,searching:`契約書を探しています`,searchingText:`3年分の契約書を確認しています。`,none:`該当する契約書はありません`,noneText:`取引先の名前か、契約した年を変えてみてください。`},zh:{form:`形态`,formNote:`像揉年糕一样，先拉得细长，再收成软软的一团。颜色与旁边的文字相同。`,enlarged:`放大`,placed:`放在哪里`,placedNote:`屏幕朗读念的是旁边的文字；单独使用时要给它一个名称。`,button:`按钮`,badge:`徽标`,field:`输入框`,alone:`单独使用`,refresh:`刷新状态`,checking:`确认中`,sending:`发送中`,syncing:`同步中`,address:`邮政编码`,addressValue:`200040`,addressNote:`正在查找地址`,loading:`正在加载`,scene:`查找合同`,sceneNote:`就在结果出现的地方等待，页面高度不变。`,contracts:`合同`,search:`重新查找`,searching:`正在查找合同`,searchingText:`正在核对近三年的合同。`,none:`没有符合条件的合同`,noneText:`换一个客户名称或签约年份试试。`},en:{form:`Form`,formNote:`It is kneaded like dough: pulled long and thin, then gathered into a soft lump. It takes the colour of the text beside it.`,enlarged:`Enlarged`,placed:`Where it goes`,placedNote:`A screen reader reads the words beside it; on its own it needs a name.`,button:`Button`,badge:`Badge`,field:`Field`,alone:`Alone`,refresh:`Refresh status`,checking:`Checking`,sending:`Sending`,syncing:`Syncing`,address:`Postcode`,addressValue:`BS1 4DJ`,addressNote:`Looking up the address`,loading:`Loading`,scene:`Finding a contract`,sceneNote:`It waits where the results will be, so the page keeps its height.`,contracts:`Contracts`,search:`Search again`,searching:`Searching the contracts`,searchingText:`Going through the last three years.`,none:`No contract matches`,noneText:`Try another client name or another year.`}}),T=[12,14,16,20,24],E=[`neutral`,`accent`,`warning`,`success`,`ai`],D=4e3,O=e=>new Promise(t=>{window.setTimeout(t,e)});function k(){let e=u(w),n=i();return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(f,{title:e.form,props:[`size`],note:e.formNote,code:{ja:`import { type IconSize } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const sizes: readonly IconSize[] = [12, 14, 16, 20, 24];

{sizes.map((size) => (
  <div key={size}>
    <Spinner size={size} />
  </div>
))}

  <span>
    <Spinner size={24} />
  </span>`,zh:`import { type IconSize } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const sizes: readonly IconSize[] = [12, 14, 16, 20, 24];

{sizes.map((size) => (
  <div key={size}>
    <Spinner size={size} />
  </div>
))}

  <span>
    <Spinner size={24} />
  </span>`,en:`import { type IconSize } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const sizes: readonly IconSize[] = [12, 14, 16, 20, 24];

{sizes.map((size) => (
  <div key={size}>
    <Spinner size={size} />
  </div>
))}

  <span>
    <Spinner size={24} />
  </span>`},children:[T.map(e=>(0,S.jsx)(m,{name:String(e),children:(0,S.jsx)(s,{size:e})},e)),(0,S.jsx)(m,{label:e.enlarged,children:(0,S.jsx)(`span`,{className:`pv-spinner-large`,children:(0,S.jsx)(s,{size:24})})})]}),(0,S.jsxs)(f,{title:e.placed,props:[`label`],note:e.placedNote,code:{ja:`import { RefreshCw } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

const tones = ["neutral", "accent", "warning", "success", "ai"] as const;

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const refreshing = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={refreshing.state}
  workingLabel="確認中"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => void refreshing.run(() => wait(2600))}
>
  最新の状態に更新
</FeedbackButton>
<Button tone="ghost" leading={<Spinner />} disabled>
  送信中
</Button>
<Button tone="ai" size="small" leading={<Spinner />}>
  確認中
</Button>

{tones.map((tone) => (
  <Badge key={tone} tone={tone} leading={<Spinner size={12} />}>
    同期中
  </Badge>
))}
<Badge size="row" tone="ai" leading={<Spinner size={14} />}>
  同期中
</Badge>

<Input
  aria-label="郵便番号"
  defaultValue="150-0001"
  trailing={<Spinner label="住所を探しています" />}
/>
<Input
  size="compact"
  aria-label="郵便番号"
  defaultValue="150-0001"
  trailing={<Spinner size={12} label="住所を探しています" />}
/>

<Spinner size={20} label="読み込み中" />`,zh:`import { RefreshCw } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

const tones = ["neutral", "accent", "warning", "success", "ai"] as const;

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const refreshing = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={refreshing.state}
  workingLabel="确认中"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => void refreshing.run(() => wait(2600))}
>
  刷新状态
</FeedbackButton>
<Button tone="ghost" leading={<Spinner />} disabled>
  发送中
</Button>
<Button tone="ai" size="small" leading={<Spinner />}>
  确认中
</Button>

{tones.map((tone) => (
  <Badge key={tone} tone={tone} leading={<Spinner size={12} />}>
    同步中
  </Badge>
))}
<Badge size="row" tone="ai" leading={<Spinner size={14} />}>
  同步中
</Badge>

<Input
  aria-label="邮政编码"
  defaultValue="200040"
  trailing={<Spinner label="正在查找地址" />}
/>
<Input
  size="compact"
  aria-label="邮政编码"
  defaultValue="200040"
  trailing={<Spinner size={12} label="正在查找地址" />}
/>

<Spinner size={20} label="正在加载" />`,en:`import { RefreshCw } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

const tones = ["neutral", "accent", "warning", "success", "ai"] as const;

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const refreshing = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={refreshing.state}
  workingLabel="Checking"
  leading={<Icon icon={RefreshCw} />}
  onClick={() => void refreshing.run(() => wait(2600))}
>
  Refresh status
</FeedbackButton>
<Button tone="ghost" leading={<Spinner />} disabled>
  Sending
</Button>
<Button tone="ai" size="small" leading={<Spinner />}>
  Checking
</Button>

{tones.map((tone) => (
  <Badge key={tone} tone={tone} leading={<Spinner size={12} />}>
    Syncing
  </Badge>
))}
<Badge size="row" tone="ai" leading={<Spinner size={14} />}>
  Syncing
</Badge>

<Input
  aria-label="Postcode"
  defaultValue="BS1 4DJ"
  trailing={<Spinner label="Looking up the address" />}
/>
<Input
  size="compact"
  aria-label="Postcode"
  defaultValue="BS1 4DJ"
  trailing={<Spinner size={12} label="Looking up the address" />}
/>

<Spinner size={20} label="Loading" />`},children:[(0,S.jsxs)(m,{label:e.button,children:[(0,S.jsx)(t,{tone:`primary`,feedback:n.state,workingLabel:e.checking,leading:(0,S.jsx)(g,{icon:_}),onClick:()=>void n.run(()=>O(2600)),children:e.refresh}),(0,S.jsx)(a,{tone:`ghost`,leading:(0,S.jsx)(s,{}),disabled:!0,children:e.sending}),(0,S.jsx)(a,{tone:`ai`,size:`small`,leading:(0,S.jsx)(s,{}),children:e.checking})]}),(0,S.jsxs)(m,{label:e.badge,children:[E.map(t=>(0,S.jsx)(d,{tone:t,leading:(0,S.jsx)(s,{size:12}),children:e.syncing},t)),(0,S.jsx)(d,{size:`row`,tone:`ai`,leading:(0,S.jsx)(s,{size:14}),children:e.syncing})]}),(0,S.jsxs)(m,{label:e.field,children:[(0,S.jsx)(c,{className:`pv-spinner-field`,"aria-label":e.address,defaultValue:e.addressValue,trailing:(0,S.jsx)(s,{label:e.addressNote})}),(0,S.jsx)(c,{size:`compact`,className:`pv-spinner-field`,"aria-label":e.address,defaultValue:e.addressValue,trailing:(0,S.jsx)(s,{size:12,label:e.addressNote})})]}),(0,S.jsx)(m,{label:e.alone,children:(0,S.jsx)(s,{size:20,label:e.loading})})]}),(0,S.jsx)(f,{title:e.scene,note:e.sceneNote,code:{ja:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const searchMs = 4000;

function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), searchMs);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card outlined>
      <div>
        <strong>契約書</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          もう一度探す
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="契約書を探しています"
          description="3年分の契約書を確認しています。"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="該当する契約書はありません"
          description="取引先の名前か、契約した年を変えてみてください。"
        />
      )}
    </Card>
  );
}

<ContractSearch />`,zh:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const searchMs = 4000;

function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), searchMs);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card outlined>
      <div>
        <strong>合同</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          重新查找
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="正在查找合同"
          description="正在核对近三年的合同。"
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="没有符合条件的合同"
          description="换一个客户名称或签约年份试试。"
        />
      )}
    </Card>
  );
}

<ContractSearch />`,en:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

const searchMs = 4000;

function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), searchMs);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card outlined>
      <div>
        <strong>Contracts</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          Search again
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title="Searching the contracts"
          description="Going through the last three years."
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title="No contract matches"
          description="Try another client name or another year."
        />
      )}
    </Card>
  );
}

<ContractSearch />`},children:(0,S.jsx)(A,{})})]})}function A(){let t=u(w),[n,r]=(0,x.useState)(!0);return(0,x.useEffect)(()=>{if(!n)return;let e=window.setTimeout(()=>r(!1),D);return()=>window.clearTimeout(e)},[n]),(0,S.jsxs)(e,{outlined:!0,className:`pv-spinner-scene`,children:[(0,S.jsxs)(`div`,{className:`pv-spinner-scene__head`,children:[(0,S.jsx)(`strong`,{children:t.contracts}),(0,S.jsx)(a,{tone:`ghost`,size:`small`,leading:(0,S.jsx)(g,{icon:o}),disabled:n,focusableWhenDisabled:!0,onClick:()=>r(!0),children:t.search})]}),n?(0,S.jsx)(v,{role:`status`,icon:(0,S.jsx)(s,{size:24}),title:t.searching,description:t.searchingText},`searching`):(0,S.jsx)(v,{icon:b,title:t.none,description:t.noneText},`none`)]})}export{k as default,C as meta};