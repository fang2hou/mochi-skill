import{Gc as e,Kc as t,Ni as n,Ps as r,ci as i,cr as a,oi as o,sr as s,uc as c}from"./index-xfvUetMA.js";var l=t(e(),1),u=c(),d={title:{ja:`追いかける背景`,zh:`跟随底色`,en:`Following plate`},group:`motion`,order:21},f=o({ja:{current:`選択のある列`,currentNote:`動いている途中で行き先が変わっても、そのときの位置と速さのまま次へ向かいます。`,hover:`選択のない列`,hoverNote:`選ばれた行がなければ、ポインターを追う背景だけになります。`,periods:`期間`,today:`今日`,yesterday:`昨日`,week:`この1週間`,month:`この1か月`,all:`すべての期間`},zh:{current:`有选中项的一列`,currentNote:`移动途中换了目标，也会保持当时的位置和速度继续前进。`,hover:`没有选中项的一列`,hoverNote:`没有选中的行时，只有跟随指针的底色。`,periods:`时间范围`,today:`今天`,yesterday:`昨天`,week:`最近一周`,month:`最近一个月`,all:`全部时间`},en:{current:`A column with a choice`,currentNote:`Sent elsewhere halfway, it goes on from where it is, as fast as it is.`,hover:`A column without a choice`,hoverNote:`With no row chosen, only the background that follows the pointer is left.`,periods:`Period`,today:`Today`,yesterday:`Yesterday`,week:`Past week`,month:`Past month`,all:`All time`}}),p={height:36,padding:`0 var(--space-6)`,border:0,outlineOffset:-2,borderRadius:`var(--radius-button)`,background:`none`,color:`var(--color-text)`,textAlign:`start`,cursor:`pointer`};function m(){let e=i(f),t=[e.today,e.yesterday,e.week,e.month,e.all],[a,o]=(0,l.useState)(e.yesterday);return(0,u.jsxs)(`div`,{role:`group`,"aria-label":e.periods,style:{position:`relative`,display:`grid`,gap:`var(--menu-gap)`,width:280},children:[(0,u.jsx)(n,{}),t.map(e=>(0,u.jsx)(`button`,{type:`button`,className:`ui-plate-row ${r}`,style:p,"aria-current":e===a||void 0,onClick:()=>o(e),children:(0,u.jsx)(`span`,{className:`ui-bold-room`,"data-text":e,children:e})},e))]})}function h(){let e=i(f);return(0,u.jsxs)(`div`,{role:`group`,"aria-label":e.periods,style:{position:`relative`,display:`grid`,gap:`var(--menu-gap)`,width:280},children:[(0,u.jsx)(n,{}),(0,u.jsx)(`button`,{type:`button`,className:`ui-plate-row ${r}`,style:p,children:e.today}),(0,u.jsx)(`button`,{type:`button`,className:`ui-plate-row ${r}`,style:p,children:e.yesterday}),(0,u.jsx)(`button`,{type:`button`,className:`ui-plate-row ${r}`,style:p,children:e.week})]})}function g(){let e=i(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(s,{id:`with-choice`,code:{ja:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["今日", "昨日", "この1週間", "この1か月", "すべての期間"];
  const [chosen, setChosen] = useState("昨日");
  return (
    <div
      role="group"
      aria-label="期間"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-plate-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,zh:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["今天", "昨天", "最近一周", "最近一个月", "全部时间"];
  const [chosen, setChosen] = useState("昨天");
  return (
    <div
      role="group"
      aria-label="时间范围"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-plate-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,en:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["Today", "Yesterday", "Past week", "Past month", "All time"];
  const [chosen, setChosen] = useState("Yesterday");
  return (
    <div
      role="group"
      aria-label="Period"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-plate-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`},needs:[],title:e.current,note:e.currentNote,of:m}),(0,u.jsx)(s,{id:`without-choice`,code:{ja:`import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="期間"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        今日
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        昨日
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        この1週間
      </button>
    </div>
  );
}`,zh:`import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="时间范围"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        今天
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        昨天
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        最近一周
      </button>
    </div>
  );
}`,en:`import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  color: "var(--color-text)",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="Period"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <FollowingPlate />
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        Today
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        Yesterday
      </button>
      <button
        type="button"
        className={\`ui-plate-row \${pressClass}\`}
        style={row}
      >
        Past week
      </button>
    </div>
  );
}`},needs:[],title:e.hover,note:e.hoverNote,of:h})]})}export{g as default,d as meta};