import{$c as e,Fs as t,Qc as n,Xc as r,ai as i,ci as a,di as o,dr as s,fr as c,oi as l,pc as u,pr as d,ti as f,ui as p}from"./index-DdVsLJx9.js";var m={name:`wifi-off`,size:24,node:[[`path`,{d:`M12 20h.01`,key:`zekei9`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`,key:`1bycff`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`,key:`1dl1wf`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`,key:`4k23kn`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`,key:`1grhjp`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`,key:`z3jwby`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};m.node;var h=r(m),g=e(n(),1),_=u(),v={title:{ja:`お知らせ`,zh:`提示栏`,en:`Notice`},group:`layout`,order:12},y=a({ja:{basic:`基本`,titled:`見出し付き`,ownIcon:`アイコンを替える`,noIcon:`アイコンなし`,narrow:`幅が狭いとき`,again:`もう一度表示`,tones:`色調`,tonesNote:`色調に合わせて、アイコンと読み上げ方も変わります。`,readOnly2:`この文書は閲覧のみできます`,prices:`明日から新しい料金プランが適用されます`,drafted:`下書きを作成しました。内容をご確認ください`,allSaved:`すべての変更を保存しました`,notSaved:`別の画面で更新されたため、この内容は保存されていません`,payment:`お支払いを確認できませんでした`,withActions:`操作付き`,withActionsNote:`収まらないとき、ボタンは文の下に移ります。`,offline:`オフラインです`,offlineText:`接続が戻ると、変更を自動で保存します。`,close:`閉じる`,reconnect:`再接続`,scene:`文書の食い違い`,minutes:`議事録`,latest:`最新に切り替え`,keep:`この内容で上書き`,elsewhere:`別の画面で更新されました`,agreed:`公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。`},zh:{basic:`基本用法`,titled:`带标题`,ownIcon:`更换图标`,noIcon:`不带图标`,narrow:`宽度较窄时`,again:`再显示一次`,tones:`色调`,tonesNote:`图标与朗读方式随色调而定。`,readOnly2:`此文档仅供查看`,prices:`新的价格方案从明天起生效`,drafted:`草稿已生成，请确认内容`,allSaved:`所有更改都已保存`,notSaved:`文档已在别处更新，这里的内容尚未保存`,payment:`未能确认付款`,withActions:`带操作`,withActionsNote:`放不下时，按钮移到文字下面。`,offline:`当前离线`,offlineText:`恢复连接后，更改会自动保存。`,close:`关闭`,reconnect:`重新连接`,scene:`内容冲突`,minutes:`会议纪要`,latest:`切换到最新版本`,keep:`用这份内容覆盖`,elsewhere:`已在别处更新`,agreed:`双方同意于 3 月 10 日发布，并在 2 月内举办两场说明会。`},en:{basic:`Basic`,titled:`With a title`,ownIcon:`Another icon`,noIcon:`Without an icon`,narrow:`In less room`,again:`Show it again`,tones:`Tones`,tonesNote:`The icon and the way it is read aloud follow the tone.`,readOnly2:`You can only read this document`,prices:`New prices apply from tomorrow`,drafted:`A draft is ready. Please look it over`,allSaved:`All changes saved`,notSaved:`It was changed elsewhere, so this version is not saved`,payment:`We could not confirm your payment`,withActions:`With actions`,withActionsNote:`When there is no room, the buttons go below the text.`,offline:`You are offline`,offlineText:`Your changes are saved as soon as you are back.`,close:`Close`,reconnect:`Reconnect`,scene:`Two versions of a document`,minutes:`Minutes`,latest:`Take the latest`,keep:`Keep this one`,elsewhere:`Changed in another window`,agreed:`We agreed to launch on 10 March and to hold two briefings in February.`}});function b(){let e=p(y);return(0,_.jsx)(o,{style:{width:640},children:e.readOnly2})}function x(){let e=p(y);return(0,_.jsxs)(d,{by:`tone`,wide:!0,children:[(0,_.jsx)(o,{tone:`neutral`,children:e.readOnly2}),(0,_.jsx)(o,{tone:`accent`,children:e.prices}),(0,_.jsx)(o,{tone:`ai`,children:e.drafted}),(0,_.jsx)(o,{tone:`success`,children:e.allSaved}),(0,_.jsx)(o,{tone:`warning`,children:e.notSaved}),(0,_.jsx)(o,{tone:`danger`,children:e.payment})]})}function S(){let e=p(y);return(0,_.jsx)(o,{tone:`warning`,title:e.offline,style:{width:640},children:e.offlineText})}function C(){let e=p(y);return(0,_.jsx)(o,{tone:`warning`,icon:h,style:{width:640},children:e.offlineText})}function w(){let e=p(y);return(0,_.jsx)(o,{tone:`accent`,icon:null,style:{width:640},children:e.prices})}function T(){let e=p(y);return(0,_.jsx)(o,{tone:`warning`,title:e.offline,icon:h,style:{width:640},actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(t,{tone:`ghost`,size:`compact`,children:e.close}),(0,_.jsx)(t,{tone:`ghost`,size:`compact`,children:e.reconnect})]}),children:e.offlineText})}function E(){let e=p(y);return(0,_.jsx)(o,{tone:`warning`,title:e.offline,icon:h,style:{width:340},actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(t,{tone:`ghost`,size:`compact`,children:e.close}),(0,_.jsx)(t,{tone:`ghost`,size:`compact`,children:e.reconnect})]}),children:e.offlineText})}function D(){let e=p(y),[n,r]=(0,g.useState)(!0);return(0,_.jsxs)(f,{style:{width:720},children:[(0,_.jsx)(i,{children:(0,_.jsx)(l,{children:e.minutes})}),n&&(0,_.jsx)(o,{tone:`warning`,actions:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(t,{tone:`ghost`,size:`compact`,onClick:()=>r(!1),children:e.latest}),(0,_.jsx)(t,{tone:`ghost`,size:`compact`,onClick:()=>r(!1),children:e.keep})]}),children:e.elsewhere}),e.agreed,!n&&(0,_.jsx)(t,{tone:`ghost`,size:`small`,onClick:()=>r(!0),children:e.again})]})}function O(){let e=p(y);return(0,_.jsxs)(c,{children:[(0,_.jsx)(s,{id:`basic`,code:{ja:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>この文書は閲覧のみできます</Notice>;
}`,zh:`import { Notice } from "./ui/notice";

export function Basic() {
  return <Notice style={{ width: 640 }}>此文档仅供查看</Notice>;
}`,en:`import { Notice } from "./ui/notice";

export function Basic() {
  return (
    <Notice style={{ width: 640 }}>You can only read this document</Notice>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:b}),(0,_.jsx)(s,{id:`tones`,code:{ja:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">この文書は閲覧のみできます</Notice>
      <Notice tone="accent">明日から新しい料金プランが適用されます</Notice>
      <Notice tone="ai">下書きを作成しました。内容をご確認ください</Notice>
      <Notice tone="success">すべての変更を保存しました</Notice>
      <Notice tone="warning">
        別の画面で更新されたため、この内容は保存されていません
      </Notice>
      <Notice tone="danger">お支払いを確認できませんでした</Notice>
    </div>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">此文档仅供查看</Notice>
      <Notice tone="accent">新的价格方案从明天起生效</Notice>
      <Notice tone="ai">草稿已生成，请确认内容</Notice>
      <Notice tone="success">所有更改都已保存</Notice>
      <Notice tone="warning">文档已在别处更新，这里的内容尚未保存</Notice>
      <Notice tone="danger">未能确认付款</Notice>
    </div>
  );
}`,en:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">You can only read this document</Notice>
      <Notice tone="accent">New prices apply from tomorrow</Notice>
      <Notice tone="ai">A draft is ready. Please look it over</Notice>
      <Notice tone="success">All changes saved</Notice>
      <Notice tone="warning">
        It was changed elsewhere, so this version is not saved
      </Notice>
      <Notice tone="danger">We could not confirm your payment</Notice>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.tones,note:e.tonesNote,of:x}),(0,_.jsx)(s,{id:`with-title`,code:{ja:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="オフラインです" style={{ width: 640 }}>
      接続が戻ると、変更を自動で保存します。
    </Notice>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="当前离线" style={{ width: 640 }}>
      恢复连接后，更改会自动保存。
    </Notice>
  );
}`,en:`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="You are offline" style={{ width: 640 }}>
      Your changes are saved as soon as you are back.
    </Notice>
  );
}`},needs:{parts:[],packages:[]},title:e.titled,of:S}),(0,_.jsx)(s,{id:`own-icon`,code:{ja:`import { WifiOff } from "lucide-react";
import { Notice } from "./ui/notice";

export function OwnIcon() {
  return (
    <Notice tone="warning" icon={WifiOff} style={{ width: 640 }}>
      接続が戻ると、変更を自動で保存します。
    </Notice>
  );
}`,zh:`import { WifiOff } from "lucide-react";
import { Notice } from "./ui/notice";

export function OwnIcon() {
  return (
    <Notice tone="warning" icon={WifiOff} style={{ width: 640 }}>
      恢复连接后，更改会自动保存。
    </Notice>
  );
}`,en:`import { WifiOff } from "lucide-react";
import { Notice } from "./ui/notice";

export function OwnIcon() {
  return (
    <Notice tone="warning" icon={WifiOff} style={{ width: 640 }}>
      Your changes are saved as soon as you are back.
    </Notice>
  );
}`},needs:{parts:[],packages:[]},title:e.ownIcon,of:C}),(0,_.jsx)(s,{id:`no-icon`,code:{ja:`import { Notice } from "./ui/notice";

export function NoIcon() {
  return (
    <Notice tone="accent" icon={null} style={{ width: 640 }}>
      明日から新しい料金プランが適用されます
    </Notice>
  );
}`,zh:`import { Notice } from "./ui/notice";

export function NoIcon() {
  return (
    <Notice tone="accent" icon={null} style={{ width: 640 }}>
      新的价格方案从明天起生效
    </Notice>
  );
}`,en:`import { Notice } from "./ui/notice";

export function NoIcon() {
  return (
    <Notice tone="accent" icon={null} style={{ width: 640 }}>
      New prices apply from tomorrow
    </Notice>
  );
}`},needs:{parts:[],packages:[]},title:e.noIcon,of:w}),(0,_.jsx)(s,{id:`with-actions`,code:{ja:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="オフラインです"
      icon={WifiOff}
      style={{ width: 640 }}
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
  );
}`,zh:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="当前离线"
      icon={WifiOff}
      style={{ width: 640 }}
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
  );
}`,en:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="You are offline"
      icon={WifiOff}
      style={{ width: 640 }}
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
  );
}`},needs:{parts:[`button`],packages:[]},title:e.withActions,of:T}),(0,_.jsx)(s,{id:`narrow`,code:{ja:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="オフラインです"
      icon={WifiOff}
      style={{ width: 340 }}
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
  );
}`,zh:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="当前离线"
      icon={WifiOff}
      style={{ width: 340 }}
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
  );
}`,en:`import { WifiOff } from "lucide-react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="You are offline"
      icon={WifiOff}
      style={{ width: 340 }}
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
  );
}`},needs:{parts:[`button`],packages:[]},title:e.narrow,note:e.withActionsNote,of:E}),(0,_.jsx)(s,{id:`conflict`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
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
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          もう一度表示
        </Button>
      )}
    </Card>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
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
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          再显示一次
        </Button>
      )}
    </Card>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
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
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          Show it again
        </Button>
      )}
    </Card>
  );
}`},needs:{parts:[`button`,`card`],packages:[]},title:e.scene,ground:`desk`,of:D})]})}export{O as default,v as meta};