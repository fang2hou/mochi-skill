import{Fs as e,ci as t,dr as n,fr as r,pc as i,ui as a}from"./index-BarDOCiV.js";import{t as o}from"./error-bar-a6PAEiAy.js";var s=i(),c={title:{ja:`エラーバー`,zh:`错误条`,en:`Error bar`},group:`display`,order:11},l=t({ja:{basic:`基本`,label:`ラベル`,labelNote:`先頭のラベルは画面の言語に従い、置き換えることもできます。`,usage:`使用量を読み込めませんでした`,offline:`オフライン`,kept:`接続が戻るまで、変更はこの端末に保存されます`,scene:`書き出しの失敗`,sceneNote:`何が起きたかを伝え、次にできることを添えます。`,retry:`再試行`,failed:`議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。`},zh:{basic:`基本用法`,label:`标签`,labelNote:`前面的标签跟随界面语言，也可以替换。`,usage:`未能读取用量`,offline:`离线`,kept:`恢复连接之前，更改会保存在本机`,scene:`导出失败`,sceneNote:`说明发生了什么，并给出下一步。`,retry:`重试`,failed:`未能导出会议纪要。请检查网络后重试。`},en:{basic:`Basic`,label:`Label`,labelNote:`The label in front follows the language of the page and can be replaced.`,usage:`The usage could not be loaded`,offline:`Offline`,kept:`Changes stay on this device until you are back online`,scene:`An export that failed`,sceneNote:`Say what happened, and offer the next step.`,retry:`Try again`,failed:`The minutes could not be exported. Check your connection and try again.`}});function u(){let e=a(l);return(0,s.jsx)(o,{children:e.usage})}function d(){let e=a(l);return(0,s.jsx)(o,{badge:e.offline,children:e.kept})}function f(){let t=a(l);return(0,s.jsx)(o,{style:{width:440},action:(0,s.jsx)(e,{tone:`ghost`,size:`small`,children:t.retry}),children:t.failed})}function p(){let e=a(l);return(0,s.jsxs)(r,{children:[(0,s.jsx)(n,{id:`basic`,code:{ja:`import { ErrorBar } from "./ui/error-bar";

export function Basic() {
  return <ErrorBar>使用量を読み込めませんでした</ErrorBar>;
}`,zh:`import { ErrorBar } from "./ui/error-bar";

export function Basic() {
  return <ErrorBar>未能读取用量</ErrorBar>;
}`,en:`import { ErrorBar } from "./ui/error-bar";

export function Basic() {
  return <ErrorBar>The usage could not be loaded</ErrorBar>;
}`},needs:{parts:[],packages:[]},title:e.basic,of:u}),(0,s.jsx)(n,{id:`own-label`,code:{ja:`import { ErrorBar } from "./ui/error-bar";

export function OwnLabel() {
  return (
    <ErrorBar badge="オフライン">
      接続が戻るまで、変更はこの端末に保存されます
    </ErrorBar>
  );
}`,zh:`import { ErrorBar } from "./ui/error-bar";

export function OwnLabel() {
  return <ErrorBar badge="离线">恢复连接之前，更改会保存在本机</ErrorBar>;
}`,en:`import { ErrorBar } from "./ui/error-bar";

export function OwnLabel() {
  return (
    <ErrorBar badge="Offline">
      Changes stay on this device until you are back online
    </ErrorBar>
  );
}`},needs:{parts:[],packages:[]},title:e.label,note:e.labelNote,of:d}),(0,s.jsx)(n,{id:`export-failed`,code:{ja:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

export function ExportFailed() {
  return (
    <ErrorBar
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="small">
          再試行
        </Button>
      }
    >
      議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。
    </ErrorBar>
  );
}`,zh:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

export function ExportFailed() {
  return (
    <ErrorBar
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="small">
          重试
        </Button>
      }
    >
      未能导出会议纪要。请检查网络后重试。
    </ErrorBar>
  );
}`,en:`import { Button } from "./ui/button";
import { ErrorBar } from "./ui/error-bar";

export function ExportFailed() {
  return (
    <ErrorBar
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="small">
          Try again
        </Button>
      }
    >
      The minutes could not be exported. Check your connection and try again.
    </ErrorBar>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:f})]})}export{p as default,c as meta};