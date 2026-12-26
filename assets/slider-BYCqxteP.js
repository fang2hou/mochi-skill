import{Gc as e,Kc as t,b as n,ci as r,cr as i,oi as a,sr as o,uc as s}from"./index-DISv5XuY.js";var c=t(e(),1),l=s(),u={title:{ja:`スライダー`,zh:`滑块`,en:`Slider`},group:`inputs`,order:13},d=a({ja:{basic:`基本`,withValue:`名前と値`,percent:`割合で表示`,disabled:`無効`,volume:`音量`,share:`割合`,light:`明るさ`,range:`範囲`,hours:`受付時間`,from:`開始`,to:`終了`,scene:`文字の大きさ`,textSize:`文字の大きさ`,text:`読みやすい大きさに合わせてください。`},zh:{basic:`基本用法`,withValue:`带名称与数值`,percent:`按百分比显示`,disabled:`禁用`,volume:`音量`,share:`比例`,light:`亮度`,range:`范围`,hours:`受理时间`,from:`开始`,to:`结束`,scene:`阅读字号`,textSize:`文字大小`,text:`调到你读着舒服的大小。`},en:{basic:`Basic`,withValue:`With label and value`,percent:`As a percentage`,disabled:`Disabled`,volume:`Volume`,share:`Share`,light:`Brightness`,range:`Range`,hours:`Opening hours`,from:`From`,to:`To`,scene:`Reading size`,textSize:`Text size`,text:`Set it to a size you find easy to read.`}});function f(){let e=r(d);return(0,l.jsx)(n,{"aria-label":e.volume,defaultValue:60,style:{width:360}})}function p(){let e=r(d);return(0,l.jsx)(n,{label:e.volume,showValue:!0,defaultValue:40,style:{width:360}})}function m(){let e=r(d);return(0,l.jsx)(n,{label:e.share,showValue:!0,defaultValue:.25,min:0,max:1,step:.05,format:{style:`percent`},style:{width:360}})}function h(){let e=r(d),[t,i]=(0,c.useState)([9,18]);return(0,l.jsx)(n,{label:e.hours,showValue:(e,[t,n])=>`${t}:00 – ${n}:00`,thumbLabels:[e.from,e.to],min:0,max:24,minStepsBetweenValues:1,value:t,onValueChange:i,style:{width:360}})}function g(){let e=r(d);return(0,l.jsx)(n,{label:e.light,showValue:!0,defaultValue:70,disabled:!0,style:{width:360}})}function _(){let e=r(d),[t,i]=(0,c.useState)(18);return(0,l.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:360},children:[(0,l.jsx)(n,{label:e.textSize,showValue:(e,[t])=>`${t}px`,min:12,max:28,value:t,onValueChange:i}),(0,l.jsx)(`p`,{style:{height:80,margin:0,lineHeight:1.5,fontSize:t},children:e.text})]})}function v(){let e=r(d);return(0,l.jsxs)(i,{children:[(0,l.jsx)(o,{id:`basic`,code:{ja:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="音量" defaultValue={60} style={{ width: 360 }} />;
}`,zh:`import { Slider } from "./ui/slider";

export function Basic() {
  return <Slider aria-label="音量" defaultValue={60} style={{ width: 360 }} />;
}`,en:`import { Slider } from "./ui/slider";

export function Basic() {
  return (
    <Slider aria-label="Volume" defaultValue={60} style={{ width: 360 }} />
  );
}`},needs:[],title:e.basic,of:f}),(0,l.jsx)(o,{id:`with-value`,code:{ja:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="音量" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="音量" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`,en:`import { Slider } from "./ui/slider";

export function WithValue() {
  return (
    <Slider label="Volume" showValue defaultValue={40} style={{ width: 360 }} />
  );
}`},needs:[],title:e.withValue,of:p}),(0,l.jsx)(o,{id:`percent`,code:{ja:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="割合"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="比例"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`,en:`import { Slider } from "./ui/slider";

export function Percent() {
  return (
    <Slider
      label="Share"
      showValue
      defaultValue={0.25}
      min={0}
      max={1}
      step={0.05}
      format={{ style: "percent" }}
      style={{ width: 360 }}
    />
  );
}`},needs:[],title:e.percent,of:m}),(0,l.jsx)(o,{id:`range`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="受付時間"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["開始", "終了"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="受理时间"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["开始", "结束"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function Range() {
  const [hours, setHours] = useState<readonly number[]>([9, 18]);
  return (
    <Slider
      label="Opening hours"
      showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
      thumbLabels={["From", "To"]}
      min={0}
      max={24}
      minStepsBetweenValues={1}
      value={hours}
      onValueChange={setHours}
      style={{ width: 360 }}
    />
  );
}`},needs:[],title:e.range,of:h}),(0,l.jsx)(o,{id:`disabled`,code:{ja:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="明るさ"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="亮度"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`,en:`import { Slider } from "./ui/slider";

export function Disabled() {
  return (
    <Slider
      label="Brightness"
      showValue
      defaultValue={70}
      disabled
      style={{ width: 360 }}
    />
  );
}`},needs:[],title:e.disabled,of:g}),(0,l.jsx)(o,{id:`reading-size`,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="文字の大きさ"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        読みやすい大きさに合わせてください。
      </p>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="文字大小"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        调到你读着舒服的大小。
      </p>
    </div>
  );
}`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

export function ReadingSize() {
  const [size, setSize] = useState(18);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Slider
        label="Text size"
        showValue={(_, [value]) => \`\${value}px\`}
        min={12}
        max={28}
        value={size}
        onValueChange={setSize}
      />
      <p style={{ height: 80, margin: 0, lineHeight: 1.5, fontSize: size }}>
        Set it to a size you find easy to read.
      </p>
    </div>
  );
}`},needs:[],title:e.scene,of:_})]})}export{v as default,u as meta};