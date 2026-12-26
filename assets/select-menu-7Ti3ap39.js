import{$c as e,H as t,Qc as n,ci as r,dr as i,fr as a,pc as o,pr as s,ui as c}from"./index-DdVsLJx9.js";var l=e(n(),1),u=o(),d={title:{ja:`表形式のセレクト`,zh:`数据选择框`,en:`Select menu`},group:`inputs`,order:8},f=r({ja:{one:`基本`,disabled:`無効`,sizes:`サイズ`,notChosen:`未選択`,noOptions:`選択肢なし`,place:`場所`,choosePlace:`場所を選択`,noPlace:`使える場所がありません`,north:`北館 3階 会議室`,south:`南館 1階 応接室`,online:`オンライン`,scene:`プランの比較`,sceneNote:`選ぶ前に、各行の数字を見比べられます。`,light:`ライト`,standard:`スタンダード`,usual:`既定`,team:`チーム`,enterprise:`エンタープライズ`,p3:`3名`,p20:`20名`,p100:`100名`,unlimited:`無制限`,perMonth:`1か月あたり`,price:`料金`,storage:`容量`,people:`人数`,plan:`契約プラン`,nextBill:`次回の請求`},zh:{one:`基本用法`,disabled:`禁用`,sizes:`尺寸`,notChosen:`未选`,noOptions:`没有选项`,place:`地点`,choosePlace:`选择地点`,noPlace:`没有可用的地点`,north:`北楼 3 层会议室`,south:`南楼 1 层接待室`,online:`线上`,scene:`比较套餐`,sceneNote:`选之前就能比较每一行的数字。`,light:`轻量版`,standard:`标准版`,usual:`默认`,team:`团队版`,enterprise:`企业版`,p3:`3 人`,p20:`20 人`,p100:`100 人`,unlimited:`不限`,perMonth:`每月`,price:`价格`,storage:`容量`,people:`人数`,plan:`套餐`,nextBill:`下次账单`},en:{one:`Basic`,disabled:`Disabled`,sizes:`Sizes`,notChosen:`Not chosen`,noOptions:`No options`,place:`Place`,choosePlace:`Choose a place`,noPlace:`No place available`,north:`North wing, floor 3`,south:`South wing, floor 1`,online:`Online`,scene:`Comparing plans`,sceneNote:`You can compare the figures before you choose.`,light:`Light`,standard:`Standard`,usual:`Default`,team:`Team`,enterprise:`Enterprise`,p3:`3`,p20:`20`,p100:`100`,unlimited:`Unlimited`,perMonth:`Per month`,price:`Price`,storage:`Storage`,people:`People`,plan:`Plan`,nextBill:`Next bill`}});function p(){let e=c(f),n=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,l.useState)(`north`);return(0,u.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,u.jsx)(t,{label:e.place,value:r,onValueChange:i,options:n})})}function m(){let e=c(f),n=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,l.useState)();return(0,u.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,u.jsx)(t,{label:e.place,placeholder:e.choosePlace,value:r,onValueChange:i,options:n})})}function h(){let e=c(f);return(0,u.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,u.jsx)(t,{label:e.place,placeholder:e.noPlace,value:void 0,options:[],onValueChange:()=>void 0})})}function g(){let e=c(f),n=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}];return(0,u.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,u.jsx)(t,{label:e.place,disabled:!0,value:`north`,onValueChange:()=>void 0,options:n})})}function _(){let e=c(f),n=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],[r,i]=(0,l.useState)(`north`);return(0,u.jsxs)(s,{by:`size`,wide:!0,children:[(0,u.jsx)(t,{size:`large`,label:e.place,value:r,options:n,onValueChange:i}),(0,u.jsx)(t,{size:`regular`,label:e.place,value:r,options:n,onValueChange:i}),(0,u.jsx)(t,{size:`small`,label:e.place,value:r,options:n,onValueChange:i}),(0,u.jsx)(t,{size:`compact`,label:e.place,value:r,options:n,onValueChange:i})]})}function v(){let e=c(f),n=[{value:`light`,label:e.light,cells:[`¥980`,`10 GB`,e.p3]},{value:`standard`,label:e.standard,tag:e.usual,cells:[`¥2,400`,`100 GB`,e.p20]},{value:`team`,label:e.team,cells:[`¥7,800`,`500 GB`,e.p100]},{value:`enterprise`,label:e.enterprise,cells:[`¥24,000`,`2 TB`,e.unlimited]}],[r,i]=(0,l.useState)(`standard`),a=n.find(({value:e})=>e===r);return(0,u.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--space-8)`},children:[(0,u.jsxs)(`div`,{style:{display:`grid`},children:[(0,u.jsx)(`strong`,{children:e.plan}),(0,u.jsxs)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:[e.nextBill,` `,a?.cells[0]]})]}),(0,u.jsx)(`div`,{style:{display:`grid`,width:220},children:(0,u.jsx)(t,{label:e.plan,align:`end`,value:r,options:n,columns:{unit:e.perMonth,names:[e.price,e.storage,e.people]},onValueChange:i})})]})}function y(){let e=c(f);return(0,u.jsxs)(a,{children:[(0,u.jsx)(i,{id:`basic`,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Basic() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="場所"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Basic() {
  const rooms = [
    { value: "north", label: "北楼 3 层会议室" },
    { value: "south", label: "南楼 1 层接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="地点"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Basic() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="Place"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.one,of:p}),(0,u.jsx)(i,{id:`placeholder`,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="場所"
        placeholder="場所を選択"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "北楼 3 层会议室" },
    { value: "south", label: "南楼 1 层接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="地点"
        placeholder="选择地点"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="Place"
        placeholder="Choose a place"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.notChosen,of:m}),(0,u.jsx)(i,{id:`no-options`,code:{ja:`import { SelectMenu } from "./ui/select-menu";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="場所"
        placeholder="使える場所がありません"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,zh:`import { SelectMenu } from "./ui/select-menu";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="地点"
        placeholder="没有可用的地点"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,en:`import { SelectMenu } from "./ui/select-menu";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="Place"
        placeholder="No place available"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.noOptions,of:h}),(0,u.jsx)(i,{id:`disabled`,code:{ja:`import { SelectMenu } from "./ui/select-menu";

export function Disabled() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="場所"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,zh:`import { SelectMenu } from "./ui/select-menu";

export function Disabled() {
  const rooms = [
    { value: "north", label: "北楼 3 层会议室" },
    { value: "south", label: "南楼 1 层接待室" },
    { value: "online", label: "线上" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="地点"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,en:`import { SelectMenu } from "./ui/select-menu";

export function Disabled() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label="Place"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:g}),(0,u.jsx)(i,{id:`sizes`,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Sizes() {
  const rooms = [
    { value: "north", label: "北館 3階 会議室" },
    { value: "south", label: "南館 1階 応接室" },
    { value: "online", label: "オンライン" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SelectMenu
        size="large"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="regular"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="small"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="compact"
        label="場所"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Sizes() {
  const rooms = [
    { value: "north", label: "北楼 3 层会议室" },
    { value: "south", label: "南楼 1 层接待室" },
    { value: "online", label: "线上" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SelectMenu
        size="large"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="regular"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="small"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="compact"
        label="地点"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Sizes() {
  const rooms = [
    { value: "north", label: "North wing, floor 3" },
    { value: "south", label: "South wing, floor 1" },
    { value: "online", label: "Online" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SelectMenu
        size="large"
        label="Place"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="regular"
        label="Place"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="small"
        label="Place"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="compact"
        label="Place"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:_}),(0,u.jsx)(i,{id:`plans`,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Plans() {
  const plans = [
    { value: "light", label: "ライト", cells: ["¥980", "10 GB", "3名"] },
    {
      value: "standard",
      label: "スタンダード",
      tag: "既定",
      cells: ["¥2,400", "100 GB", "20名"],
    },
    { value: "team", label: "チーム", cells: ["¥7,800", "500 GB", "100名"] },
    {
      value: "enterprise",
      label: "エンタープライズ",
      cells: ["¥24,000", "2 TB", "無制限"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>契約プラン</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          次回の請求 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <SelectMenu
          label="契約プラン"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "1か月あたり", names: ["料金", "容量", "人数"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Plans() {
  const plans = [
    { value: "light", label: "轻量版", cells: ["¥980", "10 GB", "3 人"] },
    {
      value: "standard",
      label: "标准版",
      tag: "默认",
      cells: ["¥2,400", "100 GB", "20 人"],
    },
    { value: "team", label: "团队版", cells: ["¥7,800", "500 GB", "100 人"] },
    {
      value: "enterprise",
      label: "企业版",
      cells: ["¥24,000", "2 TB", "不限"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>套餐</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          下次账单 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <SelectMenu
          label="套餐"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "每月", names: ["价格", "容量", "人数"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

export function Plans() {
  const plans = [
    { value: "light", label: "Light", cells: ["¥980", "10 GB", "3"] },
    {
      value: "standard",
      label: "Standard",
      tag: "Default",
      cells: ["¥2,400", "100 GB", "20"],
    },
    { value: "team", label: "Team", cells: ["¥7,800", "500 GB", "100"] },
    {
      value: "enterprise",
      label: "Enterprise",
      cells: ["¥24,000", "2 TB", "Unlimited"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>Plan</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          Next bill {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <SelectMenu
          label="Plan"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "Per month", names: ["Price", "Storage", "People"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:v})]})}export{y as default,d as meta};