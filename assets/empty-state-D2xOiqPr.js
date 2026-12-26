import{Mc as e,Ns as t,Rr as n,Wc as r,ai as i,bs as a,dc as o,dr as s,ei as c,ii as l,li as u,si as d,ur as f}from"./index-C_J_fNEJ.js";import{t as p}from"./plus-Blw1gKrH.js";import{t as m}from"./empty-state-3WVOxa7n.js";var h={name:`search-x`,size:24,node:[[`path`,{d:`m13.5 8.5-5 5`,key:`1cs55j`}],[`path`,{d:`m8.5 8.5 5 5`,key:`a8mexj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`path`,{d:`m21 21-4.3-4.3`,key:`1qie3q`}]]};h.node;var g=r(h),_=o(),v={title:{ja:`空の状態`,zh:`空状态`,en:`Empty state`},group:`layout`,order:14},y=d({ja:{basic:`基本`,forms:`アイコンと見出しだけ`,titleOnly:`見出しだけ`,loading:`検索中`,searching:`文書を検索しています`,documents:`文書`,none:`文書はまだありません`,noneText:`書いた文書はここに並びます。ファイルから取り込むこともできます。`,importIt:`取り込む`,create:`新規作成`,results:`検索結果`,noMatch:`「見積もり」に一致する文書はありません`,nothing:`該当なし`},zh:{basic:`基本用法`,forms:`只有图标和标题`,titleOnly:`只有标题`,loading:`搜索中`,searching:`正在搜索文档`,documents:`文档`,none:`还没有文档`,noneText:`写好的文档会列在这里，也可以从文件导入。`,importIt:`导入`,create:`新建`,results:`搜索结果`,noMatch:`没有与“报价”匹配的文档`,nothing:`没有结果`},en:{basic:`Basic`,forms:`Icon and title`,titleOnly:`Title alone`,loading:`While it searches`,searching:`Searching the documents`,documents:`Documents`,none:`No documents yet`,noneText:`What you write appears here. You can also import a file.`,importIt:`Import`,create:`New document`,results:`Results`,noMatch:`No document matches “quote”`,nothing:`Nothing found`}});function b(){let n=u(y);return(0,_.jsxs)(c,{style:{width:420},children:[(0,_.jsx)(l,{children:(0,_.jsx)(i,{children:n.documents})}),(0,_.jsx)(m,{icon:e,title:n.none,description:n.noneText,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(t,{tone:`ghost`,children:n.importIt}),(0,_.jsx)(t,{tone:`primary`,leading:(0,_.jsx)(a,{icon:p}),children:n.create})]})})]})}function x(){let e=u(y);return(0,_.jsxs)(c,{style:{width:420},children:[(0,_.jsx)(l,{children:(0,_.jsx)(i,{children:e.results})}),(0,_.jsx)(m,{icon:g,title:e.noMatch})]})}function S(){let e=u(y);return(0,_.jsx)(c,{style:{width:420},children:(0,_.jsx)(m,{title:e.nothing})})}function C(){let e=u(y);return(0,_.jsx)(c,{style:{width:420},children:(0,_.jsx)(m,{icon:(0,_.jsx)(n,{size:24}),title:e.searching})})}function w(){let e=u(y);return(0,_.jsxs)(s,{children:[(0,_.jsx)(f,{id:`basic`,code:{ja:`import { FileText, Plus } from "lucide-react";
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
}`},needs:[`button`,`card`],title:e.basic,ground:`desk`,of:b}),(0,_.jsx)(f,{id:`icon-and-title`,code:{ja:`import { SearchX } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>検索結果</CardTitle>
      </CardHeader>
      <EmptyState
        icon={SearchX}
        title="「見積もり」に一致する文書はありません"
      />
    </Card>
  );
}`,zh:`import { SearchX } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>搜索结果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchX} title="没有与“报价”匹配的文档" />
    </Card>
  );
}`,en:`import { SearchX } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Results</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchX} title="No document matches “quote”" />
    </Card>
  );
}`},needs:[`card`],title:e.forms,ground:`desk`,of:x}),(0,_.jsx)(f,{id:`title-only`,code:{ja:`import { Card } from "./ui/card";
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
}`},needs:[`card`],title:e.titleOnly,ground:`desk`,of:S}),(0,_.jsx)(f,{id:`searching`,code:{ja:`import { Card } from "./ui/card";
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
}`},needs:[`card`,`spinner`],title:e.loading,ground:`desk`,of:C})]})}export{w as default,v as meta};