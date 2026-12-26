import{$r as e,Gc as t,Kc as n,Ms as r,Uc as i,ci as a,ii as o,li as s,mr as c,oi as l,pr as u,ri as d,uc as f}from"./index-DISv5XuY.js";/* empty css             */var p={name:`wifi-off`,size:24,node:[[`path`,{d:`M12 20h.01`,key:`zekei9`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`,key:`1bycff`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`,key:`1dl1wf`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`,key:`4k23kn`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`,key:`1grhjp`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`,key:`z3jwby`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};p.node;var m=i(p),h=n(t(),1),g=f(),_={title:{ja:`お知らせ`,zh:`提示栏`,en:`Notice`},group:`layout`,order:12},v=l({ja:{tones:`色調`,tonesNote:`色調に合わせて、アイコンと読み上げ方も変わります。`,readOnly2:`この文書は閲覧のみできます`,prices:`明日から新しい料金プランが適用されます`,drafted:`下書きを作成しました。内容をご確認ください`,allSaved:`すべての変更を保存しました`,notSaved:`別の画面で更新されたため、この内容は保存されていません`,payment:`お支払いを確認できませんでした`,withActions:`見出しと操作`,withActionsNote:`収まらないとき、ボタンは文の下に移ります。`,offline:`オフラインです`,offlineText:`接続が戻ると、変更を自動で保存します。`,close:`閉じる`,reconnect:`再接続`,scene:`文書の食い違い`,minutes:`議事録`,latest:`最新に切り替え`,keep:`この内容で上書き`,elsewhere:`別の画面で更新されました`,agreed:`公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。`},zh:{tones:`色调`,tonesNote:`图标与朗读方式随色调而定。`,readOnly2:`此文档仅供查看`,prices:`新的价格方案从明天起生效`,drafted:`草稿已生成，请确认内容`,allSaved:`所有更改都已保存`,notSaved:`文档已在别处更新，这里的内容尚未保存`,payment:`未能确认付款`,withActions:`标题与操作`,withActionsNote:`放不下时，按钮移到文字下面。`,offline:`当前离线`,offlineText:`恢复连接后，更改会自动保存。`,close:`关闭`,reconnect:`重新连接`,scene:`内容冲突`,minutes:`会议纪要`,latest:`切换到最新版本`,keep:`用这份内容覆盖`,elsewhere:`已在别处更新`,agreed:`双方同意于 3 月 10 日发布，并在 2 月内举办两场说明会。`},en:{tones:`Tones`,tonesNote:`The icon and the way it is read aloud follow the tone.`,readOnly2:`You can only read this document`,prices:`New prices apply from tomorrow`,drafted:`A draft is ready. Please look it over`,allSaved:`All changes saved`,notSaved:`It was changed elsewhere, so this version is not saved`,payment:`We could not confirm your payment`,withActions:`Title and actions`,withActionsNote:`When there is no room, the buttons go below the text.`,offline:`You are offline`,offlineText:`Your changes are saved as soon as you are back.`,close:`Close`,reconnect:`Reconnect`,scene:`Two versions of a document`,minutes:`Minutes`,latest:`Take the latest`,keep:`Keep this one`,elsewhere:`Changed in another window`,agreed:`We agreed to launch on 10 March and to hold two briefings in February.`}});function y(){let t=a(v),n=[[`neutral`,t.readOnly2],[`accent`,t.prices],[`ai`,t.drafted],[`success`,t.allSaved],[`warning`,t.notSaved],[`danger`,t.payment]],[i,l]=(0,h.useState)(!0);return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(c,{title:t.tones,props:[`tone`],note:t.tonesNote,code:{ja:`import { Notice, type NoticeTone } from "./ui/notice";

const notices: readonly (readonly [NoticeTone, string])[] = [
  ["neutral", "この文書は閲覧のみできます"],
  ["accent", "明日から新しい料金プランが適用されます"],
  ["ai", "下書きを作成しました。内容をご確認ください"],
  ["success", "すべての変更を保存しました"],
  ["warning", "別の画面で更新されたため、この内容は保存されていません"],
  ["danger", "お支払いを確認できませんでした"],
];

<div>
  {notices.map(([tone, text]) => (
    <Notice key={tone} tone={tone}>
      {text}
    </Notice>
  ))}
</div>`,zh:`import { Notice, type NoticeTone } from "./ui/notice";

const notices: readonly (readonly [NoticeTone, string])[] = [
  ["neutral", "此文档仅供查看"],
  ["accent", "新的价格方案从明天起生效"],
  ["ai", "草稿已生成，请确认内容"],
  ["success", "所有更改都已保存"],
  ["warning", "文档已在别处更新，这里的内容尚未保存"],
  ["danger", "未能确认付款"],
];

<div>
  {notices.map(([tone, text]) => (
    <Notice key={tone} tone={tone}>
      {text}
    </Notice>
  ))}
</div>`,en:`import { Notice, type NoticeTone } from "./ui/notice";

const notices: readonly (readonly [NoticeTone, string])[] = [
  ["neutral", "You can only read this document"],
  ["accent", "New prices apply from tomorrow"],
  ["ai", "A draft is ready. Please look it over"],
  ["success", "All changes saved"],
  ["warning", "It was changed elsewhere, so this version is not saved"],
  ["danger", "We could not confirm your payment"],
];

<div>
  {notices.map(([tone, text]) => (
    <Notice key={tone} tone={tone}>
      {text}
    </Notice>
  ))}
</div>`},children:(0,g.jsx)(`div`,{className:`pv-notice-stack`,children:n.map(([e,t])=>(0,g.jsx)(s,{tone:e,children:t},e))})}),(0,g.jsx)(c,{title:t.withActions,props:[`title`,`actions`],note:t.withActionsNote,code:{ja:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

{[640, 340].map((width) => (
  <div key={width}>
    <Notice
      tone="warning"
      title="オフラインです"
      icon={WifiOff}
      style={{ width }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            閉じる
          </Button>
          <Button tone="ghost" size="compact">
            再接続
          </Button>
        </>
      }
    >
      接続が戻ると、変更を自動で保存します。
    </Notice>
  </div>
))}`,zh:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

{[640, 340].map((width) => (
  <div key={width}>
    <Notice
      tone="warning"
      title="当前离线"
      icon={WifiOff}
      style={{ width }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            关闭
          </Button>
          <Button tone="ghost" size="compact">
            重新连接
          </Button>
        </>
      }
    >
      恢复连接后，更改会自动保存。
    </Notice>
  </div>
))}`,en:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

{[640, 340].map((width) => (
  <div key={width}>
    <Notice
      tone="warning"
      title="You are offline"
      icon={WifiOff}
      style={{ width }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            Close
          </Button>
          <Button tone="ghost" size="compact">
            Reconnect
          </Button>
        </>
      }
    >
      Your changes are saved as soon as you are back.
    </Notice>
  </div>
))}`},children:[640,340].map(e=>(0,g.jsx)(u,{measure:`${e}px`,children:(0,g.jsx)(s,{tone:`warning`,title:t.offline,icon:m,style:{width:e},actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{tone:`ghost`,size:`compact`,children:t.close}),(0,g.jsx)(r,{tone:`ghost`,size:`compact`,children:t.reconnect})]}),children:t.offlineText})},e))}),(0,g.jsx)(c,{title:t.scene,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

const [conflict, setConflict] = useState(true);

<div>
  <Card style={{ width: "min(100%, 720px)" }}>
    <CardHeader>
      <CardTitle>議事録</CardTitle>
    </CardHeader>
    {conflict && (
      <Notice
        tone="warning"
        actions={
          <>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              最新に切り替え
            </Button>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              この内容で上書き
            </Button>
          </>
        }
      >
        別の画面で更新されました
      </Notice>
    )}
    公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。
  </Card>
</div>`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

const [conflict, setConflict] = useState(true);

<div>
  <Card style={{ width: "min(100%, 720px)" }}>
    <CardHeader>
      <CardTitle>会议纪要</CardTitle>
    </CardHeader>
    {conflict && (
      <Notice
        tone="warning"
        actions={
          <>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              切换到最新版本
            </Button>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              用这份内容覆盖
            </Button>
          </>
        }
      >
        已在别处更新
      </Notice>
    )}
    双方同意于 3 月 10 日发布，并在 2 月内举办两场说明会。
  </Card>
</div>`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

const [conflict, setConflict] = useState(true);

<div>
  <Card style={{ width: "min(100%, 720px)" }}>
    <CardHeader>
      <CardTitle>Minutes</CardTitle>
    </CardHeader>
    {conflict && (
      <Notice
        tone="warning"
        actions={
          <>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              Take the latest
            </Button>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setConflict(false)}
            >
              Keep this one
            </Button>
          </>
        }
      >
        Changed in another window
      </Notice>
    )}
    We agreed to launch on 10 March and to hold two briefings in February.
  </Card>
</div>`},children:(0,g.jsx)(`div`,{className:`pv-desk`,children:(0,g.jsxs)(e,{style:{width:`min(100%, 720px)`},children:[(0,g.jsx)(d,{children:(0,g.jsx)(o,{children:t.minutes})}),i&&(0,g.jsx)(s,{tone:`warning`,actions:(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{tone:`ghost`,size:`compact`,onClick:()=>l(!1),children:t.latest}),(0,g.jsx)(r,{tone:`ghost`,size:`compact`,onClick:()=>l(!1),children:t.keep})]}),children:t.elsewhere}),t.agreed]})})})]})}export{y as default,_ as meta};