import{Hc as e,O as t,Vc as n,ii as r,ni as i,o as a,oc as o,s}from"./index-DhEqkKWZ.js";import{t as c}from"./toggle-DHEGS4D3.js";import{t as l}from"./voice-level-CNnU5nuy.js";import{n as u}from"./voice-script-Cn3_EjS3.js";var d=e(n(),1),f=o(),p={title:{ja:`声の大きさ`,zh:`音量波形`,en:`Voice level`},group:`agents`,order:22},m=i({ja:{scene:`声に合わせて動く`,sceneNote:`声は中央から外へ広がります。黙っている間は点のまま動きません。動きを減らす設定では、1本の棒になります。`,speak:`話す`,states:`大きさ`,level:`声の大きさ`},zh:{scene:`随声音起伏`,sceneNote:`声音从中间向两边传开，没人说话时只是一排静止的点。开启减弱动态效果后，会变成一根横条。`,speak:`说话`,states:`音量`,level:`音量`},en:{scene:`Moves with a voice`,sceneNote:`The voice spreads from the middle, and the points stand still while nobody speaks. Under reduced motion it is one plain bar.`,speak:`Speak`,states:`Level`,level:`Level`}});function h(){let e=r(m),[n,i]=(0,d.useState)(!0),[o,p]=(0,d.useState)(.6);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{title:e.scene,props:[`level`],note:e.sceneNote,code:{ja:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

const [speaks, setSpeaks] = useState(true);

<div>
  <VoiceLevel level={() => (speaks ? murmur(performance.now()) : 0)} />
  <Toggle pressed={speaks} onPressedChange={setSpeaks}>
    話す
  </Toggle>
</div>`,zh:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

const [speaks, setSpeaks] = useState(true);

<div>
  <VoiceLevel level={() => (speaks ? murmur(performance.now()) : 0)} />
  <Toggle pressed={speaks} onPressedChange={setSpeaks}>
    说话
  </Toggle>
</div>`,en:`import { useState } from "react";
import { Toggle } from "./ui/toggle";
import { VoiceLevel } from "./ui/voice-level";

const [speaks, setSpeaks] = useState(true);

<div>
  <VoiceLevel level={() => (speaks ? murmur(performance.now()) : 0)} />
  <Toggle pressed={speaks} onPressedChange={setSpeaks}>
    Speak
  </Toggle>
</div>`},children:(0,f.jsxs)(`div`,{className:`pv-voice-level`,children:[(0,f.jsx)(l,{level:()=>n?u(performance.now()):0}),(0,f.jsx)(c,{pressed:n,onPressedChange:i,children:e.speak})]})}),(0,f.jsxs)(s,{title:e.states,code:{ja:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

const [level, setLevel] = useState(0.6);

{[0, 0.3, 1].map((each) => (
  <div key={each}>
    <VoiceLevel level={each} />
  </div>
))}

  <div>
    <VoiceLevel level={level} />
    <Slider
      label="声の大きさ"
      showValue
      min={0}
      max={1}
      step={0.05}
      value={level}
      onValueChange={setLevel}
    />
  </div>`,zh:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

const [level, setLevel] = useState(0.6);

{[0, 0.3, 1].map((each) => (
  <div key={each}>
    <VoiceLevel level={each} />
  </div>
))}

  <div>
    <VoiceLevel level={level} />
    <Slider
      label="音量"
      showValue
      min={0}
      max={1}
      step={0.05}
      value={level}
      onValueChange={setLevel}
    />
  </div>`,en:`import { useState } from "react";
import { Slider } from "./ui/slider";
import { VoiceLevel } from "./ui/voice-level";

const [level, setLevel] = useState(0.6);

{[0, 0.3, 1].map((each) => (
  <div key={each}>
    <VoiceLevel level={each} />
  </div>
))}

  <div>
    <VoiceLevel level={level} />
    <Slider
      label="Level"
      showValue
      min={0}
      max={1}
      step={0.05}
      value={level}
      onValueChange={setLevel}
    />
  </div>`},children:[[0,.3,1].map(e=>(0,f.jsx)(a,{name:String(e),children:(0,f.jsx)(l,{level:e})},e)),(0,f.jsx)(a,{children:(0,f.jsxs)(`div`,{className:`pv-voice-level`,children:[(0,f.jsx)(l,{level:o}),(0,f.jsx)(t,{label:e.level,showValue:!0,min:0,max:1,step:.05,value:o,onValueChange:p})]})})]})]})}export{h as default,p as meta};