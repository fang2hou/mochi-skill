import{$c as e,Fs as t,Qc as n,ci as r,dr as i,fr as a,pc as o,ui as s}from"./index-DdVsLJx9.js";import{t as c}from"./reasoning-DVU6EGV3.js";var l=e(n(),1),u=o(),d={title:{ja:`考えの過程`,zh:`思考过程`,en:`Reasoning`},group:`agents`,order:8},f=r({ja:{basic:`考え終わった後`,basicNote:`1行に畳まれ、押せば読み返せます。`,nothing:`まだ言葉がないとき`,thinking:`考えている途中`,scene:`考え始めてから、まとまるまで`,sceneNote:`考えているあいだは開いていて、新しい行を追いかけます。`,again:`もう一度見る`,begun:`会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。

火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。`,thought:`会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。

火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。

水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。

そうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。

念のため、木曜の午前も候補として添えておく。`},zh:{basic:`思考结束后`,basicNote:`收成一行，点开可以重看。`,nothing:`还没有内容时`,thinking:`正在思考`,scene:`从开始思考到得出结论`,sceneNote:`思考时保持展开，并跟着最新的一行滚动。`,again:`再看一遍`,begun:`会议室的要求是下周二或周三下午，能坐下 8 个人。

周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。`,thought:`会议室的要求是下周二或周三下午，能坐下 8 个人。

周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。

周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。

这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。

保险起见，再把周四上午作为备选一起列出来。`},en:{basic:`Afterwards`,basicNote:`It closes to one line that can be opened again.`,nothing:`Before the first word`,thinking:`Still thinking`,scene:`From the first thought to the last`,sceneNote:`It is open while it thinks and follows the newest line.`,again:`Play again`,begun:`They want a room for eight people on Tuesday or Wednesday afternoon next week.

On Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.`,thought:`They want a room for eight people on Tuesday or Wednesday afternoon next week.

On Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.

On Wednesday the large room is free from one to five. James is out with a customer until two, though.

So from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.

I’ll add Thursday morning as a second choice, just in case.`}});function p(){let e=s(f);return(0,u.jsx)(c,{tookMs:11800,style:{width:560},children:e.thought})}function m(){return(0,u.jsx)(c,{thinking:!0})}function h(){let e=s(f),[t]=(0,l.useState)(()=>Date.now()-7e3);return(0,u.jsx)(c,{thinking:!0,since:t,style:{width:560},children:e.begun})}function g({text:e}){let[t,n]=(0,l.useState)(0),[r]=(0,l.useState)(Date.now),i=t<e.length;return(0,l.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>n(t+4),60);return()=>window.clearTimeout(e)},[t,i]),(0,u.jsx)(c,{thinking:i,since:r,tookMs:i?void 0:e.length*15,children:e.slice(0,t)})}function _(){let e=s(f),[n,r]=(0,l.useState)(0);return(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,u.jsx)(t,{tone:`quiet`,size:`compact`,onClick:()=>r(n+1),children:e.again}),(0,u.jsx)(`div`,{style:{justifySelf:`stretch`},children:(0,u.jsx)(g,{text:e.thought})},n)]})}function v(){let e=s(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { Reasoning } from "./ui/reasoning";

export function Basic() {
  return (
    <Reasoning tookMs={11_800} style={{ width: 560 }}>
      {
        "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\\n\\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。\\n\\n水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。\\n\\nそうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。\\n\\n念のため、木曜の午前も候補として添えておく。"
      }
    </Reasoning>
  );
}`,zh:`import { Reasoning } from "./ui/reasoning";

export function Basic() {
  return (
    <Reasoning tookMs={11_800} style={{ width: 560 }}>
      {
        "会议室的要求是下周二或周三下午，能坐下 8 个人。\\n\\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。\\n\\n周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。\\n\\n这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。\\n\\n保险起见，再把周四上午作为备选一起列出来。"
      }
    </Reasoning>
  );
}`,en:`import { Reasoning } from "./ui/reasoning";

export function Basic() {
  return (
    <Reasoning tookMs={11_800} style={{ width: 560 }}>
      {
        "They want a room for eight people on Tuesday or Wednesday afternoon next week.\\n\\nOn Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.\\n\\nOn Wednesday the large room is free from one to five. James is out with a customer until two, though.\\n\\nSo from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.\\n\\nI’ll add Thursday morning as a second choice, just in case."
      }
    </Reasoning>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:p}),(0,u.jsx)(i,{id:`nothing`,code:{ja:`import { Reasoning } from "./ui/reasoning";

export function Nothing() {
  return <Reasoning thinking />;
}`,zh:`import { Reasoning } from "./ui/reasoning";

export function Nothing() {
  return <Reasoning thinking />;
}`,en:`import { Reasoning } from "./ui/reasoning";

export function Nothing() {
  return <Reasoning thinking />;
}`},needs:{parts:[],packages:[]},title:e.nothing,of:m}),(0,u.jsx)(i,{id:`thinking`,code:{ja:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

export function Thinking() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {
        "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\\n\\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。"
      }
    </Reasoning>
  );
}`,zh:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

export function Thinking() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {
        "会议室的要求是下周二或周三下午，能坐下 8 个人。\\n\\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。"
      }
    </Reasoning>
  );
}`,en:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

export function Thinking() {
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {
        "They want a room for eight people on Tuesday or Wednesday afternoon next week.\\n\\nOn Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six."
      }
    </Reasoning>
  );
}`},needs:{parts:[],packages:[]},title:e.thinking,of:h}),(0,u.jsx)(i,{id:`as-it-comes`,code:{ja:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Reasoning } from "./ui/reasoning";

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

export function AsItComes() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        もう一度見る
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream
          text={
            "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\\n\\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。\\n\\n水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。\\n\\nそうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。\\n\\n念のため、木曜の午前も候補として添えておく。"
          }
        />
      </div>
    </div>
  );
}`,zh:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Reasoning } from "./ui/reasoning";

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

export function AsItComes() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        再看一遍
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream
          text={
            "会议室的要求是下周二或周三下午，能坐下 8 个人。\\n\\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。\\n\\n周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。\\n\\n这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。\\n\\n保险起见，再把周四上午作为备选一起列出来。"
          }
        />
      </div>
    </div>
  );
}`,en:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Reasoning } from "./ui/reasoning";

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

export function AsItComes() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        Play again
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream
          text={
            "They want a room for eight people on Tuesday or Wednesday afternoon next week.\\n\\nOn Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.\\n\\nOn Wednesday the large room is free from one to five. James is out with a customer until two, though.\\n\\nSo from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.\\n\\nI’ll add Thursday morning as a second choice, just in case."
          }
        />
      </div>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:_})]})}export{v as default,d as meta};