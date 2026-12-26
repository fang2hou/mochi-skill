import{Gc as e,Kc as t,b as n,ci as r,mr as i,oi as a,uc as o}from"./index-DxttYhgb.js";var s=t(e(),1),c=o(),l={title:{ja:`スライダー`,zh:`滑块`,en:`Slider`},group:`inputs`,order:13},u=a({ja:{forms:`書式`,volume:`音量`,share:`割合`,light:`明るさ`,range:`範囲`,hours:`受付時間`,from:`開始`,to:`終了`,scene:`文字の大きさ`,textSize:`文字の大きさ`,text:`読みやすい大きさに合わせてください。`},zh:{forms:`形式`,volume:`音量`,share:`比例`,light:`亮度`,range:`范围`,hours:`受理时间`,from:`开始`,to:`结束`,scene:`阅读字号`,textSize:`文字大小`,text:`调到你读着舒服的大小。`},en:{forms:`Formats`,volume:`Volume`,share:`Share`,light:`Brightness`,range:`Range`,hours:`Opening hours`,from:`From`,to:`To`,scene:`Reading size`,textSize:`Text size`,text:`Set it to a size you find easy to read.`}});function d(){let e=r(u),[t,a]=(0,s.useState)(18),[o,l]=(0,s.useState)([9,18]);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:e.forms,code:{ja:`import { Slider } from "./ui/slider";

<div>
  <Slider aria-label="音量" defaultValue={60} />
  <Slider label="音量" showValue defaultValue={40} />
  <Slider
    label="割合"
    showValue
    defaultValue={0.25}
    min={0}
    max={1}
    step={0.05}
    format={{ style: "percent" }}
  />
  <Slider label="明るさ" showValue defaultValue={70} disabled />
</div>`,zh:`import { Slider } from "./ui/slider";

<div>
  <Slider aria-label="音量" defaultValue={60} />
  <Slider label="音量" showValue defaultValue={40} />
  <Slider
    label="比例"
    showValue
    defaultValue={0.25}
    min={0}
    max={1}
    step={0.05}
    format={{ style: "percent" }}
  />
  <Slider label="亮度" showValue defaultValue={70} disabled />
</div>`,en:`import { Slider } from "./ui/slider";

<div>
  <Slider aria-label="Volume" defaultValue={60} />
  <Slider label="Volume" showValue defaultValue={40} />
  <Slider
    label="Share"
    showValue
    defaultValue={0.25}
    min={0}
    max={1}
    step={0.05}
    format={{ style: "percent" }}
  />
  <Slider label="Brightness" showValue defaultValue={70} disabled />
</div>`},children:(0,c.jsxs)(`div`,{className:`pv-slider-column`,children:[(0,c.jsx)(n,{"aria-label":e.volume,defaultValue:60}),(0,c.jsx)(n,{label:e.volume,showValue:!0,defaultValue:40}),(0,c.jsx)(n,{label:e.share,showValue:!0,defaultValue:.25,min:0,max:1,step:.05,format:{style:`percent`}}),(0,c.jsx)(n,{label:e.light,showValue:!0,defaultValue:70,disabled:!0})]})}),(0,c.jsx)(i,{title:e.range,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [hours, setHours] = useState<readonly number[]>([9, 18]);

<div>
  <Slider
    label="受付時間"
    showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
    thumbLabels={["開始", "終了"]}
    min={0}
    max={24}
    minStepsBetweenValues={1}
    value={hours}
    onValueChange={setHours}
  />
</div>`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [hours, setHours] = useState<readonly number[]>([9, 18]);

<div>
  <Slider
    label="受理时间"
    showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
    thumbLabels={["开始", "结束"]}
    min={0}
    max={24}
    minStepsBetweenValues={1}
    value={hours}
    onValueChange={setHours}
  />
</div>`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [hours, setHours] = useState<readonly number[]>([9, 18]);

<div>
  <Slider
    label="Opening hours"
    showValue={(_, [from, to]) => \`\${from}:00 – \${to}:00\`}
    thumbLabels={["From", "To"]}
    min={0}
    max={24}
    minStepsBetweenValues={1}
    value={hours}
    onValueChange={setHours}
  />
</div>`},children:(0,c.jsx)(`div`,{className:`pv-slider-column`,children:(0,c.jsx)(n,{label:e.hours,showValue:(e,[t,n])=>`${t}:00 – ${n}:00`,thumbLabels:[e.from,e.to],min:0,max:24,minStepsBetweenValues:1,value:o,onValueChange:l})})}),(0,c.jsx)(i,{title:e.scene,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [size, setSize] = useState(18);

<div>
  <Slider
    label="文字の大きさ"
    showValue={(_, [value]) => \`\${value}px\`}
    min={12}
    max={28}
    value={size}
    onValueChange={setSize}
  />
  <p style={{ fontSize: size }}>
    読みやすい大きさに合わせてください。
  </p>
</div>`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [size, setSize] = useState(18);

<div>
  <Slider
    label="文字大小"
    showValue={(_, [value]) => \`\${value}px\`}
    min={12}
    max={28}
    value={size}
    onValueChange={setSize}
  />
  <p style={{ fontSize: size }}>
    调到你读着舒服的大小。
  </p>
</div>`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";

const [size, setSize] = useState(18);

<div>
  <Slider
    label="Text size"
    showValue={(_, [value]) => \`\${value}px\`}
    min={12}
    max={28}
    value={size}
    onValueChange={setSize}
  />
  <p style={{ fontSize: size }}>
    Set it to a size you find easy to read.
  </p>
</div>`},children:(0,c.jsxs)(`div`,{className:`pv-slider-column`,children:[(0,c.jsx)(n,{label:e.textSize,showValue:(e,[t])=>`${t}px`,min:12,max:28,value:t,onValueChange:a}),(0,c.jsx)(`p`,{className:`pv-slider-text`,style:{fontSize:t},children:e.text})]})})]})}export{d as default,l as meta};