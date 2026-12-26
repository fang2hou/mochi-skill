import{$r as e,$s as t,Mc as n,Nc as r,Yr as i,Zr as a,ds as o,fs as s,mr as c,qi as l,s as u}from"./index-C9-qxVSJ.js";var d=r(n(),1),f=t(),p={title:{ja:`内容の入れ替え`,zh:`内容切换`,en:`Exchange`},group:`motion`,order:2},m=[`light`,`team`,`company`],h=i({ja:{swap:`その場で入れ替える`,swapNote:`前の内容が消えながら次の内容が現れ、高さも一緒に変わります。続けて押しても、見えているところから動きます。`,plan:`プラン`,names:{light:`個人`,team:`チーム`,company:`会社`},facts:{light:[[`人数`,`1人`],[`保存期間`,`30日`]],team:[[`人数`,`20人まで`],[`保存期間`,`1年`],[`共有`,`チーム内`],[`サポート`,`メール`]],company:[[`人数`,`制限なし`],[`保存期間`,`制限なし`],[`共有`,`社外も可`]]},below:`プランはいつでも変更できます。`},zh:{swap:`原地切换`,swapNote:`旧内容淡出的同时新内容淡入，高度随之变化。连续点击时，从眼前的状态接着动。`,plan:`方案`,names:{light:`个人`,team:`团队`,company:`企业`},facts:{light:[[`人数`,`1 人`],[`保存时间`,`30 天`]],team:[[`人数`,`最多 20 人`],[`保存时间`,`1 年`],[`共享`,`团队内`],[`支持`,`邮件`]],company:[[`人数`,`不限`],[`保存时间`,`不限`],[`共享`,`可对外`]]},below:`方案可以随时更改。`},en:{swap:`In its place`,swapNote:`The old content goes while the new comes, and the height glides along. Pressed again on the way, it goes on from what is seen.`,plan:`Plan`,names:{light:`Personal`,team:`Team`,company:`Company`},facts:{light:[[`People`,`1`],[`History`,`30 days`]],team:[[`People`,`Up to 20`],[`History`,`1 year`],[`Sharing`,`Within the team`],[`Support`,`Mail`]],company:[[`People`,`Any number`],[`History`,`Unlimited`],[`Sharing`,`Outside, too`]]},below:`You can change the plan at any time.`}});function g(){let t=a(h),[n,r]=(0,d.useState)(`light`);return(0,f.jsx)(u,{title:t.swap,props:[`value`,`exchangedWord`],note:t.swapNote,code:{ja:`import { useState } from "react";
import { Exchange, exchangedWord } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

type Plan = "light" | "team" | "company";

const plans: readonly Plan[] = ["light", "team", "company"];

const [plan, setPlan] = useState<Plan>("light");

      <Surface outlined radius="section">
        <SegmentedControl
          label="プラン"
          fill
          options={plans.map((value) => ({ value, label: { light: "個人", team: "チーム", company: "会社" }[value] }))}
          value={plan}
          onValueChange={setPlan}
        />
        <Exchange value={plan}>
          <FactList
            items={{
  light: [["人数", "1人"], ["保存期間", "30日"]],
  team: [["人数", "20人まで"], ["保存期間", "1年"], ["共有", "チーム内"], ["サポート", "メール"]],
  company: [["人数", "制限なし"], ["保存期間", "制限なし"], ["共有", "社外も可"]],
}[plan].map(([name, value]) => [
              name,
              <span key={name} className={exchangedWord}>
                {value}
              </span>,
            ])}
          />
        </Exchange>
        <p>プランはいつでも変更できます。</p>
      </Surface>`,zh:`import { useState } from "react";
import { Exchange, exchangedWord } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

type Plan = "light" | "team" | "company";

const plans: readonly Plan[] = ["light", "team", "company"];

const [plan, setPlan] = useState<Plan>("light");

      <Surface outlined radius="section">
        <SegmentedControl
          label="方案"
          fill
          options={plans.map((value) => ({ value, label: { light: "个人", team: "团队", company: "企业" }[value] }))}
          value={plan}
          onValueChange={setPlan}
        />
        <Exchange value={plan}>
          <FactList
            items={{
  light: [["人数", "1 人"], ["保存时间", "30 天"]],
  team: [["人数", "最多 20 人"], ["保存时间", "1 年"], ["共享", "团队内"], ["支持", "邮件"]],
  company: [["人数", "不限"], ["保存时间", "不限"], ["共享", "可对外"]],
}[plan].map(([name, value]) => [
              name,
              <span key={name} className={exchangedWord}>
                {value}
              </span>,
            ])}
          />
        </Exchange>
        <p>方案可以随时更改。</p>
      </Surface>`,en:`import { useState } from "react";
import { Exchange, exchangedWord } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

type Plan = "light" | "team" | "company";

const plans: readonly Plan[] = ["light", "team", "company"];

const [plan, setPlan] = useState<Plan>("light");

      <Surface outlined radius="section">
        <SegmentedControl
          label="Plan"
          fill
          options={plans.map((value) => ({ value, label: { light: "Personal", team: "Team", company: "Company" }[value] }))}
          value={plan}
          onValueChange={setPlan}
        />
        <Exchange value={plan}>
          <FactList
            items={{
  light: [["People", "1"], ["History", "30 days"]],
  team: [
    ["People", "Up to 20"],
    ["History", "1 year"],
    ["Sharing", "Within the team"],
    ["Support", "Mail"],
  ],
  company: [
    ["People", "Any number"],
    ["History", "Unlimited"],
    ["Sharing", "Outside, too"],
  ],
}[plan].map(([name, value]) => [
              name,
              <span key={name} className={exchangedWord}>
                {value}
              </span>,
            ])}
          />
        </Exchange>
        <p>You can change the plan at any time.</p>
      </Surface>`},children:(0,f.jsxs)(e,{outlined:!0,radius:`section`,className:`pv-exchange-card`,children:[(0,f.jsx)(l,{label:t.plan,fill:!0,options:m.map(e=>({value:e,label:t.names[e]})),value:n,onValueChange:r}),(0,f.jsx)(o,{value:n,children:(0,f.jsx)(c,{items:t.facts[n].map(([e,t])=>[e,(0,f.jsx)(`span`,{className:s,children:t},e)])})}),(0,f.jsx)(`p`,{className:`pv-exchange-note`,children:t.below})]})})}export{g as default,p as meta};