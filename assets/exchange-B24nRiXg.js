import{Os as e,Rs as t,Sr as n,a as r,fi as i,g as a,gc as o,h as s,la as c,mi as l,nl as u,tl as d,ui as f}from"./index-vj0hQeqi.js";var p=u(d(),1),m=o(),h={title:{ja:`内容の入れ替え`,zh:`内容切换`,en:`Exchange`},group:`motion`,order:2},g=f({ja:{loading:`読み込み中`,loadingNote:`すぐに届かないときだけ、同じ形の骨組みが現れます。`,reload:`読み込み直す`,swap:`その場で入れ替える`,swapNote:`前の内容が消えながら次の内容が現れ、高さも一緒に変わります。続けて押しても、見えているところから動きます。`,plan:`プラン`,names:{light:`個人`,team:`チーム`,company:`会社`},facts:{light:[[`人数`,`1人`],[`保存期間`,`30日`]],team:[[`人数`,`20人まで`],[`保存期間`,`1年`],[`共有`,`チーム内`],[`サポート`,`メール`]],company:[[`人数`,`制限なし`],[`保存期間`,`制限なし`],[`共有`,`社外も可`]]},below:`プランはいつでも変更できます。`},zh:{loading:`加载中`,loadingNote:`内容没有马上到达时，才出现同样形状的占位。`,reload:`重新加载`,swap:`原地切换`,swapNote:`旧内容淡出的同时新内容淡入，高度随之变化。连续点击时，从眼前的状态接着动。`,plan:`方案`,names:{light:`个人`,team:`团队`,company:`企业`},facts:{light:[[`人数`,`1 人`],[`保存时间`,`30 天`]],team:[[`人数`,`最多 20 人`],[`保存时间`,`1 年`],[`共享`,`团队内`],[`支持`,`邮件`]],company:[[`人数`,`不限`],[`保存时间`,`不限`],[`共享`,`可对外`]]},below:`方案可以随时更改。`},en:{loading:`Loading`,loadingNote:`A skeleton in the same shape comes only when the content is not there at once.`,reload:`Load again`,swap:`In its place`,swapNote:`The old content goes while the new comes, and the height glides along. Pressed again on the way, it goes on from what is seen.`,plan:`Plan`,names:{light:`Personal`,team:`Team`,company:`Company`},facts:{light:[[`People`,`1`],[`History`,`30 days`]],team:[[`People`,`Up to 20`],[`History`,`1 year`],[`Sharing`,`Within the team`],[`Support`,`Mail`]],company:[[`People`,`Any number`],[`History`,`Unlimited`],[`Sharing`,`Outside, too`]]},below:`You can change the plan at any time.`}});function _(){let t=i(g),r={light:{name:t.names.light,facts:t.facts.light},team:{name:t.names.team,facts:t.facts.team},company:{name:t.names.company,facts:t.facts.company}},[a,o]=(0,p.useState)(`light`);return(0,m.jsxs)(l,{outlined:!0,radius:`section`,style:{display:`grid`,gap:`var(--space-8)`,width:420,padding:`var(--space-10)`},children:[(0,m.jsx)(c,{label:t.plan,fill:!0,options:[{value:`light`,label:r.light.name},{value:`team`,label:r.team.name},{value:`company`,label:r.company.name}],value:a,onValueChange:o}),(0,m.jsx)(e,{value:a,children:(0,m.jsx)(n,{items:r[a].facts})}),(0,m.jsx)(`p`,{style:{margin:0,color:`var(--color-text-2)`,fontSize:`var(--text-sm)`},children:t.below})]})}function v(){let a=i(g),[o,s]=(0,p.useState)(!1);return(0,m.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:320},children:[(0,m.jsx)(e,{value:`plan`,loading:o,skeleton:(0,m.jsx)(r,{shape:`text`,count:2}),style:{width:`100%`},children:(0,m.jsx)(n,{items:a.facts.light})}),(0,m.jsx)(t,{tone:`secondary`,disabled:o,onClick:()=>{s(!0),window.setTimeout(()=>s(!1),1600)},children:a.reload})]})}function y(){let e=i(g);return(0,m.jsxs)(a,{children:[(0,m.jsx)(s,{id:`basic`,code:{ja:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "個人",
      facts: [
        ["人数", "1人"],
        ["保存期間", "30日"],
      ],
    },
    team: {
      name: "チーム",
      facts: [
        ["人数", "20人まで"],
        ["保存期間", "1年"],
        ["共有", "チーム内"],
        ["サポート", "メール"],
      ],
    },
    company: {
      name: "会社",
      facts: [
        ["人数", "制限なし"],
        ["保存期間", "制限なし"],
        ["共有", "社外も可"],
      ],
    },
  } satisfies Record<
    string,
    { name: string; facts: readonly (readonly [string, string])[] }
  >;
  const [plan, setPlan] = useState<keyof typeof plans>("light");
  return (
    <Surface
      outlined
      radius="section"
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 420,
        padding: "var(--space-10)",
      }}
    >
      <SegmentedControl
        label="プラン"
        fill
        options={[
          { value: "light", label: plans.light.name },
          { value: "team", label: plans.team.name },
          { value: "company", label: plans.company.name },
        ]}
        value={plan}
        onValueChange={setPlan}
      />
      <Exchange value={plan}>
        <FactList items={plans[plan].facts} />
      </Exchange>
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        プランはいつでも変更できます。
      </p>
    </Surface>
  );
}`,zh:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "个人",
      facts: [
        ["人数", "1 人"],
        ["保存时间", "30 天"],
      ],
    },
    team: {
      name: "团队",
      facts: [
        ["人数", "最多 20 人"],
        ["保存时间", "1 年"],
        ["共享", "团队内"],
        ["支持", "邮件"],
      ],
    },
    company: {
      name: "企业",
      facts: [
        ["人数", "不限"],
        ["保存时间", "不限"],
        ["共享", "可对外"],
      ],
    },
  } satisfies Record<
    string,
    { name: string; facts: readonly (readonly [string, string])[] }
  >;
  const [plan, setPlan] = useState<keyof typeof plans>("light");
  return (
    <Surface
      outlined
      radius="section"
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 420,
        padding: "var(--space-10)",
      }}
    >
      <SegmentedControl
        label="方案"
        fill
        options={[
          { value: "light", label: plans.light.name },
          { value: "team", label: plans.team.name },
          { value: "company", label: plans.company.name },
        ]}
        value={plan}
        onValueChange={setPlan}
      />
      <Exchange value={plan}>
        <FactList items={plans[plan].facts} />
      </Exchange>
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        方案可以随时更改。
      </p>
    </Surface>
  );
}`,en:`import { useState } from "react";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";

export function Basic() {
  const plans = {
    light: {
      name: "Personal",
      facts: [
        ["People", "1"],
        ["History", "30 days"],
      ],
    },
    team: {
      name: "Team",
      facts: [
        ["People", "Up to 20"],
        ["History", "1 year"],
        ["Sharing", "Within the team"],
        ["Support", "Mail"],
      ],
    },
    company: {
      name: "Company",
      facts: [
        ["People", "Any number"],
        ["History", "Unlimited"],
        ["Sharing", "Outside, too"],
      ],
    },
  } satisfies Record<
    string,
    { name: string; facts: readonly (readonly [string, string])[] }
  >;
  const [plan, setPlan] = useState<keyof typeof plans>("light");
  return (
    <Surface
      outlined
      radius="section"
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 420,
        padding: "var(--space-10)",
      }}
    >
      <SegmentedControl
        label="Plan"
        fill
        options={[
          { value: "light", label: plans.light.name },
          { value: "team", label: plans.team.name },
          { value: "company", label: plans.company.name },
        ]}
        value={plan}
        onValueChange={setPlan}
      />
      <Exchange value={plan}>
        <FactList items={plans[plan].facts} />
      </Exchange>
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        You can change the plan at any time.
      </p>
    </Surface>
  );
}`},needs:{parts:[`facts`,`segmented-control`,`surface`],packages:[]},title:e.swap,note:e.swapNote,of:_}),(0,m.jsx)(s,{id:`loading`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SkeletonShape } from "./ui/skeleton-shape";

export function Loading() {
  const [loading, setLoading] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <Exchange
        value="plan"
        loading={loading}
        skeleton={<SkeletonShape shape="text" count={2} />}
        style={{ width: "100%" }}
      >
        <FactList
          items={[
            ["人数", "1人"],
            ["保存期間", "30日"],
          ]}
        />
      </Exchange>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        読み込み直す
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SkeletonShape } from "./ui/skeleton-shape";

export function Loading() {
  const [loading, setLoading] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <Exchange
        value="plan"
        loading={loading}
        skeleton={<SkeletonShape shape="text" count={2} />}
        style={{ width: "100%" }}
      >
        <FactList
          items={[
            ["人数", "1 人"],
            ["保存时间", "30 天"],
          ]}
        />
      </Exchange>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        重新加载
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Exchange } from "./ui/exchange";
import { FactList } from "./ui/facts";
import { SkeletonShape } from "./ui/skeleton-shape";

export function Loading() {
  const [loading, setLoading] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 320,
      }}
    >
      <Exchange
        value="plan"
        loading={loading}
        skeleton={<SkeletonShape shape="text" count={2} />}
        style={{ width: "100%" }}
      >
        <FactList
          items={[
            ["People", "1"],
            ["History", "30 days"],
          ]}
        />
      </Exchange>
      <Button
        tone="secondary"
        disabled={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1600);
        }}
      >
        Load again
      </Button>
    </div>
  );
}`},needs:{parts:[`button`,`facts`,`skeleton-shape`],packages:[]},title:e.loading,note:e.loadingNote,of:v})]})}export{y as default,h as meta};