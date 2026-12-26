import{Ps as e,Qc as t,Zc as n,ci as r,dr as i,fc as a,fr as o,tr as s,ui as c}from"./index-Bz7w2ZOD.js";var l=t(n(),1),u=a(),d={title:{ja:`複数行テキスト`,zh:`多行输入`,en:`Textarea`},group:`inputs`,order:2},f=r({ja:{basic:`基本`,memo:`先方は来月の導入を希望している。
見積もりは2案で提出し、保守の範囲を分けて書く。
次回は開発チームも同席する。`,grows:`内容に合わせて伸びる`,growsNote:`上限の行数まで伸び、そこから先は中でスクロールします。`,fromOne:`1行から`,note:`メモ`,notePlaceholder:`気づいたことを書き留める`,short:`ひとこと`,oneLine:`一行から始まり、書いた分だけ伸びます。`,minutes:`議事メモ`,invalid:`エラー`,reason:`理由`,undecided:`未定`,readOnly:`読み取り専用`,lastNotes:`前回のメモ`,disabled:`無効`,locked:`会議が終わると書き込めます。`,scene:`コメントを残す`,sceneNote:`⌘ と Enter で送信します。`,comment:`コメント`,write:`コメントを書く`,send:`送信`,none:`まだコメントはありません`,left:e=>`残り${e}字`},zh:{basic:`基本用法`,memo:`对方希望下个月上线。
报价给两个方案，维护范围单独写清楚。
下次开发团队也一起参加。`,grows:`随内容增高`,growsNote:`先长到上限行数，再在里面滚动。`,fromOne:`从一行起`,note:`备忘`,notePlaceholder:`随手记下想到的事`,short:`一句话`,oneLine:`从一行开始，写多少就长多少。`,minutes:`会议记录`,invalid:`出错`,reason:`理由`,undecided:`待定`,readOnly:`只读`,lastNotes:`上次的记录`,disabled:`禁用`,locked:`会议结束后可以填写。`,scene:`留言`,sceneNote:`按 ⌘ 与 Enter 发送。`,comment:`评论`,write:`写评论`,send:`发送`,none:`还没有评论`,left:e=>`还可以输入 ${e} 字`},en:{basic:`Basic`,memo:`They would like to go live next month.
Send two quotes and list maintenance separately.
The developers join us next time.`,grows:`Grows with the text`,growsNote:`It grows to the last row allowed, then scrolls inside.`,fromOne:`From one row`,note:`Notes`,notePlaceholder:`Write down what you notice`,short:`Short message`,oneLine:`Starts at one row and grows as you write.`,minutes:`Meeting notes`,invalid:`Invalid`,reason:`Reason`,undecided:`Not decided`,readOnly:`Read-only`,lastNotes:`Notes from last time`,disabled:`Disabled`,locked:`You can write here once the meeting is over.`,scene:`Leaving a comment`,sceneNote:`⌘ and Enter send it.`,comment:`Comment`,write:`Write a comment`,send:`Send`,none:`No comments yet`,left:e=>`${e} left`}});function p(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.note,placeholder:e.notePlaceholder,style:{width:440}})}function m(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.short,minRows:1,maxRows:5,defaultValue:e.oneLine,style:{width:440}})}function h(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.minutes,maxRows:5,defaultValue:[e.memo,e.memo,e.memo].join(`
`),style:{width:440}})}function g(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.reason,"aria-invalid":!0,minRows:2,defaultValue:e.undecided,style:{width:440}})}function _(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.lastNotes,readOnly:!0,minRows:2,defaultValue:e.memo,style:{width:440}})}function v(){let e=c(f);return(0,u.jsx)(s,{"aria-label":e.note,disabled:!0,minRows:2,defaultValue:e.locked,style:{width:440}})}function y(){let t=c(f),[n,r]=(0,l.useState)(``),[i,a]=(0,l.useState)(),o=()=>{n.trim()!==``&&(a(n.trim()),r(``))};return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,width:480},children:[(0,u.jsx)(s,{"aria-label":t.comment,placeholder:t.write,minRows:2,maxRows:8,maxLength:200,value:n,onValueChange:r,onSubmit:o,foot:(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`span`,{className:`ui-tabular`,children:t.left(200-n.length)}),(0,u.jsx)(e,{tone:`primary`,size:`small`,disabled:n.trim()===``,onClick:o,children:t.send})]})}),(0,u.jsx)(`p`,{"aria-live":`polite`,style:{margin:0,padding:`0 var(--space-6)`,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`,whiteSpace:`pre-wrap`},children:i??t.none})]})}function b(){let e=c(f);return(0,u.jsxs)(o,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="メモ"
      placeholder="気づいたことを書き留める"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="备忘"
      placeholder="随手记下想到的事"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="Notes"
      placeholder="Write down what you notice"
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:p}),(0,u.jsx)(i,{id:`from-one-row`,code:{ja:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="ひとこと"
      minRows={1}
      maxRows={5}
      defaultValue="一行から始まり、書いた分だけ伸びます。"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="一句话"
      minRows={1}
      maxRows={5}
      defaultValue="从一行开始，写多少就长多少。"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="Short message"
      minRows={1}
      maxRows={5}
      defaultValue="Starts at one row and grows as you write."
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.fromOne,of:m}),(0,u.jsx)(i,{id:`scrolling`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="議事メモ"
      maxRows={5}
      defaultValue={[
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="会议记录"
      maxRows={5}
      defaultValue={[
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="Meeting notes"
      maxRows={5}
      defaultValue={[
        "They would like to go live next month.\\nSend two quotes and list maintenance separately.\\nThe developers join us next time.",
        "They would like to go live next month.\\nSend two quotes and list maintenance separately.\\nThe developers join us next time.",
        "They would like to go live next month.\\nSend two quotes and list maintenance separately.\\nThe developers join us next time.",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.grows,note:e.growsNote,of:h}),(0,u.jsx)(i,{id:`invalid`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="理由"
      aria-invalid
      minRows={2}
      defaultValue="未定"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="理由"
      aria-invalid
      minRows={2}
      defaultValue="待定"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="Reason"
      aria-invalid
      minRows={2}
      defaultValue="Not decided"
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.invalid,of:g}),(0,u.jsx)(i,{id:`read-only`,code:{ja:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="前回のメモ"
      readOnly
      minRows={2}
      defaultValue={
        "先方は来月の導入を希望している。\\n見積もりは2案で提出し、保守の範囲を分けて書く。\\n次回は開発チームも同席する。"
      }
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="上次的记录"
      readOnly
      minRows={2}
      defaultValue={
        "对方希望下个月上线。\\n报价给两个方案，维护范围单独写清楚。\\n下次开发团队也一起参加。"
      }
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="Notes from last time"
      readOnly
      minRows={2}
      defaultValue={
        "They would like to go live next month.\\nSend two quotes and list maintenance separately.\\nThe developers join us next time."
      }
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.readOnly,of:_}),(0,u.jsx)(i,{id:`disabled`,code:{ja:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="メモ"
      disabled
      minRows={2}
      defaultValue="会議が終わると書き込めます。"
      style={{ width: 440 }}
    />
  );
}`,zh:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="备忘"
      disabled
      minRows={2}
      defaultValue="会议结束后可以填写。"
      style={{ width: 440 }}
    />
  );
}`,en:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="Notes"
      disabled
      minRows={2}
      defaultValue="You can write here once the meeting is over."
      style={{ width: 440 }}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:v}),(0,u.jsx)(i,{id:`commenting`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="コメント"
        placeholder="コメントを書く"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        foot={
          <>
            <span className="ui-tabular">{\`残り\${200 - text.length}字\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              送信
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "まだコメントはありません"}
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="评论"
        placeholder="写评论"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        foot={
          <>
            <span className="ui-tabular">{\`还可以输入 \${200 - text.length} 字\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              发送
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "还没有评论"}
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="Comment"
        placeholder="Write a comment"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        foot={
          <>
            <span className="ui-tabular">{\`\${200 - text.length} left\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              Send
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "No comments yet"}
      </p>
    </div>
  );
}`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:y})]})}export{b as default,d as meta};