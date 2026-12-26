import{Gc as e,Kc as t,Ss as n,ci as r,er as i,ia as a,mr as o,oi as s,uc as c,ui as l}from"./index-DxttYhgb.js";var u=t(e(),1),d=c(),f={title:{ja:`内容の入れ替え`,zh:`内容切换`,en:`Exchange`},group:`motion`,order:2},p=[`light`,`team`,`company`],m=s({ja:{swap:`その場で入れ替える`,swapNote:`前の内容が消えながら次の内容が現れ、高さも一緒に変わります。続けて押しても、見えているところから動きます。`,plan:`プラン`,names:{light:`個人`,team:`チーム`,company:`会社`},facts:{light:[[`人数`,`1人`],[`保存期間`,`30日`]],team:[[`人数`,`20人まで`],[`保存期間`,`1年`],[`共有`,`チーム内`],[`サポート`,`メール`]],company:[[`人数`,`制限なし`],[`保存期間`,`制限なし`],[`共有`,`社外も可`]]},below:`プランはいつでも変更できます。`},zh:{swap:`原地切换`,swapNote:`旧内容淡出的同时新内容淡入，高度随之变化。连续点击时，从眼前的状态接着动。`,plan:`方案`,names:{light:`个人`,team:`团队`,company:`企业`},facts:{light:[[`人数`,`1 人`],[`保存时间`,`30 天`]],team:[[`人数`,`最多 20 人`],[`保存时间`,`1 年`],[`共享`,`团队内`],[`支持`,`邮件`]],company:[[`人数`,`不限`],[`保存时间`,`不限`],[`共享`,`可对外`]]},below:`方案可以随时更改。`},en:{swap:`In its place`,swapNote:`The old content goes while the new comes, and the height glides along. Pressed again on the way, it goes on from what is seen.`,plan:`Plan`,names:{light:`Personal`,team:`Team`,company:`Company`},facts:{light:[[`People`,`1`],[`History`,`30 days`]],team:[[`People`,`Up to 20`],[`History`,`1 year`],[`Sharing`,`Within the team`],[`Support`,`Mail`]],company:[[`People`,`Any number`],[`History`,`Unlimited`],[`Sharing`,`Outside, too`]]},below:`You can change the plan at any time.`}});function h(){let e=r(m),[t,s]=(0,u.useState)(`light`);return(0,d.jsx)(o,{title:e.swap,props:[`value`],note:e.swapNote,code:{ja:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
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
          <FactList items={{
  light: [["人数", "1人"], ["保存期間", "30日"]],
  team: [["人数", "20人まで"], ["保存期間", "1年"], ["共有", "チーム内"], ["サポート", "メール"]],
  company: [["人数", "制限なし"], ["保存期間", "制限なし"], ["共有", "社外も可"]],
}[plan]} />
        </Exchange>
        <p>プランはいつでも変更できます。</p>
      </Surface>`,zh:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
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
          <FactList items={{
  light: [["人数", "1 人"], ["保存时间", "30 天"]],
  team: [["人数", "最多 20 人"], ["保存时间", "1 年"], ["共享", "团队内"], ["支持", "邮件"]],
  company: [["人数", "不限"], ["保存时间", "不限"], ["共享", "可对外"]],
}[plan]} />
        </Exchange>
        <p>方案可以随时更改。</p>
      </Surface>`,en:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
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
          <FactList items={{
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
}[plan]} />
        </Exchange>
        <p>You can change the plan at any time.</p>
      </Surface>`},children:(0,d.jsxs)(l,{outlined:!0,radius:`section`,className:`pv-exchange-card`,children:[(0,d.jsx)(a,{label:e.plan,fill:!0,options:p.map(t=>({value:t,label:e.names[t]})),value:t,onValueChange:s}),(0,d.jsx)(n,{value:t,children:(0,d.jsx)(i,{items:e.facts[t]})}),(0,d.jsx)(`p`,{className:`pv-exchange-note`,children:e.below})]})})}export{h as default,f as meta};