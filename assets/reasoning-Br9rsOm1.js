import{Gc as e,Kc as t,ci as n,mr as r,oi as i,pr as a,uc as o}from"./index-DISv5XuY.js";import{t as s}from"./reasoning-RLH_8aff.js";import{n as c,t as l}from"./replay-0jJdm7Et.js";var u=t(e(),1),d=o(),f={title:{ja:`考えの過程`,zh:`思考过程`,en:`Reasoning`},group:`agents`,order:8},p=i({ja:{scene:`考え始めてから、まとまるまで`,sceneNote:`考えているあいだは開いていて、新しい行を追いかけます。終わると1行に畳まれ、押せば読み返せます。`,states:`状態`,thinking:`考えている途中`,nothing:`まだ言葉がないとき`,done:`考え終わった後`,thought:`会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。

火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。

水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。

そうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。

念のため、木曜の午前も候補として添えておく。`},zh:{scene:`从开始思考到得出结论`,sceneNote:`思考时保持展开，并跟着最新的一行滚动；结束后收成一行，点开可以重看。`,states:`状态`,thinking:`正在思考`,nothing:`还没有内容时`,done:`思考结束后`,thought:`会议室的要求是下周二或周三下午，能坐下 8 个人。

周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。

周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。

这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。

保险起见，再把周四上午作为备选一起列出来。`},en:{scene:`From the first thought to the last`,sceneNote:`It is open while it thinks and follows the newest line. Afterwards it closes to one line that can be opened again.`,states:`States`,thinking:`Still thinking`,nothing:`Before the first word`,done:`Afterwards`,thought:`They want a room for eight people on Tuesday or Wednesday afternoon next week.

On Tuesday the large room is taken by the sales training until three. The second room is free, but it only seats six.

On Wednesday the large room is free from one to five. James is out with a customer until two, though.

So from half past two on Wednesday everyone can be there, and half an hour should be enough for the way back.

I’ll add Thursday morning as a second choice, just in case.`}}),m=4;function h(){let{thought:e}=n(p),t=Math.ceil(e.length/m)+12,r=c(t,60),[i]=(0,u.useState)(()=>Date.now()),a=r<t;return(0,d.jsx)(s,{thinking:a,since:i,tookMs:a?void 0:t*60,children:e.slice(0,Math.max(0,r-12)*m)})}function g(){let e=n(p),{thought:t}=e,i=t.split(`

`).slice(0,2).join(`

`),[o]=(0,u.useState)(()=>Date.now()-7e3);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(r,{title:e.scene,props:[`thinking`,`since`,`tookMs`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const lettersEach = 4;

function Thought() {
  const last = Math.ceil(thought.length / lettersEach) + 12;
  const stage = useStage(last, 60);
  const [since] = useState(() => Date.now());
  const thinking = stage < last;
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : last * 60}
    >
      {thought.slice(0, Math.max(0, stage - 12) * lettersEach)}
    </Reasoning>
  );
}

const { thought } = t;
const [since] = useState(() => Date.now() - 7000);

<Replay>
  <Thought />
</Replay>`,zh:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const lettersEach = 4;

function Thought() {
  const last = Math.ceil(thought.length / lettersEach) + 12;
  const stage = useStage(last, 60);
  const [since] = useState(() => Date.now());
  const thinking = stage < last;
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : last * 60}
    >
      {thought.slice(0, Math.max(0, stage - 12) * lettersEach)}
    </Reasoning>
  );
}

const { thought } = t;
const [since] = useState(() => Date.now() - 7000);

<Replay>
  <Thought />
</Replay>`,en:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const lettersEach = 4;

function Thought() {
  const last = Math.ceil(thought.length / lettersEach) + 12;
  const stage = useStage(last, 60);
  const [since] = useState(() => Date.now());
  const thinking = stage < last;
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      tookMs={thinking ? undefined : last * 60}
    >
      {thought.slice(0, Math.max(0, stage - 12) * lettersEach)}
    </Reasoning>
  );
}

const { thought } = t;
const [since] = useState(() => Date.now() - 7000);

<Replay>
  <Thought />
</Replay>`},children:(0,d.jsx)(l,{children:(0,d.jsx)(h,{})})}),(0,d.jsxs)(r,{title:e.states,props:[`thinking`],code:{ja:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const { thought } = t;
const begun = thought.split("\\n\\n").slice(0, 2).join("\\n\\n");
const [since] = useState(() => Date.now() - 7000);

<Reasoning thinking />

<Reasoning thinking since={since}>
  {begun}
</Reasoning>

<Reasoning tookMs={11_800}>{thought}</Reasoning>`,zh:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const { thought } = t;
const begun = thought.split("\\n\\n").slice(0, 2).join("\\n\\n");
const [since] = useState(() => Date.now() - 7000);

<Reasoning thinking />

<Reasoning thinking since={since}>
  {begun}
</Reasoning>

<Reasoning tookMs={11_800}>{thought}</Reasoning>`,en:`import { useState } from "react";
import { Reasoning } from "./ui/reasoning";

const { thought } = t;
const begun = thought.split("\\n\\n").slice(0, 2).join("\\n\\n");
const [since] = useState(() => Date.now() - 7000);

<Reasoning thinking />

<Reasoning thinking since={since}>
  {begun}
</Reasoning>

<Reasoning tookMs={11_800}>{thought}</Reasoning>`},children:[(0,d.jsx)(a,{label:e.nothing,children:(0,d.jsx)(s,{thinking:!0})}),(0,d.jsx)(a,{label:e.thinking,children:(0,d.jsx)(s,{thinking:!0,since:o,children:i})}),(0,d.jsx)(a,{label:e.done,children:(0,d.jsx)(s,{tookMs:11800,children:t})})]})]})}export{g as default,f as meta};