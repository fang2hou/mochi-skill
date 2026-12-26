import{t as e}from"./search-x-duotone-TjpGXKkY.js";import{Ps as t,Rc as n,ai as r,ci as i,dr as a,fc as o,fr as s,oi as c,ti as l,ui as u,xs as d,zr as f}from"./index-C4WDyg1P.js";import{t as p}from"./plus-DwWad40m.js";import{t as m}from"./empty-state-0TR1xA0w.js";var h=o(),g={title:{ja:`空の状態`,zh:`空状态`,en:`Empty state`},group:`layout`,order:14},_=i({ja:{basic:`基本`,forms:`アイコンと見出しだけ`,titleOnly:`見出しだけ`,loading:`検索中`,searching:`文書を検索しています`,documents:`文書`,none:`文書はまだありません`,noneText:`書いた文書はここに並びます。ファイルから取り込むこともできます。`,importIt:`取り込む`,create:`新規作成`,results:`検索結果`,noMatch:`「見積もり」に一致する文書はありません`,nothing:`該当なし`},zh:{basic:`基本用法`,forms:`只有图标和标题`,titleOnly:`只有标题`,loading:`搜索中`,searching:`正在搜索文档`,documents:`文档`,none:`还没有文档`,noneText:`写好的文档会列在这里，也可以从文件导入。`,importIt:`导入`,create:`新建`,results:`搜索结果`,noMatch:`没有与“报价”匹配的文档`,nothing:`没有结果`},en:{basic:`Basic`,forms:`Icon and title`,titleOnly:`Title alone`,loading:`While it searches`,searching:`Searching the documents`,documents:`Documents`,none:`No documents yet`,noneText:`What you write appears here. You can also import a file.`,importIt:`Import`,create:`New document`,results:`Results`,noMatch:`No document matches “quote”`,nothing:`Nothing found`}});function v(){let e=u(_);return(0,h.jsxs)(l,{style:{width:420},children:[(0,h.jsx)(r,{children:(0,h.jsx)(c,{children:e.documents})}),(0,h.jsx)(m,{icon:n,title:e.none,description:e.noneText,actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(t,{tone:`ghost`,children:e.importIt}),(0,h.jsx)(t,{tone:`primary`,leading:(0,h.jsx)(d,{icon:p}),children:e.create})]})})]})}function y(){let t=u(_);return(0,h.jsxs)(l,{style:{width:420},children:[(0,h.jsx)(r,{children:(0,h.jsx)(c,{children:t.results})}),(0,h.jsx)(m,{icon:e,title:t.noMatch})]})}function b(){let e=u(_);return(0,h.jsx)(l,{style:{width:420},children:(0,h.jsx)(m,{title:e.nothing})})}function x(){let e=u(_);return(0,h.jsx)(l,{style:{width:420},children:(0,h.jsx)(m,{icon:(0,h.jsx)(f,{size:24}),title:e.searching})})}function S(){let e=u(_);return(0,h.jsxs)(s,{children:[(0,h.jsx)(a,{id:`basic`,code:{ja:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>文書</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="文書はまだありません"
        description="書いた文書はここに並びます。ファイルから取り込むこともできます。"
        actions={
          <>
            <Button tone="ghost">取り込む</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新規作成
            </Button>
          </>
        }
      />
    </Card>
  );
}`,zh:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>文档</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="还没有文档"
        description="写好的文档会列在这里，也可以从文件导入。"
        actions={
          <>
            <Button tone="ghost">导入</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新建
            </Button>
          </>
        }
      />
    </Card>
  );
}`,en:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="No documents yet"
        description="What you write appears here. You can also import a file."
        actions={
          <>
            <Button tone="ghost">Import</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              New document
            </Button>
          </>
        }
      />
    </Card>
  );
}`},needs:{parts:[`button`,`card`],packages:[]},title:e.basic,ground:`desk`,of:v}),(0,h.jsx)(a,{id:`icon-and-title`,code:{ja:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>検索結果</CardTitle>
      </CardHeader>
      <EmptyState
        icon={SearchXDuotone}
        title="「見積もり」に一致する文書はありません"
      />
    </Card>
  );
}`,zh:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>搜索结果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="没有与“报价”匹配的文档" />
    </Card>
  );
}`,en:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Results</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="No document matches “quote”" />
    </Card>
  );
}`},needs:{parts:[`card`],packages:[`lucide-extended-react`]},title:e.forms,ground:`desk`,of:y}),(0,h.jsx)(a,{id:`title-only`,code:{ja:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="該当なし" />
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="没有结果" />
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="Nothing found" />
    </Card>
  );
}`},needs:{parts:[`card`],packages:[]},title:e.titleOnly,ground:`desk`,of:b}),(0,h.jsx)(a,{id:`searching`,code:{ja:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="文書を検索しています" />
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="正在搜索文档" />
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState
        icon={<Spinner size={24} />}
        title="Searching the documents"
      />
    </Card>
  );
}`},needs:{parts:[`card`,`spinner`],packages:[]},title:e.loading,ground:`desk`,of:x})]})}export{S as default,g as meta};