import{Gc as e,Kc as t,Ni as n,Ps as r,ci as i,mr as a,oi as o,uc as s}from"./index-DISv5XuY.js";var c=t(e(),1),l=s(),u={title:{ja:`追いかける背景`,zh:`跟随底色`,en:`Following plate`},group:`motion`,order:21},d=o({ja:{current:`選択のある列`,currentNote:`動いている途中で行き先が変わっても、そのときの位置と速さのまま次へ向かいます。`,hover:`選択のない列`,hoverNote:`選ばれた行がなければ、ポインターを追う背景だけになります。`,periods:`期間`,rows:[`今日`,`昨日`,`この1週間`,`この1か月`,`すべての期間`]},zh:{current:`有选中项的一列`,currentNote:`移动途中换了目标，也会保持当时的位置和速度继续前进。`,hover:`没有选中项的一列`,hoverNote:`没有选中的行时，只有跟随指针的底色。`,periods:`时间范围`,rows:[`今天`,`昨天`,`最近一周`,`最近一个月`,`全部时间`]},en:{current:`A column with a choice`,currentNote:`Sent elsewhere halfway, it goes on from where it is, as fast as it is.`,hover:`A column without a choice`,hoverNote:`With no row chosen, only the background that follows the pointer is left.`,periods:`Period`,rows:[`Today`,`Yesterday`,`Past week`,`Past month`,`All time`]}});function f({chosen:e,onChoose:t}){let a=i(d);return(0,l.jsxs)(`div`,{className:`pv-plate-list`,role:`group`,"aria-label":a.periods,children:[(0,l.jsx)(n,{}),a.rows.map((n,i)=>(0,l.jsx)(`button`,{type:`button`,className:`pv-plate-list__row ui-plate-row ${r}`,"aria-current":i===e||void 0,onClick:()=>t?.(i),children:(0,l.jsx)(`span`,{className:`ui-bold-room`,"data-text":n,children:n})},n))]})}function p(){let e=i(d),[t,n]=(0,c.useState)(1);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(a,{title:e.current,props:[`aria-current`],note:e.currentNote,code:{ja:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="期間">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods chosen={chosen} onChoose={setChosen} />`,zh:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="时间范围">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods chosen={chosen} onChoose={setChosen} />`,en:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="Period">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods chosen={chosen} onChoose={setChosen} />`},children:(0,l.jsx)(f,{chosen:t,onChoose:n})}),(0,l.jsx)(a,{title:e.hover,note:e.hoverNote,code:{ja:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="期間">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods />`,zh:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="时间范围">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods />`,en:`import { useState } from "react";
import { FollowingPlate } from "./ui/following-plate";
import { pressClass } from "./ui/press";

function Periods({
  chosen,
  onChoose,
}: {
  readonly chosen?: number;
  readonly onChoose?: (index: number) => void;
}) {
  return (
    <div role="group" aria-label="Period">
      <FollowingPlate />
      {function map() { [native code] }((name, index) => (
        <button
          key={name}
          type="button"
          className={\`pv-plate-list__row ui-plate-row \${pressClass}\`}
          aria-current={index === chosen || undefined}
          onClick={() => onChoose?.(index)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}

const [chosen, setChosen] = useState(1);

<Periods />`},children:(0,l.jsx)(f,{})})]})}export{p as default,u as meta};