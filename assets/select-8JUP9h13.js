import{t as e}from"./book-open-CyeBBURV.js";import{t}from"./calendar-B0-GmyEw.js";import{$ as n,$s as r,Ac as i,Q as a,Qs as o,Yr as s,Z as c,Zr as l,bc as u,cs as d,et as f,it as p,nt as m,o as h,rt as g,s as _,tt as v}from"./index-C9-qxVSJ.js";import{t as y}from"./users-BaeF-CNF.js";var b={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]};b.node;var x=i(b),S={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};S.node;var C=i(S),w=r(),T={title:{ja:`セレクト`,zh:`选择框`,en:`Select`},group:`inputs`,order:7},E=s({ja:{sizes:`サイズ`,views:{week:`週ごと`,month:`月ごと`,quarter:`四半期ごと`,year:`年ごと`},period:`表示する期間`,choosePeriod:`期間を選択`,invalidDisabled:`エラーと無効`,content:`選択肢の中身`,iconText:`アイコンと説明`,mine:`自分だけ`,mineNote:`ほかの人には表示されません`,team:`チームの全員`,teamNote:`チームに参加した人が編集できます`,link:`リンクを知っている人`,linkNote:`サインインしなくても読めます`,scope:`公開範囲`,long:`長い選択肢`,minutes:`議事録`,plan:`企画書`,report:`週次の報告`,longReport:`お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書`,template:`ひな形`,usual:`既定`,groups:`グループ分け`,zone:`タイムゾーン`,asia:`アジア`,europe:`ヨーロッパ`,america:`北アメリカ`,tokyo:`東京、大阪、札幌`,seoul:`ソウル`,shanghai:`北京、上海、香港`,singapore:`シンガポール、クアラルンプール`,london:`ロンドン、ダブリン`,paris:`パリ、ベルリン、マドリード`,newyork:`ニューヨーク、トロント`,losangeles:`ロサンゼルス、バンクーバー`,many:`多くの選択肢`,startTime:`開始時刻`,hour:e=>`${e}時`,scene:`種類で絞り込む`,sceneNote:`複数選べるときは、選んでも閉じません。`,filter:`種類で絞り込む`,all:`すべての種類`,comma:`、`,document:`文書`,event:`予定`,note:`ノート`},zh:{sizes:`尺寸`,views:{week:`按周`,month:`按月`,quarter:`按季度`,year:`按年`},period:`显示周期`,choosePeriod:`选择周期`,invalidDisabled:`出错与禁用`,content:`选项的内容`,iconText:`图标与说明`,mine:`仅自己`,mineNote:`其他人看不到`,team:`团队所有人`,teamNote:`加入团队的人可以编辑`,link:`知道链接的人`,linkNote:`无需登录即可阅读`,scope:`公开范围`,long:`很长的选项`,minutes:`会议纪要`,plan:`策划案`,report:`周报`,longReport:`与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办`,template:`模板`,usual:`默认`,groups:`分组`,zone:`时区`,asia:`亚洲`,europe:`欧洲`,america:`北美洲`,tokyo:`东京、大阪、札幌`,seoul:`首尔`,shanghai:`北京、上海、香港`,singapore:`新加坡、吉隆坡`,london:`伦敦、都柏林`,paris:`巴黎、柏林、马德里`,newyork:`纽约、多伦多`,losangeles:`洛杉矶、温哥华`,many:`很多选项`,startTime:`开始时间`,hour:e=>`${e} 点`,scene:`按种类筛选`,sceneNote:`可多选时，选完不会关闭。`,filter:`按种类筛选`,all:`所有种类`,comma:`、`,document:`文档`,event:`日程`,note:`笔记`},en:{sizes:`Sizes`,views:{week:`Weekly`,month:`Monthly`,quarter:`Quarterly`,year:`Yearly`},period:`Period shown`,choosePeriod:`Choose a period`,invalidDisabled:`Invalid and disabled`,content:`What an option holds`,iconText:`Icon and description`,mine:`Only me`,mineNote:`Nobody else sees it`,team:`Everyone in the team`,teamNote:`Anyone in the team can edit`,link:`Anyone with the link`,linkNote:`Readable without signing in`,scope:`Who can see it`,long:`Long options`,minutes:`Minutes`,plan:`Proposal`,report:`Weekly report`,longReport:`A longer report to share inside the company after a customer meeting, with decisions and follow-ups`,template:`Template`,usual:`Default`,groups:`Groups`,zone:`Time zone`,asia:`Asia`,europe:`Europe`,america:`North America`,tokyo:`Tokyo, Osaka, Sapporo`,seoul:`Seoul`,shanghai:`Beijing, Shanghai, Hong Kong`,singapore:`Singapore, Kuala Lumpur`,london:`London, Dublin`,paris:`Paris, Berlin, Madrid`,newyork:`New York, Toronto`,losangeles:`Los Angeles, Vancouver`,many:`Many options`,startTime:`Start time`,hour:e=>`${e}:00`,scene:`Filtering by kind`,sceneNote:`When several can be chosen, it stays open.`,filter:`Filter by kind`,all:`Every kind`,comma:`,`,document:`Documents`,event:`Events`,note:`Notes`}}),D=[`large`,`regular`,`small`,`compact`];function O(){let r=l(E),i={week:r.views.week,month:r.views.month,quarter:r.views.quarter,year:r.views.year},s={private:r.mine,team:r.team,public:r.link},b={tokyo:r.tokyo,seoul:r.seoul,shanghai:r.shanghai,singapore:r.singapore,london:r.london,paris:r.paris,newyork:r.newyork,losangeles:r.losangeles},S={minutes:r.minutes,plan:r.plan,report:r.report,long:r.longReport},T={document:r.document,event:r.event,note:r.note},O=Object.fromEntries(Array.from({length:24},(e,t)=>[`h${t}`,r.hour(t)]));return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(_,{title:r.sizes,code:{ja:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const views = {
  week: "週ごと",
  month: "月ごと",
  quarter: "四半期ごと",
  year: "年ごと",
};

{sizes.map((size) => (
  <div key={size}>
    <Select items={views} defaultValue="month">
      <SelectTrigger
        size={size}
        aria-label="表示する期間"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    <Select items={views}>
      <SelectTrigger
        size={size}
        aria-label="表示する期間"
      >
        <SelectValue placeholder="期間を選択" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
))}

  <Select items={views}>
    <SelectTrigger
      aria-label="表示する期間"
      data-invalid=""
    >
      <SelectValue placeholder="期間を選択" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">週ごと</SelectItem>
    </SelectContent>
  </Select>
  <Select items={views} defaultValue="week" disabled>
    <SelectTrigger aria-label="表示する期間">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">週ごと</SelectItem>
    </SelectContent>
  </Select>`,zh:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const views = {
  week: "按周",
  month: "按月",
  quarter: "按季度",
  year: "按年",
};

{sizes.map((size) => (
  <div key={size}>
    <Select items={views} defaultValue="month">
      <SelectTrigger
        size={size}
        aria-label="显示周期"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    <Select items={views}>
      <SelectTrigger
        size={size}
        aria-label="显示周期"
      >
        <SelectValue placeholder="选择周期" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
))}

  <Select items={views}>
    <SelectTrigger
      aria-label="显示周期"
      data-invalid=""
    >
      <SelectValue placeholder="选择周期" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">按周</SelectItem>
    </SelectContent>
  </Select>
  <Select items={views} defaultValue="week" disabled>
    <SelectTrigger aria-label="显示周期">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">按周</SelectItem>
    </SelectContent>
  </Select>`,en:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const views = {
  week: "Weekly",
  month: "Monthly",
  quarter: "Quarterly",
  year: "Yearly",
};

{sizes.map((size) => (
  <div key={size}>
    <Select items={views} defaultValue="month">
      <SelectTrigger
        size={size}
        aria-label="Period shown"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
    <Select items={views}>
      <SelectTrigger
        size={size}
        aria-label="Period shown"
      >
        <SelectValue placeholder="Choose a period" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(views).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
))}

  <Select items={views}>
    <SelectTrigger
      aria-label="Period shown"
      data-invalid=""
    >
      <SelectValue placeholder="Choose a period" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">Weekly</SelectItem>
    </SelectContent>
  </Select>
  <Select items={views} defaultValue="week" disabled>
    <SelectTrigger aria-label="Period shown">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="week">Weekly</SelectItem>
    </SelectContent>
  </Select>`},children:[D.map(e=>(0,w.jsxs)(h,{name:e,children:[(0,w.jsxs)(c,{items:i,defaultValue:`month`,children:[(0,w.jsx)(g,{size:e,className:`pv-select`,"aria-label":r.period,children:(0,w.jsx)(p,{})}),(0,w.jsx)(a,{children:Object.entries(i).map(([e,t])=>(0,w.jsx)(v,{value:e,children:t},e))})]}),(0,w.jsxs)(c,{items:i,children:[(0,w.jsx)(g,{size:e,className:`pv-select`,"aria-label":r.period,children:(0,w.jsx)(p,{placeholder:r.choosePeriod})}),(0,w.jsx)(a,{children:Object.entries(i).map(([e,t])=>(0,w.jsx)(v,{value:e,children:t},e))})]})]},e)),(0,w.jsxs)(h,{label:r.invalidDisabled,children:[(0,w.jsxs)(c,{items:i,children:[(0,w.jsx)(g,{className:`pv-select`,"aria-label":r.period,"data-invalid":``,children:(0,w.jsx)(p,{placeholder:r.choosePeriod})}),(0,w.jsx)(a,{children:(0,w.jsx)(v,{value:`week`,children:r.views.week})})]}),(0,w.jsxs)(c,{items:i,defaultValue:`week`,disabled:!0,children:[(0,w.jsx)(g,{className:`pv-select`,"aria-label":r.period,children:(0,w.jsx)(p,{})}),(0,w.jsx)(a,{children:(0,w.jsx)(v,{value:`week`,children:r.views.week})})]})]})]}),(0,w.jsxs)(_,{title:r.content,code:{ja:`import { Globe, Lock, Users } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const scopes = {
  private: "自分だけ",
  team: "チームの全員",
  public: "リンクを知っている人",
};
const zones = {
  tokyo: "東京、大阪、札幌",
  seoul: "ソウル",
  shanghai: "北京、上海、香港",
  singapore: "シンガポール、クアラルンプール",
  london: "ロンドン、ダブリン",
  paris: "パリ、ベルリン、マドリード",
  newyork: "ニューヨーク、トロント",
  losangeles: "ロサンゼルス、バンクーバー",
};
const templates = {
  minutes: "議事録",
  plan: "企画書",
  report: "週次の報告",
  long: "お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書",
};
const hours = Object.fromEntries(
  Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, (hour) => \`\${hour}\\u6642\`(hour)]),
);

<Select items={scopes} defaultValue="team">
  <SelectTrigger aria-label="公開範囲">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="private" icon={Lock} description="ほかの人には表示されません">
      自分だけ
    </SelectItem>
    <SelectItem value="team" icon={Users} description="チームに参加した人が編集できます">
      チームの全員
    </SelectItem>
    <SelectItem
      value="public"
      icon={Globe}
      description="サインインしなくても読めます"
      disabled
    >
      リンクを知っている人
    </SelectItem>
  </SelectContent>
</Select>

<Select items={templates} defaultValue="long">
  <SelectTrigger aria-label="ひな形">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(templates).map(([value, label]) => (
      <SelectItem
        key={value}
        value={value}
        tag={
          value === "minutes" ? <Badge>既定</Badge> : undefined
        }
      >
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

<Select items={zones} defaultValue="tokyo">
  <SelectTrigger aria-label="タイムゾーン">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel>アジア</SelectGroupLabel>
      <SelectItem value="tokyo">東京、大阪、札幌</SelectItem>
      <SelectItem value="seoul">ソウル</SelectItem>
      <SelectItem value="shanghai">北京、上海、香港</SelectItem>
      <SelectItem value="singapore">シンガポール、クアラルンプール</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>ヨーロッパ</SelectGroupLabel>
      <SelectItem value="london">ロンドン、ダブリン</SelectItem>
      <SelectItem value="paris">パリ、ベルリン、マドリード</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>北アメリカ</SelectGroupLabel>
      <SelectItem value="newyork">ニューヨーク、トロント</SelectItem>
      <SelectItem value="losangeles">ロサンゼルス、バンクーバー</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>

<Select items={hours} defaultValue="h9">
  <SelectTrigger aria-label="開始時刻">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(hours).map(([value, label]) => (
      <SelectItem key={value} value={value}>
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>`,zh:`import { Globe, Lock, Users } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const scopes = {
  private: "仅自己",
  team: "团队所有人",
  public: "知道链接的人",
};
const zones = {
  tokyo: "东京、大阪、札幌",
  seoul: "首尔",
  shanghai: "北京、上海、香港",
  singapore: "新加坡、吉隆坡",
  london: "伦敦、都柏林",
  paris: "巴黎、柏林、马德里",
  newyork: "纽约、多伦多",
  losangeles: "洛杉矶、温哥华",
};
const templates = {
  minutes: "会议纪要",
  plan: "策划案",
  report: "周报",
  long: "与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办",
};
const hours = Object.fromEntries(
  Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, (hour) => \`\${hour} \\u70B9\`(hour)]),
);

<Select items={scopes} defaultValue="team">
  <SelectTrigger aria-label="公开范围">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="private" icon={Lock} description="其他人看不到">
      仅自己
    </SelectItem>
    <SelectItem value="team" icon={Users} description="加入团队的人可以编辑">
      团队所有人
    </SelectItem>
    <SelectItem
      value="public"
      icon={Globe}
      description="无需登录即可阅读"
      disabled
    >
      知道链接的人
    </SelectItem>
  </SelectContent>
</Select>

<Select items={templates} defaultValue="long">
  <SelectTrigger aria-label="模板">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(templates).map(([value, label]) => (
      <SelectItem
        key={value}
        value={value}
        tag={
          value === "minutes" ? <Badge>默认</Badge> : undefined
        }
      >
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

<Select items={zones} defaultValue="tokyo">
  <SelectTrigger aria-label="时区">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel>亚洲</SelectGroupLabel>
      <SelectItem value="tokyo">东京、大阪、札幌</SelectItem>
      <SelectItem value="seoul">首尔</SelectItem>
      <SelectItem value="shanghai">北京、上海、香港</SelectItem>
      <SelectItem value="singapore">新加坡、吉隆坡</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>欧洲</SelectGroupLabel>
      <SelectItem value="london">伦敦、都柏林</SelectItem>
      <SelectItem value="paris">巴黎、柏林、马德里</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>北美洲</SelectGroupLabel>
      <SelectItem value="newyork">纽约、多伦多</SelectItem>
      <SelectItem value="losangeles">洛杉矶、温哥华</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>

<Select items={hours} defaultValue="h9">
  <SelectTrigger aria-label="开始时间">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(hours).map(([value, label]) => (
      <SelectItem key={value} value={value}>
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>`,en:`import { Globe, Lock, Users } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const scopes = {
  private: "Only me",
  team: "Everyone in the team",
  public: "Anyone with the link",
};
const zones = {
  tokyo: "Tokyo, Osaka, Sapporo",
  seoul: "Seoul",
  shanghai: "Beijing, Shanghai, Hong Kong",
  singapore: "Singapore, Kuala Lumpur",
  london: "London, Dublin",
  paris: "Paris, Berlin, Madrid",
  newyork: "New York, Toronto",
  losangeles: "Los Angeles, Vancouver",
};
const templates = {
  minutes: "Minutes",
  plan: "Proposal",
  report: "Weekly report",
  long: "A longer report to share inside the company after a customer meeting, with decisions and follow-ups",
};
const hours = Object.fromEntries(
  Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, (hour) => \`\${hour}:00\`(hour)]),
);

<Select items={scopes} defaultValue="team">
  <SelectTrigger aria-label="Who can see it">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="private" icon={Lock} description="Nobody else sees it">
      Only me
    </SelectItem>
    <SelectItem value="team" icon={Users} description="Anyone in the team can edit">
      Everyone in the team
    </SelectItem>
    <SelectItem
      value="public"
      icon={Globe}
      description="Readable without signing in"
      disabled
    >
      Anyone with the link
    </SelectItem>
  </SelectContent>
</Select>

<Select items={templates} defaultValue="long">
  <SelectTrigger aria-label="Template">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(templates).map(([value, label]) => (
      <SelectItem
        key={value}
        value={value}
        tag={
          value === "minutes" ? <Badge>Default</Badge> : undefined
        }
      >
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

<Select items={zones} defaultValue="tokyo">
  <SelectTrigger aria-label="Time zone">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectGroupLabel>Asia</SelectGroupLabel>
      <SelectItem value="tokyo">Tokyo, Osaka, Sapporo</SelectItem>
      <SelectItem value="seoul">Seoul</SelectItem>
      <SelectItem value="shanghai">Beijing, Shanghai, Hong Kong</SelectItem>
      <SelectItem value="singapore">Singapore, Kuala Lumpur</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>Europe</SelectGroupLabel>
      <SelectItem value="london">London, Dublin</SelectItem>
      <SelectItem value="paris">Paris, Berlin, Madrid</SelectItem>
    </SelectGroup>
    <SelectSeparator />
    <SelectGroup>
      <SelectGroupLabel>North America</SelectGroupLabel>
      <SelectItem value="newyork">New York, Toronto</SelectItem>
      <SelectItem value="losangeles">Los Angeles, Vancouver</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>

<Select items={hours} defaultValue="h9">
  <SelectTrigger aria-label="Start time">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    {Object.entries(hours).map(([value, label]) => (
      <SelectItem key={value} value={value}>
        {label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>`},children:[(0,w.jsx)(h,{label:r.iconText,children:(0,w.jsxs)(c,{items:s,defaultValue:`team`,children:[(0,w.jsx)(g,{className:`pv-select--wide`,"aria-label":r.scope,children:(0,w.jsx)(p,{})}),(0,w.jsxs)(a,{children:[(0,w.jsx)(v,{value:`private`,icon:C,description:r.mineNote,children:r.mine}),(0,w.jsx)(v,{value:`team`,icon:y,description:r.teamNote,children:r.team}),(0,w.jsx)(v,{value:`public`,icon:x,description:r.linkNote,disabled:!0,children:r.link})]})]})}),(0,w.jsx)(h,{label:r.long,children:(0,w.jsxs)(c,{items:S,defaultValue:`long`,children:[(0,w.jsx)(g,{className:`pv-select--wide`,"aria-label":r.template,children:(0,w.jsx)(p,{})}),(0,w.jsx)(a,{children:Object.entries(S).map(([e,t])=>(0,w.jsx)(v,{value:e,tag:e===`minutes`?(0,w.jsx)(o,{children:r.usual}):void 0,children:t},e))})]})}),(0,w.jsx)(h,{label:r.groups,children:(0,w.jsxs)(c,{items:b,defaultValue:`tokyo`,children:[(0,w.jsx)(g,{className:`pv-select--wide`,"aria-label":r.zone,children:(0,w.jsx)(p,{})}),(0,w.jsxs)(a,{children:[(0,w.jsxs)(n,{children:[(0,w.jsx)(f,{children:r.asia}),(0,w.jsx)(v,{value:`tokyo`,children:r.tokyo}),(0,w.jsx)(v,{value:`seoul`,children:r.seoul}),(0,w.jsx)(v,{value:`shanghai`,children:r.shanghai}),(0,w.jsx)(v,{value:`singapore`,children:r.singapore})]}),(0,w.jsx)(m,{}),(0,w.jsxs)(n,{children:[(0,w.jsx)(f,{children:r.europe}),(0,w.jsx)(v,{value:`london`,children:r.london}),(0,w.jsx)(v,{value:`paris`,children:r.paris})]}),(0,w.jsx)(m,{}),(0,w.jsxs)(n,{children:[(0,w.jsx)(f,{children:r.america}),(0,w.jsx)(v,{value:`newyork`,children:r.newyork}),(0,w.jsx)(v,{value:`losangeles`,children:r.losangeles})]})]})]})}),(0,w.jsx)(h,{label:r.many,children:(0,w.jsxs)(c,{items:O,defaultValue:`h9`,children:[(0,w.jsx)(g,{className:`pv-select`,"aria-label":r.startTime,children:(0,w.jsx)(p,{})}),(0,w.jsx)(a,{className:`pv-select__short`,children:Object.entries(O).map(([e,t])=>(0,w.jsx)(v,{value:e,children:t},e))})]})})]}),(0,w.jsx)(_,{title:r.scene,note:r.sceneNote,code:{ja:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const kinds = { document: "文書", event: "予定", note: "ノート" };

<Select multiple defaultValue={["document", "event"]} items={kinds}>
  <SelectTrigger
    aria-label="種類で絞り込む"
    leading={<Icon icon={FileText} />}
  >
    <SelectValue>
      {(chosen: readonly ("document" | "event" | "note")[]) =>
        chosen.length === 0
          ? "すべての種類"
          : chosen.map((kind) => kinds[kind]).join("、")
      }
    </SelectValue>
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="document" icon={FileText}>
      文書
    </SelectItem>
    <SelectItem value="event" icon={Calendar}>
      予定
    </SelectItem>
    <SelectItem value="note" icon={BookOpen}>
      ノート
    </SelectItem>
  </SelectContent>
</Select>`,zh:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const kinds = { document: "文档", event: "日程", note: "笔记" };

<Select multiple defaultValue={["document", "event"]} items={kinds}>
  <SelectTrigger
    aria-label="按种类筛选"
    leading={<Icon icon={FileText} />}
  >
    <SelectValue>
      {(chosen: readonly ("document" | "event" | "note")[]) =>
        chosen.length === 0
          ? "所有种类"
          : chosen.map((kind) => kinds[kind]).join("、")
      }
    </SelectValue>
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="document" icon={FileText}>
      文档
    </SelectItem>
    <SelectItem value="event" icon={Calendar}>
      日程
    </SelectItem>
    <SelectItem value="note" icon={BookOpen}>
      笔记
    </SelectItem>
  </SelectContent>
</Select>`,en:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const kinds = { document: "Documents", event: "Events", note: "Notes" };

<Select multiple defaultValue={["document", "event"]} items={kinds}>
  <SelectTrigger
    aria-label="Filter by kind"
    leading={<Icon icon={FileText} />}
  >
    <SelectValue>
      {(chosen: readonly ("document" | "event" | "note")[]) =>
        chosen.length === 0
          ? "Every kind"
          : chosen.map((kind) => kinds[kind]).join(",")
      }
    </SelectValue>
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="document" icon={FileText}>
      Documents
    </SelectItem>
    <SelectItem value="event" icon={Calendar}>
      Events
    </SelectItem>
    <SelectItem value="note" icon={BookOpen}>
      Notes
    </SelectItem>
  </SelectContent>
</Select>`},children:(0,w.jsxs)(c,{multiple:!0,defaultValue:[`document`,`event`],items:T,children:[(0,w.jsx)(g,{className:`pv-select--wide`,"aria-label":r.filter,leading:(0,w.jsx)(d,{icon:u}),children:(0,w.jsx)(p,{children:e=>e.length===0?r.all:e.map(e=>T[e]).join(r.comma)})}),(0,w.jsxs)(a,{children:[(0,w.jsx)(v,{value:`document`,icon:u,children:r.document}),(0,w.jsx)(v,{value:`event`,icon:t,children:r.event}),(0,w.jsx)(v,{value:`note`,icon:e,children:r.note})]})]})})]})}export{O as default,T as meta};