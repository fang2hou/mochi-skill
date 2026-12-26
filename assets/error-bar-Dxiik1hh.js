import{Ms as e,ci as t,fr as n,oi as r,uc as i}from"./index-Bj-FjBIv.js";import{t as a}from"./error-bar-je7h1NUC.js";var o=i(),s={title:{ja:`エラーバー`,zh:`错误条`,en:`Error bar`},group:`display`,order:11},c=r({ja:{label:`ラベル`,labelNote:`先頭のラベルは画面の言語に従い、置き換えることもできます。`,usage:`使用量を読み込めませんでした`,offline:`オフライン`,kept:`接続が戻るまで、変更はこの端末に保存されます`,scene:`書き出しの失敗`,sceneNote:`何が起きたかを伝え、次にできることを添えます。`,retry:`再試行`,failed:`議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。`},zh:{label:`标签`,labelNote:`前面的标签跟随界面语言，也可以替换。`,usage:`未能读取用量`,offline:`离线`,kept:`恢复连接之前，更改会保存在本机`,scene:`导出失败`,sceneNote:`说明发生了什么，并给出下一步。`,retry:`重试`,failed:`未能导出会议纪要。请检查网络后重试。`},en:{label:`Label`,labelNote:`The label in front follows the language of the page and can be replaced.`,usage:`The usage could not be loaded`,offline:`Offline`,kept:`Changes stay on this device until you are back online`,scene:`An export that failed`,sceneNote:`Say what happened, and offer the next step.`,retry:`Try again`,failed:`The minutes could not be exported. Check your connection and try again.`}});function l(){let r=t(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(n,{title:r.label,props:[`badge`],note:r.labelNote,code:{ja:`import { ErrorBar } from "./ui/error-bar";

<ErrorBar>使用量を読み込めませんでした</ErrorBar>
<ErrorBar badge="オフライン">接続が戻るまで、変更はこの端末に保存されます</ErrorBar>`,zh:`import { ErrorBar } from "./ui/error-bar";

<ErrorBar>未能读取用量</ErrorBar>
<ErrorBar badge="离线">恢复连接之前，更改会保存在本机</ErrorBar>`,en:`import { ErrorBar } from "./ui/error-bar";

<ErrorBar>The usage could not be loaded</ErrorBar>
<ErrorBar badge="Offline">Changes stay on this device until you are back online</ErrorBar>`},children:[(0,o.jsx)(a,{children:r.usage}),(0,o.jsx)(a,{badge:r.offline,children:r.kept})]}),(0,o.jsx)(n,{title:r.scene,note:r.sceneNote,code:{ja:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

<div>
  <ErrorBar
    action={
      <Button tone="ghost" size="small">
        再試行
      </Button>
    }
  >
    議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。
  </ErrorBar>
</div>`,zh:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

<div>
  <ErrorBar
    action={
      <Button tone="ghost" size="small">
        重试
      </Button>
    }
  >
    未能导出会议纪要。请检查网络后重试。
  </ErrorBar>
</div>`,en:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

<div>
  <ErrorBar
    action={
      <Button tone="ghost" size="small">
        Try again
      </Button>
    }
  >
    The minutes could not be exported. Check your connection and try again.
  </ErrorBar>
</div>`},children:(0,o.jsx)(`div`,{className:`pv-error-bar-scene`,children:(0,o.jsx)(a,{action:(0,o.jsx)(e,{tone:`ghost`,size:`small`,children:r.retry}),children:r.failed})})})]})}export{l as default,s as meta};