import{$c as e,Fs as t,Ln as n,Qc as r,ci as i,dr as a,fr as o,pc as s,ui as c}from"./index-DdVsLJx9.js";import{n as l,t as u}from"./chat-thread-DLSP80-n.js";import{t as d}from"./questionnaire-C54NTW9z.js";var f=e(r(),1),p=s(),m={title:{ja:`確認の質問`,zh:`提问确认`,en:`Questionnaire`},group:`agents`,order:14},h=i({ja:{basic:`基本`,basicNote:`質問が1つだけなら、見直しを挟まずそのまま送ります。`,multiple:`いくつでも選ぶ`,text:`自由に書く`,several:`続けて質問する`,severalNote:`1問ずつ答え、最後に全部を見直してから送ります。`,filled:`答えを先に入れる`,filledNote:`分かっている答えを入れておけば、確かめるだけで済みます。`,only:`選択肢だけで答える`,onlyNote:`決まった答えが必要な質問では、自由に書く行を外します。`,closed:`質問の外の返事`,closedNote:`下の入力欄から送った内容を答えとして受け取り、質問を閉じます。`,again:`もう一度見る`,format:`報告書はどの形で作りますか？`,page:`1ページの要約`,slides:`会議で映すスライド`,full:`根拠まで載せた詳しい報告書`,transport:`大阪までの移動はどうしますか？`,transportNote:`会議は木曜の13時に始まります。`,morning:`当日の朝の新幹線`,morningNote:`8時30分発、11時には大阪に着きます。`,evening:`前日の夜の新幹線`,eveningNote:`ホテルにもう1泊します。`,plane:`当日の朝の飛行機`,hotel:`ホテルに求めることを教えてください`,hotelMore:`ほかの希望（例：大浴場がある）`,near:`会議の場所から歩いて行ける`,breakfast:`朝食が付いている`,quiet:`部屋で落ち着いて仕事ができる`,wishes:`ほかに伝えておきたいことはありますか？`,wishesExample:`例：金曜の15時までに東京へ戻りたい`,terms:`このホテルを予約してもよろしいですか？`,termsNote:`予約したあとに取り消すと、宿泊費の全額がかかります。`,yes:`条件に同意して予約する`,no:`予約しない`,gym:`大浴場がある`,message:`オンラインで参加するので、出張の手配は取りやめてください`},zh:{basic:`基本用法`,basicNote:`只有一个问题时不用再核对，直接提交。`,multiple:`可以多选`,text:`自由填写`,several:`接连提问`,severalNote:`一次回答一个问题，最后全部看一遍再提交。`,filled:`预先填好答案`,filledNote:`已经知道的答案先填好，只要确认就行。`,only:`只能选选项`,onlyNote:`必须给出明确答复的问题，可以去掉自己填写的那一行。`,closed:`问题之外的回复`,closedNote:`从下面输入框发出的内容就是回答，问题随之关闭。`,again:`再看一遍`,format:`报告做成哪种形式？`,page:`一页纸的摘要`,slides:`开会时投影用的幻灯片`,full:`附上依据的详细报告`,transport:`去上海打算怎么走？`,transportNote:`会议周四 13 点开始。`,morning:`当天早上坐高铁`,morningNote:`7 点发车，11 点半到上海。`,evening:`前一天晚上坐高铁`,eveningNote:`需要多住一晚酒店。`,plane:`当天早上坐飞机`,hotel:`对酒店有什么要求？`,hotelMore:`其他要求，例如有健身房`,near:`走路就能到开会的地方`,breakfast:`含早餐`,quiet:`房间安静，方便办公`,wishes:`还有什么需要提前说明的吗？`,wishesExample:`例如：周五 15 点前要回到北京`,terms:`要预订这家酒店吗？`,termsNote:`预订后取消，将收取全部房费。`,yes:`同意条款并预订`,no:`不预订`,gym:`有健身房`,message:`我改为线上参会，出差不用安排了`},en:{basic:`Basic`,basicNote:`With only one question there is nothing to look over, so the answer is sent straight away.`,multiple:`Several choices`,text:`In your own words`,several:`One after another`,severalNote:`One question at a time, and everything once more before it is sent.`,filled:`Filled in already`,filledNote:`The agent can fill in what it knows, so there is nothing left to do but check.`,only:`Only the options`,onlyNote:`Where a definite answer is needed, leave out the row for your own words.`,closed:`A reply beside the questions`,closedNote:`What you send in the box below is taken as the answer, and the questions close.`,again:`Play again`,format:`What kind of report do you need?`,page:`A summary on one page`,slides:`Slides for the meeting`,full:`A full report with the evidence`,transport:`How would you like to get to Edinburgh?`,transportNote:`The meeting starts at one on Thursday.`,morning:`By train that morning`,morningNote:`Leaves at 7:00 and arrives at 11:20.`,evening:`By train the evening before`,eveningNote:`You would need the hotel for one more night.`,plane:`By plane that morning`,hotel:`What should the hotel have?`,hotelMore:`Something else, such as a gym`,near:`Close enough to walk to the meeting`,breakfast:`Breakfast included`,quiet:`A quiet room to work in`,wishes:`Is there anything else I should know?`,wishesExample:`For example, back in London by three on Friday`,terms:`Shall I book this hotel?`,termsNote:`If you cancel after booking, you pay the full price.`,yes:`Agree to the conditions and book`,no:`Don’t book`,gym:`A gym that opens early`,message:`I’ll join the meeting online, so there’s no trip to book`}});function g(){let e=c(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`format`,question:e.format,kind:`single`,options:[{value:`page`,label:e.page},{value:`slides`,label:e.slides},{value:`full`,label:e.full}]}],onSubmit:e=>console.log(e)})}function _(){let e=c(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]}],onSubmit:e=>console.log(e)})}function v(){let e=c(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`wishes`,question:e.wishes,kind:`text`,optional:!0,placeholder:e.wishesExample}],onSubmit:e=>console.log(e)})}function y(){let e=c(h),[n,r]=(0,f.useState)(0);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-5)`,justifyItems:`start`,width:560},children:[(0,p.jsx)(d,{style:{justifySelf:`stretch`},questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]},{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]},{id:`wishes`,question:e.wishes,kind:`text`,optional:!0,placeholder:e.wishesExample}],onSubmit:e=>console.log(e)},n),(0,p.jsx)(t,{tone:`quiet`,size:`compact`,onClick:()=>r(n+1),children:e.again})]})}function b(){let e=c(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]},{id:`hotel`,question:e.hotel,kind:`multiple`,placeholder:e.hotelMore,options:[{value:`near`,label:e.near},{value:`breakfast`,label:e.breakfast},{value:`quiet`,label:e.quiet}]}],defaultAnswers:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:e.gym}},onSubmit:e=>console.log(e)})}function x(){let e=c(h);return(0,p.jsx)(d,{style:{width:560},questions:[{id:`terms`,question:e.terms,note:e.termsNote,kind:`single`,onlyOptions:!0,options:[{value:`yes`,label:e.yes},{value:`no`,label:e.no}]}],onSubmit:e=>console.log(e)})}function S(){let e=c(h),[r,i]=(0,f.useState)(0),[a,o]=(0,f.useState)(!1),[s,m]=(0,f.useState)(e.message);return(0,p.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,width:592,height:560},children:[(0,p.jsx)(t,{tone:`quiet`,size:`compact`,onClick:()=>{i(r+1),o(!1),m(e.message)},children:e.again}),(0,p.jsx)(u,{style:{alignSelf:`stretch`},foot:(0,p.jsx)(n,{value:s,onValueChange:m,onSend:()=>{o(!0),m(``)}}),children:(0,p.jsx)(l,{message:`questions`,children:(0,p.jsx)(d,{closed:a,questions:[{id:`transport`,question:e.transport,note:e.transportNote,kind:`single`,options:[{value:`morning`,label:e.morning,note:e.morningNote},{value:`evening`,label:e.evening,note:e.eveningNote},{value:`plane`,label:e.plane}]}],onSubmit:e=>console.log(e)},r)})})]})}function C(){let e=c(h);return(0,p.jsxs)(o,{children:[(0,p.jsx)(a,{id:`basic`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "報告書はどの形で作りますか？",
          kind: "single",
          options: [
            { value: "page", label: "1ページの要約" },
            { value: "slides", label: "会議で映すスライド" },
            { value: "full", label: "根拠まで載せた詳しい報告書" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "报告做成哪种形式？",
          kind: "single",
          options: [
            { value: "page", label: "一页纸的摘要" },
            { value: "slides", label: "开会时投影用的幻灯片" },
            { value: "full", label: "附上依据的详细报告" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "What kind of report do you need?",
          kind: "single",
          options: [
            { value: "page", label: "A summary on one page" },
            { value: "slides", label: "Slides for the meeting" },
            { value: "full", label: "A full report with the evidence" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.basic,note:e.basicNote,of:g}),(0,p.jsx)(a,{id:`multiple`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "ホテルに求めることを教えてください",
          kind: "multiple",
          placeholder: "ほかの希望（例：大浴場がある）",
          options: [
            { value: "near", label: "会議の場所から歩いて行ける" },
            { value: "breakfast", label: "朝食が付いている" },
            { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "对酒店有什么要求？",
          kind: "multiple",
          placeholder: "其他要求，例如有健身房",
          options: [
            { value: "near", label: "走路就能到开会的地方" },
            { value: "breakfast", label: "含早餐" },
            { value: "quiet", label: "房间安静，方便办公" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "What should the hotel have?",
          kind: "multiple",
          placeholder: "Something else, such as a gym",
          options: [
            { value: "near", label: "Close enough to walk to the meeting" },
            { value: "breakfast", label: "Breakfast included" },
            { value: "quiet", label: "A quiet room to work in" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.multiple,of:_}),(0,p.jsx)(a,{id:`own-words`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "ほかに伝えておきたいことはありますか？",
          kind: "text",
          optional: true,
          placeholder: "例：金曜の15時までに東京へ戻りたい",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "还有什么需要提前说明的吗？",
          kind: "text",
          optional: true,
          placeholder: "例如：周五 15 点前要回到北京",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "Is there anything else I should know?",
          kind: "text",
          optional: true,
          placeholder: "For example, back in London by three on Friday",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.text,of:v}),(0,p.jsx)(a,{id:`several`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { Questionnaire } from "./ui/questionnaire";

export function Several() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: "大阪までの移動はどうしますか？",
            note: "会議は木曜の13時に始まります。",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "当日の朝の新幹線",
                note: "8時30分発、11時には大阪に着きます。",
              },
              {
                value: "evening",
                label: "前日の夜の新幹線",
                note: "ホテルにもう1泊します。",
              },
              { value: "plane", label: "当日の朝の飛行機" },
            ],
          },
          {
            id: "hotel",
            question: "ホテルに求めることを教えてください",
            kind: "multiple",
            placeholder: "ほかの希望（例：大浴場がある）",
            options: [
              { value: "near", label: "会議の場所から歩いて行ける" },
              { value: "breakfast", label: "朝食が付いている" },
              { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
            ],
          },
          {
            id: "wishes",
            question: "ほかに伝えておきたいことはありますか？",
            kind: "text",
            optional: true,
            placeholder: "例：金曜の15時までに東京へ戻りたい",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        もう一度見る
      </Button>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { Questionnaire } from "./ui/questionnaire";

export function Several() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: "去上海打算怎么走？",
            note: "会议周四 13 点开始。",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "当天早上坐高铁",
                note: "7 点发车，11 点半到上海。",
              },
              {
                value: "evening",
                label: "前一天晚上坐高铁",
                note: "需要多住一晚酒店。",
              },
              { value: "plane", label: "当天早上坐飞机" },
            ],
          },
          {
            id: "hotel",
            question: "对酒店有什么要求？",
            kind: "multiple",
            placeholder: "其他要求，例如有健身房",
            options: [
              { value: "near", label: "走路就能到开会的地方" },
              { value: "breakfast", label: "含早餐" },
              { value: "quiet", label: "房间安静，方便办公" },
            ],
          },
          {
            id: "wishes",
            question: "还有什么需要提前说明的吗？",
            kind: "text",
            optional: true,
            placeholder: "例如：周五 15 点前要回到北京",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        再看一遍
      </Button>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { Questionnaire } from "./ui/questionnaire";

export function Several() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: "How would you like to get to Edinburgh?",
            note: "The meeting starts at one on Thursday.",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "By train that morning",
                note: "Leaves at 7:00 and arrives at 11:20.",
              },
              {
                value: "evening",
                label: "By train the evening before",
                note: "You would need the hotel for one more night.",
              },
              { value: "plane", label: "By plane that morning" },
            ],
          },
          {
            id: "hotel",
            question: "What should the hotel have?",
            kind: "multiple",
            placeholder: "Something else, such as a gym",
            options: [
              { value: "near", label: "Close enough to walk to the meeting" },
              { value: "breakfast", label: "Breakfast included" },
              { value: "quiet", label: "A quiet room to work in" },
            ],
          },
          {
            id: "wishes",
            question: "Is there anything else I should know?",
            kind: "text",
            optional: true,
            placeholder: "For example, back in London by three on Friday",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        Play again
      </Button>
    </div>
  );
}`},needs:{parts:[],packages:[]},title:e.several,note:e.severalNote,of:y}),(0,p.jsx)(a,{id:`filled`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "大阪までの移動はどうしますか？",
          note: "会議は木曜の13時に始まります。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当日の朝の新幹線",
              note: "8時30分発、11時には大阪に着きます。",
            },
            {
              value: "evening",
              label: "前日の夜の新幹線",
              note: "ホテルにもう1泊します。",
            },
            { value: "plane", label: "当日の朝の飛行機" },
          ],
        },
        {
          id: "hotel",
          question: "ホテルに求めることを教えてください",
          kind: "multiple",
          placeholder: "ほかの希望（例：大浴場がある）",
          options: [
            { value: "near", label: "会議の場所から歩いて行ける" },
            { value: "breakfast", label: "朝食が付いている" },
            { value: "quiet", label: "部屋で落ち着いて仕事ができる" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "大浴場がある" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "去上海打算怎么走？",
          note: "会议周四 13 点开始。",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "当天早上坐高铁",
              note: "7 点发车，11 点半到上海。",
            },
            {
              value: "evening",
              label: "前一天晚上坐高铁",
              note: "需要多住一晚酒店。",
            },
            { value: "plane", label: "当天早上坐飞机" },
          ],
        },
        {
          id: "hotel",
          question: "对酒店有什么要求？",
          kind: "multiple",
          placeholder: "其他要求，例如有健身房",
          options: [
            { value: "near", label: "走路就能到开会的地方" },
            { value: "breakfast", label: "含早餐" },
            { value: "quiet", label: "房间安静，方便办公" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "有健身房" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "How would you like to get to Edinburgh?",
          note: "The meeting starts at one on Thursday.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "By train that morning",
              note: "Leaves at 7:00 and arrives at 11:20.",
            },
            {
              value: "evening",
              label: "By train the evening before",
              note: "You would need the hotel for one more night.",
            },
            { value: "plane", label: "By plane that morning" },
          ],
        },
        {
          id: "hotel",
          question: "What should the hotel have?",
          kind: "multiple",
          placeholder: "Something else, such as a gym",
          options: [
            { value: "near", label: "Close enough to walk to the meeting" },
            { value: "breakfast", label: "Breakfast included" },
            { value: "quiet", label: "A quiet room to work in" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: { chosen: ["near", "quiet"], text: "A gym that opens early" },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.filled,note:e.filledNote,of:b}),(0,p.jsx)(a,{id:`only-options`,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "このホテルを予約してもよろしいですか？",
          note: "予約したあとに取り消すと、宿泊費の全額がかかります。",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "条件に同意して予約する" },
            { value: "no", label: "予約しない" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,zh:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "要预订这家酒店吗？",
          note: "预订后取消，将收取全部房费。",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "同意条款并预订" },
            { value: "no", label: "不预订" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,en:`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "Shall I book this hotel?",
          note: "If you cancel after booking, you pay the full price.",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "Agree to the conditions and book" },
            { value: "no", label: "Don’t book" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`},needs:{parts:[],packages:[]},title:e.only,note:e.onlyNote,of:x}),(0,p.jsx)(a,{id:`answered-below`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "オンラインで参加するので、出張の手配は取りやめてください",
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage(
            "オンラインで参加するので、出張の手配は取りやめてください",
          );
        }}
      >
        もう一度見る
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        foot={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: "大阪までの移動はどうしますか？",
                note: "会議は木曜の13時に始まります。",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "当日の朝の新幹線",
                    note: "8時30分発、11時には大阪に着きます。",
                  },
                  {
                    value: "evening",
                    label: "前日の夜の新幹線",
                    note: "ホテルにもう1泊します。",
                  },
                  { value: "plane", label: "当日の朝の飛行機" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState("我改为线上参会，出差不用安排了");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage("我改为线上参会，出差不用安排了");
        }}
      >
        再看一遍
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        foot={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: "去上海打算怎么走？",
                note: "会议周四 13 点开始。",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "当天早上坐高铁",
                    note: "7 点发车，11 点半到上海。",
                  },
                  {
                    value: "evening",
                    label: "前一天晚上坐高铁",
                    note: "需要多住一晚酒店。",
                  },
                  { value: "plane", label: "当天早上坐飞机" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "I’ll join the meeting online, so there’s no trip to book",
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage(
            "I’ll join the meeting online, so there’s no trip to book",
          );
        }}
      >
        Play again
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        foot={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: "How would you like to get to Edinburgh?",
                note: "The meeting starts at one on Thursday.",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "By train that morning",
                    note: "Leaves at 7:00 and arrives at 11:20.",
                  },
                  {
                    value: "evening",
                    label: "By train the evening before",
                    note: "You would need the hotel for one more night.",
                  },
                  { value: "plane", label: "By plane that morning" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`},needs:{parts:[`chat-thread`,`composer`],packages:[]},title:e.closed,note:e.closedNote,of:S})]})}export{C as default,m as meta};