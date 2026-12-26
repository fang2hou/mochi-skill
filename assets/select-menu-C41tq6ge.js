import{Gc as e,H as t,Kc as n,ci as r,mr as i,oi as a,pr as o,uc as s}from"./index-xfvUetMA.js";var c=n(e(),1),l=s(),u={title:{ja:`表形式のセレクト`,zh:`数据选择框`,en:`Select menu`},group:`inputs`,order:8},d=a({ja:{one:`一つの項目を選ぶ`,chosenRow:`選択済み`,notChosen:`未選択`,noOptions:`選択肢なし`,place:`場所`,choosePlace:`場所を選択`,noPlace:`使える場所がありません`,north:`北館 3階 会議室`,south:`南館 1階 応接室`,online:`オンライン`,scene:`プランの比較`,sceneNote:`選ぶ前に、各行の数字を見比べられます。`,light:`ライト`,standard:`スタンダード`,usual:`既定`,team:`チーム`,enterprise:`エンタープライズ`,p3:`3名`,p20:`20名`,p100:`100名`,unlimited:`無制限`,perMonth:`1か月あたり`,price:`料金`,storage:`容量`,people:`人数`,plan:`契約プラン`,nextBill:`次回の請求`},zh:{one:`选择一项`,chosenRow:`已选`,notChosen:`未选`,noOptions:`没有选项`,place:`地点`,choosePlace:`选择地点`,noPlace:`没有可用的地点`,north:`北楼 3 层会议室`,south:`南楼 1 层接待室`,online:`线上`,scene:`比较套餐`,sceneNote:`选之前就能比较每一行的数字。`,light:`轻量版`,standard:`标准版`,usual:`默认`,team:`团队版`,enterprise:`企业版`,p3:`3 人`,p20:`20 人`,p100:`100 人`,unlimited:`不限`,perMonth:`每月`,price:`价格`,storage:`容量`,people:`人数`,plan:`套餐`,nextBill:`下次账单`},en:{one:`Choosing one`,chosenRow:`Chosen`,notChosen:`Not chosen`,noOptions:`No options`,place:`Place`,choosePlace:`Choose a place`,noPlace:`No place available`,north:`North wing, floor 3`,south:`South wing, floor 1`,online:`Online`,scene:`Comparing plans`,sceneNote:`You can compare the figures before you choose.`,light:`Light`,standard:`Standard`,usual:`Default`,team:`Team`,enterprise:`Enterprise`,p3:`3`,p20:`20`,p100:`100`,unlimited:`Unlimited`,perMonth:`Per month`,price:`Price`,storage:`Storage`,people:`People`,plan:`Plan`,nextBill:`Next bill`}});function f(){let e=r(d),n=[{value:`north`,label:e.north},{value:`south`,label:e.south},{value:`online`,label:e.online}],a=[{value:`light`,label:e.light,cells:[`¥980`,`10 GB`,e.p3]},{value:`standard`,label:e.standard,tag:e.usual,cells:[`¥2,400`,`100 GB`,e.p20]},{value:`team`,label:e.team,cells:[`¥7,800`,`500 GB`,e.p100]},{value:`enterprise`,label:e.enterprise,cells:[`¥24,000`,`2 TB`,e.unlimited]}],s={unit:e.perMonth,names:[e.price,e.storage,e.people]},[u,f]=(0,c.useState)(`north`),[p,m]=(0,c.useState)(`standard`),[h,g]=(0,c.useState)(),_=a.find(({value:e})=>e===p);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(i,{title:e.one,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const rooms = [
  { value: "north", label: "北館 3階 会議室" },
  { value: "south", label: "南館 1階 応接室" },
  { value: "online", label: "オンライン" },
] as const;
const [room, setRoom] = useState<(typeof rooms)[number]["value"]>("north");
const [empty, setEmpty] = useState<(typeof rooms)[number]["value"]>();

<SelectMenu
  label="場所"
  value={room}
  options={rooms}
  onValueChange={setRoom}
/>

<SelectMenu
  label="場所"
  placeholder="場所を選択"
  value={empty}
  options={rooms}
  onValueChange={setEmpty}
/>

<SelectMenu
  label="場所"
  placeholder="使える場所がありません"
  value={undefined}
  options={[]}
  onValueChange={() => undefined}
/>`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const rooms = [
  { value: "north", label: "北楼 3 层会议室" },
  { value: "south", label: "南楼 1 层接待室" },
  { value: "online", label: "线上" },
] as const;
const [room, setRoom] = useState<(typeof rooms)[number]["value"]>("north");
const [empty, setEmpty] = useState<(typeof rooms)[number]["value"]>();

<SelectMenu
  label="地点"
  value={room}
  options={rooms}
  onValueChange={setRoom}
/>

<SelectMenu
  label="地点"
  placeholder="选择地点"
  value={empty}
  options={rooms}
  onValueChange={setEmpty}
/>

<SelectMenu
  label="地点"
  placeholder="没有可用的地点"
  value={undefined}
  options={[]}
  onValueChange={() => undefined}
/>`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const rooms = [
  { value: "north", label: "North wing, floor 3" },
  { value: "south", label: "South wing, floor 1" },
  { value: "online", label: "Online" },
] as const;
const [room, setRoom] = useState<(typeof rooms)[number]["value"]>("north");
const [empty, setEmpty] = useState<(typeof rooms)[number]["value"]>();

<SelectMenu
  label="Place"
  value={room}
  options={rooms}
  onValueChange={setRoom}
/>

<SelectMenu
  label="Place"
  placeholder="Choose a place"
  value={empty}
  options={rooms}
  onValueChange={setEmpty}
/>

<SelectMenu
  label="Place"
  placeholder="No place available"
  value={undefined}
  options={[]}
  onValueChange={() => undefined}
/>`},children:[(0,l.jsx)(o,{label:e.chosenRow,children:(0,l.jsx)(t,{label:e.place,className:`pv-select-menu`,value:u,options:n,onValueChange:f})}),(0,l.jsx)(o,{label:e.notChosen,children:(0,l.jsx)(t,{label:e.place,className:`pv-select-menu`,placeholder:e.choosePlace,value:h,options:n,onValueChange:g})}),(0,l.jsx)(o,{label:e.noOptions,children:(0,l.jsx)(t,{label:e.place,className:`pv-select-menu`,placeholder:e.noPlace,value:void 0,options:[],onValueChange:()=>void 0})})]}),(0,l.jsx)(i,{title:e.scene,note:e.sceneNote,code:{ja:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const plans = [
  {
    value: "light",
    label: "ライト",
    cells: ["¥980", "10 GB", "3名"],
  },
  {
    value: "standard",
    label: "スタンダード",
    tag: "既定",
    cells: ["¥2,400", "100 GB", "20名"],
  },
  {
    value: "team",
    label: "チーム",
    cells: ["¥7,800", "500 GB", "100名"],
  },
  {
    value: "enterprise",
    label: "エンタープライズ",
    cells: ["¥24,000", "2 TB", "無制限"],
  },
] as const;
const columns = { unit: "1か月あたり", names: ["料金", "容量", "人数"] };
const [plan, setPlan] = useState<(typeof plans)[number]["value"]>("standard");
const chosen = plans.find(({ value }) => value === plan);

<div>
  <span>
    <strong>契約プラン</strong>
    <span>
      次回の請求 {chosen?.cells[0]}
    </span>
  </span>
  <SelectMenu
    label="契約プラン"
    align="end"
    value={plan}
    options={plans}
    columns={columns}
    onValueChange={setPlan}
  />
</div>`,zh:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const plans = [
  {
    value: "light",
    label: "轻量版",
    cells: ["¥980", "10 GB", "3 人"],
  },
  {
    value: "standard",
    label: "标准版",
    tag: "默认",
    cells: ["¥2,400", "100 GB", "20 人"],
  },
  {
    value: "team",
    label: "团队版",
    cells: ["¥7,800", "500 GB", "100 人"],
  },
  {
    value: "enterprise",
    label: "企业版",
    cells: ["¥24,000", "2 TB", "不限"],
  },
] as const;
const columns = { unit: "每月", names: ["价格", "容量", "人数"] };
const [plan, setPlan] = useState<(typeof plans)[number]["value"]>("standard");
const chosen = plans.find(({ value }) => value === plan);

<div>
  <span>
    <strong>套餐</strong>
    <span>
      下次账单 {chosen?.cells[0]}
    </span>
  </span>
  <SelectMenu
    label="套餐"
    align="end"
    value={plan}
    options={plans}
    columns={columns}
    onValueChange={setPlan}
  />
</div>`,en:`import { useState } from "react";
import { SelectMenu } from "./ui/select-menu";

const plans = [
  {
    value: "light",
    label: "Light",
    cells: ["¥980", "10 GB", "3"],
  },
  {
    value: "standard",
    label: "Standard",
    tag: "Default",
    cells: ["¥2,400", "100 GB", "20"],
  },
  {
    value: "team",
    label: "Team",
    cells: ["¥7,800", "500 GB", "100"],
  },
  {
    value: "enterprise",
    label: "Enterprise",
    cells: ["¥24,000", "2 TB", "Unlimited"],
  },
] as const;
const columns = { unit: "Per month", names: ["Price", "Storage", "People"] };
const [plan, setPlan] = useState<(typeof plans)[number]["value"]>("standard");
const chosen = plans.find(({ value }) => value === plan);

<div>
  <span>
    <strong>Plan</strong>
    <span>
      Next bill {chosen?.cells[0]}
    </span>
  </span>
  <SelectMenu
    label="Plan"
    align="end"
    value={plan}
    options={plans}
    columns={columns}
    onValueChange={setPlan}
  />
</div>`},children:(0,l.jsxs)(`div`,{className:`pv-select-menu-plan`,children:[(0,l.jsxs)(`span`,{children:[(0,l.jsx)(`strong`,{children:e.plan}),(0,l.jsxs)(`span`,{children:[e.nextBill,` `,_?.cells[0]]})]}),(0,l.jsx)(t,{label:e.plan,className:`pv-select-menu`,align:`end`,value:p,options:a,columns:s,onValueChange:m})]})})]})}export{f as default,u as meta};