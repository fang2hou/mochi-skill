import{$c as e,Bn as t,Qc as n,Vn as r,ci as i,dr as a,fr as o,pc as s,ui as c,zn as l}from"./index-BarDOCiV.js";var u=e(n(),1),d=s(),f={title:{ja:`チェックボックス`,zh:`复选框`,en:`Checkbox`},group:`inputs`,order:10},p=i({ja:{basic:`基本`,checked:`選択済み`,mixed:`一部を選択`,withDescription:`説明を添える`,disabledText:`無効な項目`,statesNote:`チェックは線を描くように現れ、外すと薄れて消えます。`,invalid:`エラー`,disabled:`無効`,choose:`選択する`,all:`すべて選択`,agree:`同意する`,withText:`文字と一緒に`,withTextNote:`文字をクリックしても切り替わります。`,before:`会議の前に知らせる`,beforeNote:`開始の10分前に、メールとアプリの両方へ届きます`,others:`参加者にも知らせる`,keep:`録音を保存する`,scene:`書き出す内容`,sceneNote:`先頭の行がすべてをまとめて表します。`,contents:`書き出す内容`,points:`要点`,page1:`1ページ`,decisions:`決定事項と宿題`,page2:`2ページ`,transcript:`文字起こし`,page24:`24ページ`},zh:{basic:`基本用法`,checked:`已选中`,mixed:`部分选中`,withDescription:`带说明`,disabledText:`禁用的选项`,statesNote:`勾是一笔画出来的，取消时淡出。`,invalid:`出错`,disabled:`禁用`,choose:`选择`,all:`全选`,agree:`同意`,withText:`带文字`,withTextNote:`点文字也有效。`,before:`会议开始前提醒我`,beforeNote:`开始前 10 分钟，通过邮件和应用提醒`,others:`也提醒参会者`,keep:`保存录音`,scene:`导出内容`,sceneNote:`第一行代表全部。`,contents:`导出的内容`,points:`要点`,page1:`1 页`,decisions:`决定与待办`,page2:`2 页`,transcript:`逐字记录`,page24:`24 页`},en:{basic:`Basic`,checked:`Checked`,mixed:`Indeterminate`,withDescription:`With a description`,disabledText:`A disabled choice`,statesNote:`The check is drawn, and fades when you clear it.`,invalid:`Invalid`,disabled:`Disabled`,choose:`Select`,all:`Select all`,agree:`Agree`,withText:`With text`,withTextNote:`The text works as well as the box.`,before:`Remind me before the meeting`,beforeNote:`Ten minutes ahead, by email and in the app`,others:`Remind everyone invited`,keep:`Keep the recording`,scene:`What to export`,sceneNote:`The first row stands for all of them.`,contents:`What to export`,points:`Key points`,page1:`1 page`,decisions:`Decisions and follow-ups`,page2:`2 pages`,transcript:`Transcript`,page24:`24 pages`}});function m(){let e=c(p);return(0,d.jsx)(t,{label:e.choose})}function h(){let e=c(p);return(0,d.jsx)(t,{label:e.choose,defaultChecked:!0})}function g(){let e=c(p);return(0,d.jsx)(t,{label:e.all,indeterminate:!0})}function _(){let e=c(p);return(0,d.jsx)(t,{label:e.agree,"data-invalid":``})}function v(){let e=c(p);return(0,d.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-8)`},children:[(0,d.jsx)(t,{label:e.choose,disabled:!0}),(0,d.jsx)(t,{label:e.choose,disabled:!0,defaultChecked:!0}),(0,d.jsx)(t,{label:e.all,disabled:!0,indeterminate:!0})]})}function y(){let e=c(p);return(0,d.jsx)(l,{control:(0,d.jsx)(t,{defaultChecked:!0}),children:e.before})}function b(){let e=c(p);return(0,d.jsx)(l,{control:(0,d.jsx)(t,{}),description:e.beforeNote,children:e.others})}function x(){let e=c(p);return(0,d.jsx)(l,{control:(0,d.jsx)(t,{disabled:!0}),children:e.keep})}function S(){let e=c(p),[n,i]=(0,u.useState)([`summary`]);return(0,d.jsxs)(r,{"aria-label":e.contents,value:n,onValueChange:i,allValues:[`summary`,`decisions`,`transcript`],style:{width:320},children:[(0,d.jsx)(l,{control:(0,d.jsx)(t,{parent:!0}),children:(0,d.jsx)(`strong`,{children:e.all})}),(0,d.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--space-4)`,paddingInlineStart:`var(--space-12)`},children:[(0,d.jsx)(l,{control:(0,d.jsx)(t,{name:`summary`,value:`summary`}),description:e.page1,children:e.points}),(0,d.jsx)(l,{control:(0,d.jsx)(t,{name:`decisions`,value:`decisions`}),description:e.page2,children:e.decisions}),(0,d.jsx)(l,{control:(0,d.jsx)(t,{name:`transcript`,value:`transcript`}),description:e.page24,children:e.transcript})]})]})}function C(){let e=c(p);return(0,d.jsxs)(o,{children:[(0,d.jsx)(a,{id:`basic`,code:{ja:`import { CheckBox } from "./ui/check-box";

export function Basic() {
  return <CheckBox label="選択する" />;
}`,zh:`import { CheckBox } from "./ui/check-box";

export function Basic() {
  return <CheckBox label="选择" />;
}`,en:`import { CheckBox } from "./ui/check-box";

export function Basic() {
  return <CheckBox label="Select" />;
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.statesNote,of:m}),(0,d.jsx)(a,{id:`checked`,code:{ja:`import { CheckBox } from "./ui/check-box";

export function Checked() {
  return <CheckBox label="選択する" defaultChecked />;
}`,zh:`import { CheckBox } from "./ui/check-box";

export function Checked() {
  return <CheckBox label="选择" defaultChecked />;
}`,en:`import { CheckBox } from "./ui/check-box";

export function Checked() {
  return <CheckBox label="Select" defaultChecked />;
}`},needs:{parts:[],packages:[]},title:e.checked,of:h}),(0,d.jsx)(a,{id:`indeterminate`,code:{ja:`import { CheckBox } from "./ui/check-box";

export function Indeterminate() {
  return <CheckBox label="すべて選択" indeterminate />;
}`,zh:`import { CheckBox } from "./ui/check-box";

export function Indeterminate() {
  return <CheckBox label="全选" indeterminate />;
}`,en:`import { CheckBox } from "./ui/check-box";

export function Indeterminate() {
  return <CheckBox label="Select all" indeterminate />;
}`},needs:{parts:[],packages:[]},title:e.mixed,of:g}),(0,d.jsx)(a,{id:`invalid`,code:{ja:`import { CheckBox } from "./ui/check-box";

export function Invalid() {
  return <CheckBox label="同意する" data-invalid="" />;
}`,zh:`import { CheckBox } from "./ui/check-box";

export function Invalid() {
  return <CheckBox label="同意" data-invalid="" />;
}`,en:`import { CheckBox } from "./ui/check-box";

export function Invalid() {
  return <CheckBox label="Agree" data-invalid="" />;
}`},needs:{parts:[],packages:[]},title:e.invalid,of:_}),(0,d.jsx)(a,{id:`disabled`,code:{ja:`import { CheckBox } from "./ui/check-box";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <CheckBox label="選択する" disabled />
      <CheckBox label="選択する" disabled defaultChecked />
      <CheckBox label="すべて選択" disabled indeterminate />
    </div>
  );
}`,zh:`import { CheckBox } from "./ui/check-box";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <CheckBox label="选择" disabled />
      <CheckBox label="选择" disabled defaultChecked />
      <CheckBox label="全选" disabled indeterminate />
    </div>
  );
}`,en:`import { CheckBox } from "./ui/check-box";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <CheckBox label="Select" disabled />
      <CheckBox label="Select" disabled defaultChecked />
      <CheckBox label="Select all" disabled indeterminate />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,d.jsx)(a,{id:`with-text`,code:{ja:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithText() {
  return (
    <Choice control={<CheckBox defaultChecked />}>会議の前に知らせる</Choice>
  );
}`,zh:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithText() {
  return (
    <Choice control={<CheckBox defaultChecked />}>会议开始前提醒我</Choice>
  );
}`,en:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithText() {
  return (
    <Choice control={<CheckBox defaultChecked />}>
      Remind me before the meeting
    </Choice>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.withText,note:e.withTextNote,of:y}),(0,d.jsx)(a,{id:`with-description`,code:{ja:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithDescription() {
  return (
    <Choice
      control={<CheckBox />}
      description="開始の10分前に、メールとアプリの両方へ届きます"
    >
      参加者にも知らせる
    </Choice>
  );
}`,zh:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithDescription() {
  return (
    <Choice
      control={<CheckBox />}
      description="开始前 10 分钟，通过邮件和应用提醒"
    >
      也提醒参会者
    </Choice>
  );
}`,en:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function WithDescription() {
  return (
    <Choice
      control={<CheckBox />}
      description="Ten minutes ahead, by email and in the app"
    >
      Remind everyone invited
    </Choice>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.withDescription,of:b}),(0,d.jsx)(a,{id:`disabled-with-text`,code:{ja:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function DisabledWithText() {
  return <Choice control={<CheckBox disabled />}>録音を保存する</Choice>;
}`,zh:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function DisabledWithText() {
  return <Choice control={<CheckBox disabled />}>保存录音</Choice>;
}`,en:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function DisabledWithText() {
  return <Choice control={<CheckBox disabled />}>Keep the recording</Choice>;
}`},needs:{parts:[`choice`],packages:[]},title:e.disabledText,of:x}),(0,d.jsx)(a,{id:`export-contents`,code:{ja:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckBoxGroup
      aria-label="書き出す内容"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <Choice control={<CheckBox parent />}>
        <strong>すべて選択</strong>
      </Choice>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <Choice
          control={<CheckBox name="summary" value="summary" />}
          description="1ページ"
        >
          要点
        </Choice>
        <Choice
          control={<CheckBox name="decisions" value="decisions" />}
          description="2ページ"
        >
          決定事項と宿題
        </Choice>
        <Choice
          control={<CheckBox name="transcript" value="transcript" />}
          description="24ページ"
        >
          文字起こし
        </Choice>
      </div>
    </CheckBoxGroup>
  );
}`,zh:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckBoxGroup
      aria-label="导出的内容"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <Choice control={<CheckBox parent />}>
        <strong>全选</strong>
      </Choice>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <Choice
          control={<CheckBox name="summary" value="summary" />}
          description="1 页"
        >
          要点
        </Choice>
        <Choice
          control={<CheckBox name="decisions" value="decisions" />}
          description="2 页"
        >
          决定与待办
        </Choice>
        <Choice
          control={<CheckBox name="transcript" value="transcript" />}
          description="24 页"
        >
          逐字记录
        </Choice>
      </div>
    </CheckBoxGroup>
  );
}`,en:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckBoxGroup
      aria-label="What to export"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <Choice control={<CheckBox parent />}>
        <strong>Select all</strong>
      </Choice>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <Choice
          control={<CheckBox name="summary" value="summary" />}
          description="1 page"
        >
          Key points
        </Choice>
        <Choice
          control={<CheckBox name="decisions" value="decisions" />}
          description="2 pages"
        >
          Decisions and follow-ups
        </Choice>
        <Choice
          control={<CheckBox name="transcript" value="transcript" />}
          description="24 pages"
        >
          Transcript
        </Choice>
      </div>
    </CheckBoxGroup>
  );
}`},needs:{parts:[`choice`],packages:[]},title:e.scene,note:e.sceneNote,of:S})]})}export{C as default,f as meta};