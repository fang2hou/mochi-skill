import{_t as e,ci as t,dr as n,fr as r,gt as i,pc as a,ui as o}from"./index-BarDOCiV.js";var s=a(),c={title:{ja:`出典`,zh:`引用来源`,en:`Source`},group:`agents`,order:6},l=t({ja:{basic:`文中の番号`,list:`一覧だけ`,scene:`根拠を示した回答`,sceneNote:`番号にポインターを重ねるかフォーカスすると、根拠になった箇所が現れます。`,first:`育児休業は、子が1歳になる前日まで取得できます`,second:`。保育所に入れないなどの事情があれば、2歳まで延長できます`,third:`。申請は休業を始める1か月前までに、人事システムの「休暇・休業」から行ってください`,end:`。`,sources:[{title:`育児・介護休業規程 第4条`,place:`社内規程集`,excerpt:`従業員は、子が1歳に達する日の前日まで、育児休業を取得することができる。`,href:`#source`},{title:`育児休業の延長について`,place:`人事部のよくある質問`,excerpt:`保育所の入所を希望しているのに入れない場合は、最長で2歳になるまで延長できます。`,href:`#source`},{title:`休業を申請するときの流れ`,place:`人事システムの使い方`,excerpt:`開始予定日の1か月前までに申請してください。`}]},zh:{basic:`句中的编号`,list:`只有列表`,scene:`标明依据的回答`,sceneNote:`悬停或用键盘聚焦编号，就能看到依据的原文。`,first:`入职满一年的员工，每年有 5 天年假`,second:`；累计工作满十年的，有 10 天`,third:`。当年没有休完的，可以顺延到次年 3 月底，需要在 12 月 25 日前提交申请`,end:`。`,sources:[{title:`员工休假管理办法 第六条`,place:`公司制度库`,excerpt:`员工累计工作已满 1 年不满 10 年的，年休假 5 天。`,href:`#source`},{title:`年假天数怎么算`,place:`人力资源部常见问题`,excerpt:`工龄按累计工作年限计算，换过单位的，之前的年限也算在内。`,href:`#source`},{title:`关于 2026 年年假顺延的通知`,place:`内部公告`,excerpt:`未休完的年假可顺延至次年 3 月 31 日，逾期作废。`}]},en:{basic:`A number in the text`,list:`The list alone`,scene:`An answer with its sources`,sceneNote:`Hover over a number, or move the focus to it, to see the words the statement rests on.`,first:`You can carry up to five days of leave over into next year`,second:`. They have to be taken by the end of March`,third:`. Ask your manager before 19 December, so that the days show up in your January balance`,end:`.`,sources:[{title:`Leave policy, section 4`,place:`Staff handbook`,excerpt:`Employees may carry over a maximum of five days of unused annual leave.`,href:`#source`},{title:`When does carried-over leave expire?`,place:`HR questions and answers`,excerpt:`Days carried over lapse if they are not taken by 31 March.`,href:`#source`},{title:`Closing the leave year 2026`,place:`Company news`,excerpt:`Requests approved by 19 December appear in January.`}]}});function u(){let t=o(l),n=t.sources[0];return(0,s.jsxs)(`p`,{style:{margin:0},children:[t.first,(0,s.jsx)(e,{number:1,source:n}),t.end]})}function d(){let e=o(l);return(0,s.jsx)(i,{sources:e.sources})}function f(){let t=o(l),n=t.sources,[r,a,c]=n;return(0,s.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-8)`,width:640,lineHeight:`24px`},children:[(0,s.jsxs)(`p`,{style:{margin:0},children:[t.first,(0,s.jsx)(e,{number:1,source:r}),t.second,(0,s.jsx)(e,{number:2,source:a}),t.third,(0,s.jsx)(e,{number:3,source:c}),t.end]}),(0,s.jsx)(i,{sources:n})]})}function p(){let e=o(l);return(0,s.jsxs)(r,{children:[(0,s.jsx)(n,{id:`basic`,code:{ja:`import { type Source, SourceMark } from "./ui/source";

export function Basic() {
  const policy: Source = {
    title: "育児・介護休業規程 第4条",
    place: "社内規程集",
    excerpt:
      "従業員は、子が1歳に達する日の前日まで、育児休業を取得することができる。",
    href: "#source",
  }!;
  return (
    <p style={{ margin: 0 }}>
      育児休業は、子が1歳になる前日まで取得できます
      <SourceMark number={1} source={policy} />。
    </p>
  );
}`,zh:`import { type Source, SourceMark } from "./ui/source";

export function Basic() {
  const policy: Source = {
    title: "员工休假管理办法 第六条",
    place: "公司制度库",
    excerpt: "员工累计工作已满 1 年不满 10 年的，年休假 5 天。",
    href: "#source",
  }!;
  return (
    <p style={{ margin: 0 }}>
      入职满一年的员工，每年有 5 天年假
      <SourceMark number={1} source={policy} />。
    </p>
  );
}`,en:`import { type Source, SourceMark } from "./ui/source";

export function Basic() {
  const policy: Source = {
    title: "Leave policy, section 4",
    place: "Staff handbook",
    excerpt:
      "Employees may carry over a maximum of five days of unused annual leave.",
    href: "#source",
  }!;
  return (
    <p style={{ margin: 0 }}>
      You can carry up to five days of leave over into next year
      <SourceMark number={1} source={policy} />.
    </p>
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.sceneNote,of:u}),(0,s.jsx)(n,{id:`list-only`,code:{ja:`import { SourceList } from "./ui/source";

export function ListOnly() {
  return (
    <SourceList
      sources={[
        {
          title: "育児・介護休業規程 第4条",
          place: "社内規程集",
          excerpt:
            "従業員は、子が1歳に達する日の前日まで、育児休業を取得することができる。",
          href: "#source",
        },
        {
          title: "育児休業の延長について",
          place: "人事部のよくある質問",
          excerpt:
            "保育所の入所を希望しているのに入れない場合は、最長で2歳になるまで延長できます。",
          href: "#source",
        },
        {
          title: "休業を申請するときの流れ",
          place: "人事システムの使い方",
          excerpt: "開始予定日の1か月前までに申請してください。",
        },
      ]}
    />
  );
}`,zh:`import { SourceList } from "./ui/source";

export function ListOnly() {
  return (
    <SourceList
      sources={[
        {
          title: "员工休假管理办法 第六条",
          place: "公司制度库",
          excerpt: "员工累计工作已满 1 年不满 10 年的，年休假 5 天。",
          href: "#source",
        },
        {
          title: "年假天数怎么算",
          place: "人力资源部常见问题",
          excerpt: "工龄按累计工作年限计算，换过单位的，之前的年限也算在内。",
          href: "#source",
        },
        {
          title: "关于 2026 年年假顺延的通知",
          place: "内部公告",
          excerpt: "未休完的年假可顺延至次年 3 月 31 日，逾期作废。",
        },
      ]}
    />
  );
}`,en:`import { SourceList } from "./ui/source";

export function ListOnly() {
  return (
    <SourceList
      sources={[
        {
          title: "Leave policy, section 4",
          place: "Staff handbook",
          excerpt:
            "Employees may carry over a maximum of five days of unused annual leave.",
          href: "#source",
        },
        {
          title: "When does carried-over leave expire?",
          place: "HR questions and answers",
          excerpt: "Days carried over lapse if they are not taken by 31 March.",
          href: "#source",
        },
        {
          title: "Closing the leave year 2026",
          place: "Company news",
          excerpt: "Requests approved by 19 December appear in January.",
        },
      ]}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.list,of:d}),(0,s.jsx)(n,{id:`answer`,code:{ja:`import { type Source, SourceList, SourceMark } from "./ui/source";

export function Answer() {
  const sources: readonly Source[] = [
    {
      title: "育児・介護休業規程 第4条",
      place: "社内規程集",
      excerpt:
        "従業員は、子が1歳に達する日の前日まで、育児休業を取得することができる。",
      href: "#source",
    },
    {
      title: "育児休業の延長について",
      place: "人事部のよくある質問",
      excerpt:
        "保育所の入所を希望しているのに入れない場合は、最長で2歳になるまで延長できます。",
      href: "#source",
    },
    {
      title: "休業を申請するときの流れ",
      place: "人事システムの使い方",
      excerpt: "開始予定日の1か月前までに申請してください。",
    },
  ];
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "24px",
      }}
    >
      <p style={{ margin: 0 }}>
        育児休業は、子が1歳になる前日まで取得できます
        <SourceMark number={1} source={policy} />
        。保育所に入れないなどの事情があれば、2歳まで延長できます
        <SourceMark number={2} source={answers} />
        。申請は休業を始める1か月前までに、人事システムの「休暇・休業」から行ってください
        <SourceMark number={3} source={notice} />。
      </p>
      <SourceList sources={sources} />
    </div>
  );
}`,zh:`import { type Source, SourceList, SourceMark } from "./ui/source";

export function Answer() {
  const sources: readonly Source[] = [
    {
      title: "员工休假管理办法 第六条",
      place: "公司制度库",
      excerpt: "员工累计工作已满 1 年不满 10 年的，年休假 5 天。",
      href: "#source",
    },
    {
      title: "年假天数怎么算",
      place: "人力资源部常见问题",
      excerpt: "工龄按累计工作年限计算，换过单位的，之前的年限也算在内。",
      href: "#source",
    },
    {
      title: "关于 2026 年年假顺延的通知",
      place: "内部公告",
      excerpt: "未休完的年假可顺延至次年 3 月 31 日，逾期作废。",
    },
  ];
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "24px",
      }}
    >
      <p style={{ margin: 0 }}>
        入职满一年的员工，每年有 5 天年假
        <SourceMark number={1} source={policy} />
        ；累计工作满十年的，有 10 天
        <SourceMark number={2} source={answers} />
        。当年没有休完的，可以顺延到次年 3 月底，需要在 12 月 25 日前提交申请
        <SourceMark number={3} source={notice} />。
      </p>
      <SourceList sources={sources} />
    </div>
  );
}`,en:`import { type Source, SourceList, SourceMark } from "./ui/source";

export function Answer() {
  const sources: readonly Source[] = [
    {
      title: "Leave policy, section 4",
      place: "Staff handbook",
      excerpt:
        "Employees may carry over a maximum of five days of unused annual leave.",
      href: "#source",
    },
    {
      title: "When does carried-over leave expire?",
      place: "HR questions and answers",
      excerpt: "Days carried over lapse if they are not taken by 31 March.",
      href: "#source",
    },
    {
      title: "Closing the leave year 2026",
      place: "Company news",
      excerpt: "Requests approved by 19 December appear in January.",
    },
  ];
  const [policy, answers, notice] = sources as [Source, Source, Source];
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: 640,
        lineHeight: "24px",
      }}
    >
      <p style={{ margin: 0 }}>
        You can carry up to five days of leave over into next year
        <SourceMark number={1} source={policy} />
        . They have to be taken by the end of March
        <SourceMark number={2} source={answers} />
        . Ask your manager before 19 December, so that the days show up in your
        January balance
        <SourceMark number={3} source={notice} />.
      </p>
      <SourceList sources={sources} />
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.scene,of:f})]})}export{p as default,c as meta};