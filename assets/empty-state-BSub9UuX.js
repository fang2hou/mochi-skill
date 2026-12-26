import{$r as e,Ms as t,Uc as n,ci as r,ii as i,jc as a,mr as o,oi as s,ri as c,uc as l,ys as u}from"./index-DISv5XuY.js";import{t as d}from"./plus-Wkx5jb9Y.js";import{t as f}from"./empty-state-BuKu_69i.js";/* empty css             */var p={name:`search-x`,size:24,node:[[`path`,{d:`m13.5 8.5-5 5`,key:`1cs55j`}],[`path`,{d:`m8.5 8.5 5 5`,key:`a8mexj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`path`,{d:`m21 21-4.3-4.3`,key:`1qie3q`}]]};p.node;var m=n(p),h=l(),g={title:{ja:`空の状態`,zh:`空状态`,en:`Empty state`},group:`layout`,order:14},_=s({ja:{forms:`必要なものだけを使う`,formsNote:`アイコン、見出し、説明、操作は、どれも省けます。`,documents:`文書`,none:`文書はまだありません`,noneText:`書いた文書はここに並びます。ファイルから取り込むこともできます。`,importIt:`取り込む`,create:`新規作成`,results:`検索結果`,noMatch:`「見積もり」に一致する文書はありません`,nothing:`該当なし`},zh:{forms:`按需要取用`,formsNote:`图标、标题、说明、操作都可以省略。`,documents:`文档`,none:`还没有文档`,noneText:`写好的文档会列在这里，也可以从文件导入。`,importIt:`导入`,create:`新建`,results:`搜索结果`,noMatch:`没有与“报价”匹配的文档`,nothing:`没有结果`},en:{forms:`Only what is needed`,formsNote:`Icon, title, description and actions can each be left out.`,documents:`Documents`,none:`No documents yet`,noneText:`What you write appears here. You can also import a file.`,importIt:`Import`,create:`New document`,results:`Results`,noMatch:`No document matches “quote”`,nothing:`Nothing found`}});function v(){let n=r(_);return(0,h.jsx)(o,{title:n.forms,props:[`icon`,`title`,`description`,`actions`],note:n.formsNote,code:{ja:`import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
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
    <Card>
      <CardHeader>
        <CardTitle>検索結果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchX} title="「見積もり」に一致する文書はありません" />
    </Card>
    <Card>
      <EmptyState title="該当なし" />
    </Card>
  </div>
</div>`,zh:`import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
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
    <Card>
      <CardHeader>
        <CardTitle>搜索结果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchX} title="没有与“报价”匹配的文档" />
    </Card>
    <Card>
      <EmptyState title="没有结果" />
    </Card>
  </div>
</div>`,en:`import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

<div>
  <div>
    <Card>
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
    <Card>
      <CardHeader>
        <CardTitle>Results</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchX} title="No document matches “quote”" />
    </Card>
    <Card>
      <EmptyState title="Nothing found" />
    </Card>
  </div>
</div>`},children:(0,h.jsx)(`div`,{className:`pv-desk`,children:(0,h.jsxs)(`div`,{className:`pv-empty-state`,children:[(0,h.jsxs)(e,{children:[(0,h.jsx)(c,{children:(0,h.jsx)(i,{children:n.documents})}),(0,h.jsx)(f,{icon:a,title:n.none,description:n.noneText,actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(t,{tone:`ghost`,children:n.importIt}),(0,h.jsx)(t,{tone:`primary`,leading:(0,h.jsx)(u,{icon:d}),children:n.create})]})})]}),(0,h.jsxs)(e,{children:[(0,h.jsx)(c,{children:(0,h.jsx)(i,{children:n.results})}),(0,h.jsx)(f,{icon:m,title:n.noMatch})]}),(0,h.jsx)(e,{children:(0,h.jsx)(f,{title:n.nothing})})]})})})}export{v as default,g as meta};