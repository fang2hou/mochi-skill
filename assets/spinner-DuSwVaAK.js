import{Ci as e,Fr as t,Kc as n,Lr as r,Ns as i,Rr as a,Wc as o,bs as s,dc as c,dr as l,ei as u,kc as d,li as f,qc as p,si as m,uc as h,ur as g}from"./index-CxtscAyn.js";import{t as _}from"./refresh-cw-BwfzT1VN.js";import{t as v}from"./empty-state-B6zrztqI.js";var y={name:`file-search`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`circle`,{cx:`11.5`,cy:`14.5`,r:`2.5`,key:`1bq0ko`}],[`path`,{d:`M13.3 16.3 15 18`,key:`2quom7`}]]};y.node;var b=o(y),x=p(n(),1),S=c(),C={title:{ja:`スピナー`,zh:`加载指示`,en:`Spinner`},group:`display`,order:6},w=m({ja:{sizes:`サイズ`,sizesNote:`12、14、16、20、24 px。`,leading:`ボタンの先頭`,form:`かたち`,formNote:`お餅をこねるように、細く伸びてから、ふっくらまとまります。隣の文字と同じ色です。`,enlarged:`拡大`,button:`ボタン`,badge:`バッジ`,field:`入力欄`,refresh:`最新の状態に更新`,checking:`確認中`,sending:`送信中`,syncing:`同期中`,address:`郵便番号`,addressValue:`150-0001`,addressNote:`住所を探しています`,loading:`読み込み中`,scene:`契約書を探す`,sceneNote:`結果が出る場所で待つので、画面の高さは変わりません。`,contracts:`契約書`,search:`もう一度探す`,searching:`契約書を探しています`,searchingText:`3年分の契約書を確認しています。`,none:`該当する契約書はありません`,noneText:`取引先の名前か、契約した年を変えてみてください。`},zh:{sizes:`尺寸`,sizesNote:`12、14、16、20、24 px。`,leading:`按钮开头`,form:`形态`,formNote:`像揉年糕一样，先拉得细长，再收成软软的一团。颜色与旁边的文字相同。`,enlarged:`放大`,button:`按钮`,badge:`徽标`,field:`输入框`,refresh:`刷新状态`,checking:`确认中`,sending:`发送中`,syncing:`同步中`,address:`邮政编码`,addressValue:`200040`,addressNote:`正在查找地址`,loading:`正在加载`,scene:`查找合同`,sceneNote:`就在结果出现的地方等待，页面高度不变。`,contracts:`合同`,search:`重新查找`,searching:`正在查找合同`,searchingText:`正在核对近三年的合同。`,none:`没有符合条件的合同`,noneText:`换一个客户名称或签约年份试试。`},en:{sizes:`Sizes`,sizesNote:`12, 14, 16, 20 and 24 px.`,leading:`Before a label`,form:`Form`,formNote:`It is kneaded like dough: pulled long and thin, then gathered into a soft lump. It takes the colour of the text beside it.`,enlarged:`Enlarged`,button:`Button`,badge:`Badge`,field:`Field`,refresh:`Refresh status`,checking:`Checking`,sending:`Sending`,syncing:`Syncing`,address:`Postcode`,addressValue:`BS1 4DJ`,addressNote:`Looking up the address`,loading:`Loading`,scene:`Finding a contract`,sceneNote:`It waits where the results will be, so the page keeps its height.`,contracts:`Contracts`,search:`Search again`,searching:`Searching the contracts`,searchingText:`Going through the last three years.`,none:`No contract matches`,noneText:`Try another client name or another year.`}});function T(){let e=f(w);return(0,S.jsx)(a,{size:20,label:e.loading})}function E(){return(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--space-12)`},children:[(0,S.jsx)(a,{size:12}),(0,S.jsx)(a,{size:14}),(0,S.jsx)(a,{size:16}),(0,S.jsx)(a,{size:20}),(0,S.jsx)(a,{size:24})]})}function D(){return(0,S.jsx)(a,{size:24,style:{width:72,height:72,color:`var(--color-accent)`}})}function O(){let e=f(w),{state:n,run:i}=r(),a=()=>new Promise(e=>setTimeout(e,2600));return(0,S.jsx)(t,{tone:`primary`,feedback:n,workingLabel:e.checking,leading:(0,S.jsx)(s,{icon:_}),onClick:()=>void i(a),children:e.refresh})}function k(){let e=f(w);return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,S.jsx)(i,{tone:`ghost`,leading:(0,S.jsx)(a,{}),disabled:!0,children:e.sending}),(0,S.jsx)(i,{tone:`ai`,size:`small`,leading:(0,S.jsx)(a,{}),children:e.checking})]})}function A(){let e=f(w);return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--space-5)`},children:[(0,S.jsx)(h,{tone:`neutral`,leading:(0,S.jsx)(a,{size:12}),children:e.syncing}),(0,S.jsx)(h,{tone:`accent`,leading:(0,S.jsx)(a,{size:12}),children:e.syncing}),(0,S.jsx)(h,{tone:`warning`,leading:(0,S.jsx)(a,{size:12}),children:e.syncing}),(0,S.jsx)(h,{tone:`success`,leading:(0,S.jsx)(a,{size:12}),children:e.syncing}),(0,S.jsx)(h,{tone:`ai`,leading:(0,S.jsx)(a,{size:12}),children:e.syncing}),(0,S.jsx)(h,{size:`row`,tone:`ai`,leading:(0,S.jsx)(a,{size:14}),children:e.syncing})]})}function j(){let t=f(w);return(0,S.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,width:200},children:[(0,S.jsx)(e,{"aria-label":t.address,defaultValue:t.addressValue,trailing:(0,S.jsx)(a,{label:t.addressNote})}),(0,S.jsx)(e,{size:`compact`,"aria-label":t.address,defaultValue:t.addressValue,trailing:(0,S.jsx)(a,{size:12,label:t.addressNote})})]})}function M(){let e=f(w),[t,n]=(0,x.useState)(!0);return(0,x.useEffect)(()=>{if(!t)return;let e=window.setTimeout(()=>n(!1),4e3);return()=>window.clearTimeout(e)},[t]),(0,S.jsxs)(u,{outlined:!0,style:{display:`grid`,gap:`var(--space-8)`,width:`100%`,maxWidth:420},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--space-6)`},children:[(0,S.jsx)(`strong`,{children:e.contracts}),(0,S.jsx)(i,{tone:`ghost`,size:`small`,leading:(0,S.jsx)(s,{icon:d}),disabled:t,focusableWhenDisabled:!0,onClick:()=>n(!0),children:e.search})]}),t?(0,S.jsx)(v,{role:`status`,icon:(0,S.jsx)(a,{size:24}),title:e.searching,description:e.searchingText},`searching`):(0,S.jsx)(v,{icon:b,title:e.none,description:e.noneText},`none`)]})}function N(){let e=f(w);return(0,S.jsxs)(l,{children:[(0,S.jsx)(g,{id:`basic`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="読み込み中" />;
}`,zh:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="正在加载" />;
}`,en:`import { Spinner } from "./ui/spinner";

export function Basic() {
  return <Spinner size={20} label="Loading" />;
}`},needs:[],title:e.form,note:e.formNote,of:T}),(0,S.jsx)(g,{id:`sizes`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-12)" }}
    >
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,zh:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-12)" }}
    >
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`,en:`import { Spinner } from "./ui/spinner";

export function Sizes() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-12)" }}
    >
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}`},needs:[],title:e.sizes,note:e.sizesNote,of:E}),(0,S.jsx)(g,{id:`enlarged`,code:{ja:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent)" }}
    />
  );
}`,zh:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent)" }}
    />
  );
}`,en:`import { Spinner } from "./ui/spinner";

export function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent)" }}
    />
  );
}`},needs:[],title:e.enlarged,of:D}),(0,S.jsx)(g,{id:`in-button`,code:{ja:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="確認中"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      最新の状態に更新
    </FeedbackButton>
  );
}`,zh:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="确认中"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      刷新状态
    </FeedbackButton>
  );
}`,en:`import { RefreshCw } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function InButton() {
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel="Checking"
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      Refresh status
    </FeedbackButton>
  );
}`},needs:[`feedback`],title:e.button,of:O}),(0,S.jsx)(g,{id:`leading`,code:{ja:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        送信中
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        確認中
      </Button>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        发送中
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        确认中
      </Button>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

export function Leading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        Sending
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        Checking
      </Button>
    </div>
  );
}`},needs:[`button`],title:e.leading,of:k}),(0,S.jsx)(g,{id:`in-badge`,code:{ja:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="accent" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        同期中
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        同期中
      </Badge>
    </div>
  );
}`,zh:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="accent" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        同步中
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        同步中
      </Badge>
    </div>
  );
}`,en:`import { Badge } from "./ui/badge";
import { Spinner } from "./ui/spinner";

export function InBadge() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="accent" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        Syncing
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        Syncing
      </Badge>
    </div>
  );
}`},needs:[`badge`],title:e.badge,of:A}),(0,S.jsx)(g,{id:`in-field`,code:{ja:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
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
    </div>
  );
}`,zh:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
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
    </div>
  );
}`,en:`import { Input } from "./ui/input";
import { Spinner } from "./ui/spinner";

export function InField() {
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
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
    </div>
  );
}`},needs:[`input`],title:e.field,of:j}),(0,S.jsx)(g,{id:`contract-search`,code:{ja:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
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
}`,zh:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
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
}`,en:`import { FileSearch, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";
import { Spinner } from "./ui/spinner";

export function ContractSearch() {
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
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
}`},needs:[`button`,`card`,`empty-state`],title:e.scene,note:e.sceneNote,of:M})]})}export{N as default,C as meta};