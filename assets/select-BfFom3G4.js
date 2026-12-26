import{t as e}from"./book-open-DW9wuI2N.js";import{t}from"./calendar-vngdEILA.js";import{$ as n,Hs as r,Mc as i,Nc as a,_ as o,at as s,bl as c,ci as l,et as u,g as d,h as f,it as p,ll as m,nt as h,oi as g,ot as _,rt as v,tt as y}from"./index-m7bek6sq.js";import{t as b}from"./users-round-Cj0sRGD_.js";var x={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]};x.node;var S=c(x),C={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};C.node;var w=c(C),T=a(),E={title:{ja:`セレクト`,zh:`选择框`,en:`Select`},group:`inputs`,order:7},D=g({ja:{basic:`基本`,placeholder:`未選択`,invalid:`エラー`,disabled:`無効`,tag:`目印を付ける`,sizes:`サイズ`,views:{week:`週ごと`,month:`月ごと`,quarter:`四半期ごと`,year:`年ごと`},period:`表示する期間`,choosePeriod:`期間を選択`,iconText:`アイコンと説明`,mine:`自分だけ`,mineNote:`ほかの人には表示されません`,team:`チームの全員`,teamNote:`チームに参加した人が編集できます`,link:`リンクを知っている人`,linkNote:`サインインしなくても読めます`,scope:`公開範囲`,long:`長い選択肢`,minutes:`議事録`,plan:`企画書`,report:`週次の報告`,longReport:`お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書`,template:`ひな形`,usual:`既定`,groups:`グループ分け`,zone:`タイムゾーン`,asia:`アジア`,europe:`ヨーロッパ`,america:`北アメリカ`,tokyo:`東京、大阪、札幌`,seoul:`ソウル`,shanghai:`北京、上海、香港`,singapore:`シンガポール、クアラルンプール`,london:`ロンドン、ダブリン`,paris:`パリ、ベルリン、マドリード`,newyork:`ニューヨーク、トロント`,losangeles:`ロサンゼルス、バンクーバー`,many:`多くの選択肢`,startTime:`開始時刻`,oclock:`時`,scene:`種類で絞り込む`,sceneNote:`複数選べるときは、選んでも閉じません。`,filter:`種類で絞り込む`,all:`すべての種類`,comma:`、`,document:`文書`,event:`予定`,note:`ノート`},zh:{basic:`基本用法`,placeholder:`尚未选择`,invalid:`出错`,disabled:`禁用`,tag:`带标记`,sizes:`尺寸`,views:{week:`按周`,month:`按月`,quarter:`按季度`,year:`按年`},period:`显示周期`,choosePeriod:`选择周期`,iconText:`图标与说明`,mine:`仅自己`,mineNote:`其他人看不到`,team:`团队所有人`,teamNote:`加入团队的人可以编辑`,link:`知道链接的人`,linkNote:`无需登录即可阅读`,scope:`公开范围`,long:`很长的选项`,minutes:`会议纪要`,plan:`策划案`,report:`周报`,longReport:`与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办`,template:`模板`,usual:`默认`,groups:`分组`,zone:`时区`,asia:`亚洲`,europe:`欧洲`,america:`北美洲`,tokyo:`东京、大阪、札幌`,seoul:`首尔`,shanghai:`北京、上海、香港`,singapore:`新加坡、吉隆坡`,london:`伦敦、都柏林`,paris:`巴黎、柏林、马德里`,newyork:`纽约、多伦多`,losangeles:`洛杉矶、温哥华`,many:`很多选项`,startTime:`开始时间`,oclock:` 点`,scene:`按种类筛选`,sceneNote:`可多选时，选完不会关闭。`,filter:`按种类筛选`,all:`所有种类`,comma:`、`,document:`文档`,event:`日程`,note:`笔记`},en:{basic:`Basic`,placeholder:`Nothing chosen yet`,invalid:`Invalid`,disabled:`Disabled`,tag:`With a tag`,sizes:`Sizes`,views:{week:`Weekly`,month:`Monthly`,quarter:`Quarterly`,year:`Yearly`},period:`Period shown`,choosePeriod:`Choose a period`,iconText:`Icon and description`,mine:`Only me`,mineNote:`Nobody else sees it`,team:`Everyone in the team`,teamNote:`Anyone in the team can edit`,link:`Anyone with the link`,linkNote:`Readable without signing in`,scope:`Who can see it`,long:`Long options`,minutes:`Minutes`,plan:`Proposal`,report:`Weekly report`,longReport:`A longer report to share inside the company after a customer meeting, with decisions and follow-ups`,template:`Template`,usual:`Default`,groups:`Groups`,zone:`Time zone`,asia:`Asia`,europe:`Europe`,america:`North America`,tokyo:`Tokyo, Osaka, Sapporo`,seoul:`Seoul`,shanghai:`Beijing, Shanghai, Hong Kong`,singapore:`Singapore, Kuala Lumpur`,london:`London, Dublin`,paris:`Paris, Berlin, Madrid`,newyork:`New York, Toronto`,losangeles:`Los Angeles, Vancouver`,many:`Many options`,startTime:`Start time`,oclock:`:00`,scene:`Filtering by kind`,sceneNote:`When several can be chosen, it stays open.`,filter:`Filter by kind`,all:`Every kind`,comma:`,`,document:`Documents`,event:`Events`,note:`Notes`}});function O(){let e=l(D);return(0,T.jsxs)(n,{items:{week:e.views.week,month:e.views.month},defaultValue:`month`,children:[(0,T.jsx)(s,{"aria-label":e.period,style:{width:180},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`week`,children:e.views.week}),(0,T.jsx)(v,{value:`month`,children:e.views.month})]})]})}function k(){let e=l(D);return(0,T.jsxs)(n,{items:{week:e.views.week,month:e.views.month},children:[(0,T.jsx)(s,{"aria-label":e.period,style:{width:180},children:(0,T.jsx)(_,{placeholder:e.choosePeriod})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`week`,children:e.views.week}),(0,T.jsx)(v,{value:`month`,children:e.views.month})]})]})}function A({size:e}){let t=l(D);return(0,T.jsxs)(n,{items:{week:t.views.week,month:t.views.month},defaultValue:`month`,children:[(0,T.jsx)(s,{size:e,"aria-label":t.period,style:{width:132},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`week`,children:t.views.week}),(0,T.jsx)(v,{value:`month`,children:t.views.month})]})]})}function j(){return(0,T.jsxs)(o,{by:`size`,children:[(0,T.jsx)(A,{size:`large`}),(0,T.jsx)(A,{size:`regular`}),(0,T.jsx)(A,{size:`small`}),(0,T.jsx)(A,{size:`compact`})]})}function M(){let e=l(D);return(0,T.jsxs)(n,{items:{week:e.views.week,month:e.views.month},children:[(0,T.jsx)(s,{"aria-label":e.period,"data-invalid":``,style:{width:180},children:(0,T.jsx)(_,{placeholder:e.choosePeriod})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`week`,children:e.views.week}),(0,T.jsx)(v,{value:`month`,children:e.views.month})]})]})}function N(){let e=l(D);return(0,T.jsxs)(n,{items:{week:e.views.week,month:e.views.month},defaultValue:`week`,disabled:!0,children:[(0,T.jsx)(s,{"aria-label":e.period,style:{width:180},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`week`,children:e.views.week}),(0,T.jsx)(v,{value:`month`,children:e.views.month})]})]})}function P(){let e=l(D);return(0,T.jsxs)(n,{items:{private:e.mine,team:e.team,public:e.link},defaultValue:`team`,children:[(0,T.jsx)(s,{"aria-label":e.scope,style:{width:280},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`private`,icon:w,description:e.mineNote,children:e.mine}),(0,T.jsx)(v,{value:`team`,icon:b,description:e.teamNote,children:e.team}),(0,T.jsx)(v,{value:`public`,icon:S,description:e.linkNote,disabled:!0,children:e.link})]})]})}function F(){let e=l(D);return(0,T.jsxs)(n,{items:{minutes:e.minutes,plan:e.plan,report:e.report},defaultValue:`minutes`,children:[(0,T.jsx)(s,{"aria-label":e.template,style:{width:280},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`minutes`,tag:(0,T.jsx)(i,{children:e.usual}),children:e.minutes}),(0,T.jsx)(v,{value:`plan`,children:e.plan}),(0,T.jsx)(v,{value:`report`,children:e.report})]})]})}function I(){let e=l(D);return(0,T.jsxs)(n,{items:{report:e.report,long:e.longReport},defaultValue:`long`,children:[(0,T.jsx)(s,{"aria-label":e.template,style:{width:280},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`report`,children:e.report}),(0,T.jsx)(v,{value:`long`,children:e.longReport})]})]})}function L(){let e=l(D);return(0,T.jsxs)(n,{items:{tokyo:e.tokyo,seoul:e.seoul,shanghai:e.shanghai,singapore:e.singapore,london:e.london,paris:e.paris,newyork:e.newyork,losangeles:e.losangeles},defaultValue:`tokyo`,children:[(0,T.jsx)(s,{"aria-label":e.zone,style:{width:280},children:(0,T.jsx)(_,{})}),(0,T.jsxs)(u,{children:[(0,T.jsxs)(y,{children:[(0,T.jsx)(h,{children:e.asia}),(0,T.jsx)(v,{value:`tokyo`,children:e.tokyo}),(0,T.jsx)(v,{value:`seoul`,children:e.seoul}),(0,T.jsx)(v,{value:`shanghai`,children:e.shanghai}),(0,T.jsx)(v,{value:`singapore`,children:e.singapore})]}),(0,T.jsx)(p,{}),(0,T.jsxs)(y,{children:[(0,T.jsx)(h,{children:e.europe}),(0,T.jsx)(v,{value:`london`,children:e.london}),(0,T.jsx)(v,{value:`paris`,children:e.paris})]}),(0,T.jsx)(p,{}),(0,T.jsxs)(y,{children:[(0,T.jsx)(h,{children:e.america}),(0,T.jsx)(v,{value:`newyork`,children:e.newyork}),(0,T.jsx)(v,{value:`losangeles`,children:e.losangeles})]})]})]})}function R(){let e=l(D),t=Object.fromEntries(Array.from({length:24},(t,n)=>[`h${n}`,n+e.oclock]));return(0,T.jsxs)(n,{items:t,defaultValue:`h9`,children:[(0,T.jsx)(s,{"aria-label":e.startTime,style:{width:180},children:(0,T.jsx)(_,{})}),(0,T.jsx)(u,{style:{"--option-popup-height":`260px`},children:Object.entries(t).map(([e,t])=>(0,T.jsx)(v,{value:e,children:t},e))})]})}function z(){let i=l(D),a={document:i.document,event:i.event,note:i.note};return(0,T.jsxs)(n,{multiple:!0,defaultValue:[`document`,`event`],items:a,children:[(0,T.jsx)(s,{"aria-label":i.filter,leading:(0,T.jsx)(r,{icon:m}),style:{width:280},children:(0,T.jsx)(_,{children:e=>e.length===0?i.all:e.map(e=>a[e]).join(i.comma)})}),(0,T.jsxs)(u,{children:[(0,T.jsx)(v,{value:`document`,icon:m,children:i.document}),(0,T.jsx)(v,{value:`event`,icon:t,children:i.event}),(0,T.jsx)(v,{value:`note`,icon:e,children:i.note})]})]})}function B(){let e=l(D);return(0,T.jsxs)(d,{children:[(0,T.jsx)(f,{id:`basic`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Basic() {
  return (
    <Select items={{ week: "週ごと", month: "月ごと" }} defaultValue="month">
      <SelectTrigger aria-label="表示する期間" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Basic() {
  return (
    <Select items={{ week: "按周", month: "按月" }} defaultValue="month">
      <SelectTrigger aria-label="显示周期" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Basic() {
  return (
    <Select items={{ week: "Weekly", month: "Monthly" }} defaultValue="month">
      <SelectTrigger aria-label="Period shown" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,of:O}),(0,T.jsx)(f,{id:`placeholder`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Placeholder() {
  return (
    <Select items={{ week: "週ごと", month: "月ごと" }}>
      <SelectTrigger aria-label="表示する期間" style={{ width: 180 }}>
        <SelectValue placeholder="期間を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Placeholder() {
  return (
    <Select items={{ week: "按周", month: "按月" }}>
      <SelectTrigger aria-label="显示周期" style={{ width: 180 }}>
        <SelectValue placeholder="选择周期" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Placeholder() {
  return (
    <Select items={{ week: "Weekly", month: "Monthly" }}>
      <SelectTrigger aria-label="Period shown" style={{ width: 180 }}>
        <SelectValue placeholder="Choose a period" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.placeholder,of:k}),(0,T.jsx)(f,{id:`sizes`,code:{ja:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

function PeriodSelect({ size }: { readonly size: FieldSize }) {
  return (
    <Select items={{ week: "週ごと", month: "月ごと" }} defaultValue="month">
      <SelectTrigger
        size={size}
        aria-label="表示する期間"
        style={{ width: 132 }}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PeriodSelect size="large" />
      <PeriodSelect size="regular" />
      <PeriodSelect size="small" />
      <PeriodSelect size="compact" />
    </div>
  );
}`,zh:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

function PeriodSelect({ size }: { readonly size: FieldSize }) {
  return (
    <Select items={{ week: "按周", month: "按月" }} defaultValue="month">
      <SelectTrigger size={size} aria-label="显示周期" style={{ width: 132 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PeriodSelect size="large" />
      <PeriodSelect size="regular" />
      <PeriodSelect size="small" />
      <PeriodSelect size="compact" />
    </div>
  );
}`,en:`import { type FieldSize } from "./ui/field-box";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

function PeriodSelect({ size }: { readonly size: FieldSize }) {
  return (
    <Select items={{ week: "Weekly", month: "Monthly" }} defaultValue="month">
      <SelectTrigger
        size={size}
        aria-label="Period shown"
        style={{ width: 132 }}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PeriodSelect size="large" />
      <PeriodSelect size="regular" />
      <PeriodSelect size="small" />
      <PeriodSelect size="compact" />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.sizes,of:j}),(0,T.jsx)(f,{id:`invalid`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "週ごと", month: "月ごと" }}>
      <SelectTrigger
        aria-label="表示する期間"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="期間を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "按周", month: "按月" }}>
      <SelectTrigger
        aria-label="显示周期"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="选择周期" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "Weekly", month: "Monthly" }}>
      <SelectTrigger
        aria-label="Period shown"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="Choose a period" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.invalid,of:M}),(0,T.jsx)(f,{id:`disabled`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Disabled() {
  return (
    <Select
      items={{ week: "週ごと", month: "月ごと" }}
      defaultValue="week"
      disabled
    >
      <SelectTrigger aria-label="表示する期間" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">週ごと</SelectItem>
        <SelectItem value="month">月ごと</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Disabled() {
  return (
    <Select
      items={{ week: "按周", month: "按月" }}
      defaultValue="week"
      disabled
    >
      <SelectTrigger aria-label="显示周期" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">按周</SelectItem>
        <SelectItem value="month">按月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Disabled() {
  return (
    <Select
      items={{ week: "Weekly", month: "Monthly" }}
      defaultValue="week"
      disabled
    >
      <SelectTrigger aria-label="Period shown" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">Weekly</SelectItem>
        <SelectItem value="month">Monthly</SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.disabled,of:N}),(0,T.jsx)(f,{id:`descriptions`,code:{ja:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "自分だけ",
        team: "チームの全員",
        public: "リンクを知っている人",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="公開範囲" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="ほかの人には表示されません"
        >
          自分だけ
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="チームに参加した人が編集できます"
        >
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
  );
}`,zh:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{ private: "仅自己", team: "团队所有人", public: "知道链接的人" }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="公开范围" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="private" icon={Lock} description="其他人看不到">
          仅自己
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="加入团队的人可以编辑"
        >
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
  );
}`,en:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "Only me",
        team: "Everyone in the team",
        public: "Anyone with the link",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="Who can see it" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem
          value="private"
          icon={Lock}
          description="Nobody else sees it"
        >
          Only me
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="Anyone in the team can edit"
        >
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
  );
}`},needs:{parts:[],packages:[]},title:e.iconText,of:P}),(0,T.jsx)(f,{id:`with-tag`,code:{ja:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "議事録", plan: "企画書", report: "週次の報告" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="ひな形" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>既定</Badge>}>
          議事録
        </SelectItem>
        <SelectItem value="plan">企画書</SelectItem>
        <SelectItem value="report">週次の報告</SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "会议纪要", plan: "策划案", report: "周报" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="模板" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>默认</Badge>}>
          会议纪要
        </SelectItem>
        <SelectItem value="plan">策划案</SelectItem>
        <SelectItem value="report">周报</SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "Minutes", plan: "Proposal", report: "Weekly report" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="Template" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>Default</Badge>}>
          Minutes
        </SelectItem>
        <SelectItem value="plan">Proposal</SelectItem>
        <SelectItem value="report">Weekly report</SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[`badge`],packages:[]},title:e.tag,of:F}),(0,T.jsx)(f,{id:`long-option`,code:{ja:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "週次の報告",
        long: "お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="ひな形" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">週次の報告</SelectItem>
        <SelectItem value="long">
          お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "周报",
        long: "与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="模板" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">周报</SelectItem>
        <SelectItem value="long">
          与客户开会后在公司内部分享的长篇报告，汇总决定事项与待办
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "Weekly report",
        long: "A longer report to share inside the company after a customer meeting, with decisions and follow-ups",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="Template" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">Weekly report</SelectItem>
        <SelectItem value="long">
          A longer report to share inside the company after a customer meeting,
          with decisions and follow-ups
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.long,of:I}),(0,T.jsx)(f,{id:`groups`,code:{ja:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "東京、大阪、札幌",
        seoul: "ソウル",
        shanghai: "北京、上海、香港",
        singapore: "シンガポール、クアラルンプール",
        london: "ロンドン、ダブリン",
        paris: "パリ、ベルリン、マドリード",
        newyork: "ニューヨーク、トロント",
        losangeles: "ロサンゼルス、バンクーバー",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="タイムゾーン" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>アジア</SelectGroupLabel>
          <SelectItem value="tokyo">東京、大阪、札幌</SelectItem>
          <SelectItem value="seoul">ソウル</SelectItem>
          <SelectItem value="shanghai">北京、上海、香港</SelectItem>
          <SelectItem value="singapore">
            シンガポール、クアラルンプール
          </SelectItem>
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
  );
}`,zh:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "东京、大阪、札幌",
        seoul: "首尔",
        shanghai: "北京、上海、香港",
        singapore: "新加坡、吉隆坡",
        london: "伦敦、都柏林",
        paris: "巴黎、柏林、马德里",
        newyork: "纽约、多伦多",
        losangeles: "洛杉矶、温哥华",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="时区" style={{ width: 280 }}>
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
  );
}`,en:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "Tokyo, Osaka, Sapporo",
        seoul: "Seoul",
        shanghai: "Beijing, Shanghai, Hong Kong",
        singapore: "Singapore, Kuala Lumpur",
        london: "London, Dublin",
        paris: "Paris, Berlin, Madrid",
        newyork: "New York, Toronto",
        losangeles: "Los Angeles, Vancouver",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="Time zone" style={{ width: 280 }}>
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
  );
}`},needs:{parts:[],packages:[]},title:e.groups,of:L}),(0,T.jsx)(f,{id:`many-options`,code:{ja:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + "時"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="開始時刻" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,zh:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + " 点"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="开始时间" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,en:`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="Start time" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.many,of:R}),(0,T.jsx)(f,{id:`multiple`,code:{ja:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "文書", event: "予定", note: "ノート" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="種類で絞り込む"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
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
    </Select>
  );
}`,zh:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "文档", event: "日程", note: "笔记" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="按种类筛选"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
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
    </Select>
  );
}`,en:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "Documents", event: "Events", note: "Notes" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="Filter by kind"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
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
    </Select>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,note:e.sceneNote,of:z})]})}export{B as default,E as meta};