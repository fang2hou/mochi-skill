import{Bn as e,Gc as t,Kc as n,Rn as r,ci as i,mr as a,oi as o,pr as s,uc as c,zn as l}from"./index-D9v0Er-k.js";var u=n(t(),1),d=c(),f={title:{ja:`チェックボックス`,zh:`复选框`,en:`Checkbox`},group:`inputs`,order:10},p=o({ja:{states:`状態`,statesNote:`チェックは線を描くように現れ、外すと薄れて消えます。`,plainState:`通常`,invalid:`エラー`,disabled:`無効`,choose:`選択する`,all:`すべて選択`,agree:`同意する`,withText:`文字と一緒に`,withTextNote:`文字をクリックしても切り替わります。`,before:`会議の前に知らせる`,beforeNote:`開始の10分前に、メールとアプリの両方へ届きます`,others:`参加者にも知らせる`,keep:`録音を保存する`,scene:`書き出す内容`,sceneNote:`先頭の行がすべてをまとめて表します。`,contents:`書き出す内容`,points:`要点`,page1:`1ページ`,decisions:`決定事項と宿題`,page2:`2ページ`,transcript:`文字起こし`,page24:`24ページ`},zh:{states:`状态`,statesNote:`勾是一笔画出来的，取消时淡出。`,plainState:`平常`,invalid:`出错`,disabled:`禁用`,choose:`选择`,all:`全选`,agree:`同意`,withText:`带文字`,withTextNote:`点文字也有效。`,before:`会议开始前提醒我`,beforeNote:`开始前 10 分钟，通过邮件和应用提醒`,others:`也提醒参会者`,keep:`保存录音`,scene:`导出内容`,sceneNote:`第一行代表全部。`,contents:`导出的内容`,points:`要点`,page1:`1 页`,decisions:`决定与待办`,page2:`2 页`,transcript:`逐字记录`,page24:`24 页`},en:{states:`States`,statesNote:`The check is drawn, and fades when you clear it.`,plainState:`Normal`,invalid:`Invalid`,disabled:`Disabled`,choose:`Select`,all:`Select all`,agree:`Agree`,withText:`With text`,withTextNote:`The text works as well as the box.`,before:`Remind me before the meeting`,beforeNote:`Ten minutes ahead, by email and in the app`,others:`Remind everyone invited`,keep:`Keep the recording`,scene:`What to export`,sceneNote:`The first row stands for all of them.`,contents:`What to export`,points:`Key points`,page1:`1 page`,decisions:`Decisions and follow-ups`,page2:`2 pages`,transcript:`Transcript`,page24:`24 pages`}});function m(){let t=i(p),n=[{id:`summary`,name:t.points,note:t.page1},{id:`decisions`,name:t.decisions,note:t.page2},{id:`transcript`,name:t.transcript,note:t.page24}],o=n.map(({id:e})=>e),[c,f]=(0,u.useState)([`summary`]);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(a,{title:t.states,note:t.statesNote,code:{ja:`import { CheckBox } from "./ui/check-box";

<CheckBox label="選択する" />
<CheckBox label="選択する" defaultChecked />
<CheckBox label="すべて選択" indeterminate />

<CheckBox label="同意する" data-invalid="" />

<CheckBox label="選択する" disabled />
<CheckBox label="選択する" disabled defaultChecked />
<CheckBox label="すべて選択" disabled indeterminate />`,zh:`import { CheckBox } from "./ui/check-box";

<CheckBox label="选择" />
<CheckBox label="选择" defaultChecked />
<CheckBox label="全选" indeterminate />

<CheckBox label="同意" data-invalid="" />

<CheckBox label="选择" disabled />
<CheckBox label="选择" disabled defaultChecked />
<CheckBox label="全选" disabled indeterminate />`,en:`import { CheckBox } from "./ui/check-box";

<CheckBox label="Select" />
<CheckBox label="Select" defaultChecked />
<CheckBox label="Select all" indeterminate />

<CheckBox label="Agree" data-invalid="" />

<CheckBox label="Select" disabled />
<CheckBox label="Select" disabled defaultChecked />
<CheckBox label="Select all" disabled indeterminate />`},children:[(0,d.jsxs)(s,{label:t.plainState,children:[(0,d.jsx)(l,{label:t.choose}),(0,d.jsx)(l,{label:t.choose,defaultChecked:!0}),(0,d.jsx)(l,{label:t.all,indeterminate:!0})]}),(0,d.jsx)(s,{label:t.invalid,children:(0,d.jsx)(l,{label:t.agree,"data-invalid":``})}),(0,d.jsxs)(s,{label:t.disabled,children:[(0,d.jsx)(l,{label:t.choose,disabled:!0}),(0,d.jsx)(l,{label:t.choose,disabled:!0,defaultChecked:!0}),(0,d.jsx)(l,{label:t.all,disabled:!0,indeterminate:!0})]})]}),(0,d.jsxs)(a,{title:t.withText,note:t.withTextNote,code:{ja:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

<Choice control={<CheckBox defaultChecked />}>会議の前に知らせる</Choice>
<Choice control={<CheckBox />} description="開始の10分前に、メールとアプリの両方へ届きます">
  参加者にも知らせる
</Choice>
<Choice control={<CheckBox disabled />}>録音を保存する</Choice>`,zh:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

<Choice control={<CheckBox defaultChecked />}>会议开始前提醒我</Choice>
<Choice control={<CheckBox />} description="开始前 10 分钟，通过邮件和应用提醒">
  也提醒参会者
</Choice>
<Choice control={<CheckBox disabled />}>保存录音</Choice>`,en:`import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";

<Choice control={<CheckBox defaultChecked />}>Remind me before the meeting</Choice>
<Choice control={<CheckBox />} description="Ten minutes ahead, by email and in the app">
  Remind everyone invited
</Choice>
<Choice control={<CheckBox disabled />}>Keep the recording</Choice>`},children:[(0,d.jsx)(r,{control:(0,d.jsx)(l,{defaultChecked:!0}),children:t.before}),(0,d.jsx)(r,{control:(0,d.jsx)(l,{}),description:t.beforeNote,children:t.others}),(0,d.jsx)(r,{control:(0,d.jsx)(l,{disabled:!0}),children:t.keep})]}),(0,d.jsx)(a,{title:t.scene,note:t.sceneNote,code:{ja:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

const parts = [
  { id: "summary", name: "要点", note: "1ページ" },
  { id: "decisions", name: "決定事項と宿題", note: "2ページ" },
  { id: "transcript", name: "文字起こし", note: "24ページ" },
];
const ids = parts.map(({ id }) => id);
const [chosen, setChosen] = useState<string[]>(["summary"]);

<CheckBoxGroup
  aria-label="書き出す内容"
  value={chosen}
  onValueChange={setChosen}
  allValues={ids}
>
  <Choice control={<CheckBox parent />}>
    <strong>すべて選択</strong>
  </Choice>
  {parts.map(({ id, name, note }) => (
    <Choice
      key={id}
      control={<CheckBox name={id} value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</CheckBoxGroup>`,zh:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

const parts = [
  { id: "summary", name: "要点", note: "1 页" },
  { id: "decisions", name: "决定与待办", note: "2 页" },
  { id: "transcript", name: "逐字记录", note: "24 页" },
];
const ids = parts.map(({ id }) => id);
const [chosen, setChosen] = useState<string[]>(["summary"]);

<CheckBoxGroup
  aria-label="导出的内容"
  value={chosen}
  onValueChange={setChosen}
  allValues={ids}
>
  <Choice control={<CheckBox parent />}>
    <strong>全选</strong>
  </Choice>
  {parts.map(({ id, name, note }) => (
    <Choice
      key={id}
      control={<CheckBox name={id} value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</CheckBoxGroup>`,en:`import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "./ui/check-box";
import { Choice } from "./ui/choice";

const parts = [
  { id: "summary", name: "Key points", note: "1 page" },
  { id: "decisions", name: "Decisions and follow-ups", note: "2 pages" },
  { id: "transcript", name: "Transcript", note: "24 pages" },
];
const ids = parts.map(({ id }) => id);
const [chosen, setChosen] = useState<string[]>(["summary"]);

<CheckBoxGroup
  aria-label="What to export"
  value={chosen}
  onValueChange={setChosen}
  allValues={ids}
>
  <Choice control={<CheckBox parent />}>
    <strong>Select all</strong>
  </Choice>
  {parts.map(({ id, name, note }) => (
    <Choice
      key={id}
      control={<CheckBox name={id} value={id} />}
      description={note}
    >
      {name}
    </Choice>
  ))}
</CheckBoxGroup>`},children:(0,d.jsxs)(e,{className:`pv-check-box-scene`,"aria-label":t.contents,value:c,onValueChange:f,allValues:o,children:[(0,d.jsx)(r,{control:(0,d.jsx)(l,{parent:!0}),children:(0,d.jsx)(`strong`,{children:t.all})}),n.map(({id:e,name:t,note:n})=>(0,d.jsx)(r,{className:`pv-check-box-scene__part`,control:(0,d.jsx)(l,{name:e,value:e}),description:n,children:t},e))]})})]})}export{m as default,f as meta};