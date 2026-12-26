import{t as e}from"./bell-CLzsV3tY.js";import{t}from"./plus-HEkmp5VI.js";import{Ga as n,Gc as r,Ha as i,Ka as a,Kc as o,Ms as s,Tc as c,Ua as l,Wa as u,ci as d,mr as f,oi as p,pr as m,qa as h,uc as g,ys as _}from"./index-xfvUetMA.js";/* empty css               */var v=o(r(),1),y=g(),b={title:{ja:`ポップオーバー`,zh:`气泡`,en:`Popover`},group:`overlays`,order:3},x=p({ja:{sides:`出てくる向き`,sidesNote:`ボタンの側から現れて動き、閉じるときは同じ道を戻ります。`,top:`上`,bottom:`下`,left:`左`,right:`右`,start:`先頭`,center:`中央`,end:`末尾`,notices:`通知`,two:`新しい議事録が2件あります。`,padded:`文や入力欄を入れる`,paddedNote:`標準では、メニューのように 4px だけ空けます。`,view:`表示の設定`,viewText:`一覧に出す会議の期間を選びます。`,days:`さかのぼる日数`,apply:`適用する`,none:`通知はありません`,noneText:`会議が終わると、ここに議事録が届きます。`,grows:`開いてから伸びる`,growsNote:`中身が増えても初めの側にとどまり、反対側へ飛びません。`,addGuests:`参加者を追加`,guests:`参加者`,oneMore:`もう1人追加`,sato:`佐藤 美咲`,tanaka:`田中 健`,suzuki:`鈴木 遥`,takahashi:`高橋 悠`,ito:`伊藤 葵`},zh:{sides:`方向`,sidesNote:`从触发按钮一侧淡入并移动，关闭时原路返回。`,top:`上`,bottom:`下`,left:`左`,right:`右`,start:`起点`,center:`居中`,end:`终点`,notices:`通知`,two:`有 2 份新的会议纪要。`,padded:`放文字和表单`,paddedNote:`默认只留 4px，像菜单一样。`,view:`显示设置`,viewText:`选择列表里显示多久以内的会议。`,days:`往前天数`,apply:`应用`,none:`没有通知`,noneText:`会议结束后，纪要会送到这里。`,grows:`打开后变高`,growsNote:`内容增长时留在最初的一侧，不会突然翻到另一边。`,addGuests:`添加参会人`,guests:`参会人`,oneMore:`再加一人`,sato:`林 晓雯`,tanaka:`陈 宇`,suzuki:`赵 一帆`,takahashi:`王 思远`,ito:`周 可欣`},en:{sides:`Side and alignment`,sidesNote:`It comes from the side of its button and goes back the same way.`,top:`Top`,bottom:`Bottom`,left:`Left`,right:`Right`,start:`Start`,center:`Centre`,end:`End`,notices:`Notifications`,two:`There are two new sets of minutes.`,padded:`Room for text and fields`,paddedNote:`By default it keeps only 4px, like a menu.`,view:`View settings`,viewText:`Choose how far back the list goes.`,days:`Days back`,apply:`Apply`,none:`No notifications`,noneText:`When a meeting ends, its minutes arrive here.`,grows:`Growing while open`,growsNote:`As the content grows it stays on its side and never flips to the other.`,addGuests:`Add guests`,guests:`Guests`,oneMore:`One more`,sato:`Maya Reed`,tanaka:`Owen Clarke`,suzuki:`Ines Duarte`,takahashi:`Theo Lang`,ito:`Ruth Okoye`}});function S(){let e=d(x),n=[e.sato,e.tanaka,e.suzuki,e.takahashi,e.ito],[r,o]=(0,v.useState)(1);return(0,y.jsxs)(i,{onOpenChange:e=>e&&o(1),children:[(0,y.jsx)(h,{render:(0,y.jsx)(s,{tone:`secondary`,leading:(0,y.jsx)(_,{icon:t})}),children:e.addGuests}),(0,y.jsxs)(u,{padded:!0,holdSide:!0,align:`start`,children:[(0,y.jsx)(a,{children:e.guests}),(0,y.jsx)(`ul`,{className:`pv-overlay-list`,children:n.slice(0,r).map(e=>(0,y.jsx)(`li`,{className:`pv-overlay-list__row`,children:e},e))}),(0,y.jsx)(s,{tone:`ghost`,size:`small`,disabled:r===n.length,onClick:()=>o(r+1),children:e.oneMore})]})]})}function C(){let t=d(x),r=[[`top`,t.top],[`bottom`,t.bottom],[`left`,t.left],[`right`,t.right]],o=[[`start`,t.start],[`center`,t.center],[`end`,t.end]];return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(f,{title:t.sides,note:t.sidesNote,code:{ja:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

const sides = [
  ["top", "上"],
  ["bottom", "下"],
  ["left", "左"],
  ["right", "右"],
] as const;
const aligns = [
  ["start", "先頭"],
  ["center", "中央"],
  ["end", "末尾"],
] as const;

{sides.map(([side, label]) => (
  <Popover key={side}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent side={side}>
      <PopoverTitle>通知</PopoverTitle>
      <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
    </PopoverContent>
  </Popover>
))}

{aligns.map(([align, label]) => (
  <Popover key={align}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent align={align}>
      <PopoverTitle>通知</PopoverTitle>
      <PopoverDescription>新しい議事録が2件あります。</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`,zh:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

const sides = [
  ["top", "上"],
  ["bottom", "下"],
  ["left", "左"],
  ["right", "右"],
] as const;
const aligns = [
  ["start", "起点"],
  ["center", "居中"],
  ["end", "终点"],
] as const;

{sides.map(([side, label]) => (
  <Popover key={side}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent side={side}>
      <PopoverTitle>通知</PopoverTitle>
      <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
    </PopoverContent>
  </Popover>
))}

{aligns.map(([align, label]) => (
  <Popover key={align}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent align={align}>
      <PopoverTitle>通知</PopoverTitle>
      <PopoverDescription>有 2 份新的会议纪要。</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`,en:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

const sides = [
  ["top", "Top"],
  ["bottom", "Bottom"],
  ["left", "Left"],
  ["right", "Right"],
] as const;
const aligns = [
  ["start", "Start"],
  ["center", "Centre"],
  ["end", "End"],
] as const;

{sides.map(([side, label]) => (
  <Popover key={side}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent side={side}>
      <PopoverTitle>Notifications</PopoverTitle>
      <PopoverDescription>There are two new sets of minutes.</PopoverDescription>
    </PopoverContent>
  </Popover>
))}

{aligns.map(([align, label]) => (
  <Popover key={align}>
    <PopoverTrigger render={<Button tone="secondary" />}>
      {label}
    </PopoverTrigger>
    <PopoverContent align={align}>
      <PopoverTitle>Notifications</PopoverTitle>
      <PopoverDescription>There are two new sets of minutes.</PopoverDescription>
    </PopoverContent>
  </Popover>
))}`},children:[(0,y.jsx)(m,{name:`side`,children:r.map(([e,r])=>(0,y.jsxs)(i,{children:[(0,y.jsx)(h,{render:(0,y.jsx)(s,{tone:`secondary`}),children:r}),(0,y.jsxs)(u,{side:e,children:[(0,y.jsx)(a,{children:t.notices}),(0,y.jsx)(n,{children:t.two})]})]},e))}),(0,y.jsx)(m,{name:`align`,children:o.map(([e,r])=>(0,y.jsxs)(i,{children:[(0,y.jsx)(h,{render:(0,y.jsx)(s,{tone:`secondary`}),children:r}),(0,y.jsxs)(u,{align:e,children:[(0,y.jsx)(a,{children:t.notices}),(0,y.jsx)(n,{children:t.two})]})]},e))})]}),(0,y.jsx)(f,{title:t.padded,props:[`padded`],note:t.paddedNote,code:{ja:`import { Bell, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

<Popover>
  <PopoverTrigger
    render={
      <Button
        tone="secondary"
        leading={<Icon icon={SlidersHorizontal} />}
      />
    }
  >
    表示の設定
  </PopoverTrigger>
  <PopoverContent padded align="start">
    <PopoverTitle>表示の設定</PopoverTitle>
    <PopoverDescription>一覧に出す会議の期間を選びます。</PopoverDescription>
    <label>
      <span>さかのぼる日数</span>
      <input
        inputMode="numeric"
        defaultValue="30"
      />
    </label>
    <PopoverClose render={<Button tone="primary" size="small" />}>
      適用する
    </PopoverClose>
  </PopoverContent>
</Popover>
<Popover>
  <PopoverTrigger
    render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
  >
    通知
  </PopoverTrigger>
  <PopoverContent padded>
    <PopoverTitle>通知はありません</PopoverTitle>
    <PopoverDescription>会議が終わると、ここに議事録が届きます。</PopoverDescription>
  </PopoverContent>
</Popover>`,zh:`import { Bell, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

<Popover>
  <PopoverTrigger
    render={
      <Button
        tone="secondary"
        leading={<Icon icon={SlidersHorizontal} />}
      />
    }
  >
    显示设置
  </PopoverTrigger>
  <PopoverContent padded align="start">
    <PopoverTitle>显示设置</PopoverTitle>
    <PopoverDescription>选择列表里显示多久以内的会议。</PopoverDescription>
    <label>
      <span>往前天数</span>
      <input
        inputMode="numeric"
        defaultValue="30"
      />
    </label>
    <PopoverClose render={<Button tone="primary" size="small" />}>
      应用
    </PopoverClose>
  </PopoverContent>
</Popover>
<Popover>
  <PopoverTrigger
    render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
  >
    通知
  </PopoverTrigger>
  <PopoverContent padded>
    <PopoverTitle>没有通知</PopoverTitle>
    <PopoverDescription>会议结束后，纪要会送到这里。</PopoverDescription>
  </PopoverContent>
</Popover>`,en:`import { Bell, SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

<Popover>
  <PopoverTrigger
    render={
      <Button
        tone="secondary"
        leading={<Icon icon={SlidersHorizontal} />}
      />
    }
  >
    View settings
  </PopoverTrigger>
  <PopoverContent padded align="start">
    <PopoverTitle>View settings</PopoverTitle>
    <PopoverDescription>Choose how far back the list goes.</PopoverDescription>
    <label>
      <span>Days back</span>
      <input
        inputMode="numeric"
        defaultValue="30"
      />
    </label>
    <PopoverClose render={<Button tone="primary" size="small" />}>
      Apply
    </PopoverClose>
  </PopoverContent>
</Popover>
<Popover>
  <PopoverTrigger
    render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
  >
    Notifications
  </PopoverTrigger>
  <PopoverContent padded>
    <PopoverTitle>No notifications</PopoverTitle>
    <PopoverDescription>When a meeting ends, its minutes arrive here.</PopoverDescription>
  </PopoverContent>
</Popover>`},children:(0,y.jsxs)(m,{children:[(0,y.jsxs)(i,{children:[(0,y.jsx)(h,{render:(0,y.jsx)(s,{tone:`secondary`,leading:(0,y.jsx)(_,{icon:c})}),children:t.view}),(0,y.jsxs)(u,{padded:!0,align:`start`,children:[(0,y.jsx)(a,{children:t.view}),(0,y.jsx)(n,{children:t.viewText}),(0,y.jsxs)(`label`,{className:`pv-overlay-field`,children:[(0,y.jsx)(`span`,{className:`pv-overlay-field__label`,children:t.days}),(0,y.jsx)(`input`,{className:`pv-overlay-input`,inputMode:`numeric`,defaultValue:`30`})]}),(0,y.jsx)(l,{render:(0,y.jsx)(s,{tone:`primary`,size:`small`}),children:t.apply})]})]}),(0,y.jsxs)(i,{children:[(0,y.jsx)(h,{render:(0,y.jsx)(s,{tone:`ghost`,leading:(0,y.jsx)(_,{icon:e})}),children:t.notices}),(0,y.jsxs)(u,{padded:!0,children:[(0,y.jsx)(a,{children:t.none}),(0,y.jsx)(n,{children:t.noneText})]})]})]})}),(0,y.jsx)(f,{title:t.grows,props:[`holdSide`],note:t.growsNote,code:{ja:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

function Growing() {
  const people = ["佐藤 美咲", "田中 健", "鈴木 遥", "高橋 悠", "伊藤 葵"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        参加者を追加
      </PopoverTrigger>
      <PopoverContent padded holdSide align="start">
        <PopoverTitle>参加者</PopoverTitle>
        <ul>
          {people.slice(0, shown).map((name) => (
            <li key={name}>
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          もう1人追加
        </Button>
      </PopoverContent>
    </Popover>
  );
}

<Growing />`,zh:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

function Growing() {
  const people = ["林 晓雯", "陈 宇", "赵 一帆", "王 思远", "周 可欣"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        添加参会人
      </PopoverTrigger>
      <PopoverContent padded holdSide align="start">
        <PopoverTitle>参会人</PopoverTitle>
        <ul>
          {people.slice(0, shown).map((name) => (
            <li key={name}>
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          再加一人
        </Button>
      </PopoverContent>
    </Popover>
  );
}

<Growing />`,en:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

function Growing() {
  const people = ["Maya Reed", "Owen Clarke", "Ines Duarte", "Theo Lang", "Ruth Okoye"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        Add guests
      </PopoverTrigger>
      <PopoverContent padded holdSide align="start">
        <PopoverTitle>Guests</PopoverTitle>
        <ul>
          {people.slice(0, shown).map((name) => (
            <li key={name}>
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          One more
        </Button>
      </PopoverContent>
    </Popover>
  );
}

<Growing />`},children:(0,y.jsx)(m,{children:(0,y.jsx)(S,{})})})]})}export{C as default,b as meta};