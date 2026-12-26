import{Fn as e,Gc as t,Kc as n,ci as r,mr as i,oi as a,uc as o}from"./index-DxttYhgb.js";import{t as s}from"./questionnaire-BmnF5rBc.js";import{t as c}from"./replay-DVH1x9tt.js";var l=n(t(),1),u=o(),d={title:{ja:`確認の質問`,zh:`提问确认`,en:`Questionnaire`},group:`agents`,order:14},f=a({ja:{scene:`出張を手配する前に`,sceneNote:`1問ずつ答え、最後に全部を見直してから送ります。当てはまる選択肢がなければ、最後の行に自分の言葉で書けます。`,single:`質問が1つだけのとき`,singleNote:`見直しの画面を挟まず、そのまま送ります。`,filled:`答えが分かっているとき`,filledNote:`エージェントが分かっている答えを先に入れておけば、確かめるだけで済みます。`,conditions:`選択肢だけで答えるとき`,conditionsNote:`条件への同意のように、決まった答えでなければ先へ進めない質問では、自由に書く行を外します。`,closed:`質問に当てはまらない希望があるとき`,closedNote:`質問が開いている間も、下の入力欄は使えます。そこから送った内容を答えとして受け取り、質問を閉じます。`,message:`オンラインで参加するので、出張の手配は取りやめてください`,trip:[{id:`transport`,question:`大阪までの移動はどうしますか？`,note:`会議は木曜の13時に始まります。`,kind:`single`,options:[{value:`morning`,label:`当日の朝の新幹線`,note:`8時30分発、11時には大阪に着きます。`},{value:`evening`,label:`前日の夜の新幹線`,note:`ホテルにもう1泊します。`},{value:`plane`,label:`当日の朝の飛行機`}]},{id:`hotel`,question:`ホテルに求めることを教えてください`,kind:`multiple`,placeholder:`ほかの希望（例：大浴場がある）`,options:[{value:`near`,label:`会議の場所から歩いて行ける`},{value:`breakfast`,label:`朝食が付いている`},{value:`quiet`,label:`部屋で落ち着いて仕事ができる`}]},{id:`wishes`,question:`ほかに伝えておきたいことはありますか？`,kind:`text`,optional:!0,placeholder:`例：金曜の15時までに東京へ戻りたい`}],format:[{id:`format`,question:`報告書はどの形で作りますか？`,kind:`single`,options:[{value:`page`,label:`1ページの要約`},{value:`slides`,label:`会議で映すスライド`},{value:`full`,label:`根拠まで載せた詳しい報告書`}]}],terms:[{id:`terms`,question:`このホテルを予約してもよろしいですか？`,note:`予約したあとに取り消すと、宿泊費の全額がかかります。`,kind:`single`,onlyOptions:!0,options:[{value:`yes`,label:`条件に同意して予約する`},{value:`no`,label:`予約しない`}]}],given:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:`大浴場がある`}}},zh:{scene:`安排出差之前`,sceneNote:`一次回答一个问题，最后全部看一遍再提交。没有合适的选项时，可以在最后一行自己填写。`,single:`只有一个问题时`,singleNote:`不用再核对一遍，直接提交。`,filled:`已经知道答案时`,filledNote:`智能体把已经知道的答案先填好，用户只要确认就行。`,conditions:`只能从选项中选择时`,conditionsNote:`像同意条款这样，必须给出明确答复才能继续的问题，可以去掉自己填写的那一行。`,closed:`想说的不在问题里时`,closedNote:`问题还没回答时，下面的输入框照常可用。从那里发出的内容就是回答，问题随之关闭。`,message:`我改为线上参会，出差不用安排了`,trip:[{id:`transport`,question:`去上海打算怎么走？`,note:`会议周四 13 点开始。`,kind:`single`,options:[{value:`morning`,label:`当天早上坐高铁`,note:`7 点发车，11 点半到上海。`},{value:`evening`,label:`前一天晚上坐高铁`,note:`需要多住一晚酒店。`},{value:`plane`,label:`当天早上坐飞机`}]},{id:`hotel`,question:`对酒店有什么要求？`,kind:`multiple`,placeholder:`其他要求，例如有健身房`,options:[{value:`near`,label:`走路就能到开会的地方`},{value:`breakfast`,label:`含早餐`},{value:`quiet`,label:`房间安静，方便办公`}]},{id:`wishes`,question:`还有什么需要提前说明的吗？`,kind:`text`,optional:!0,placeholder:`例如：周五 15 点前要回到北京`}],format:[{id:`format`,question:`报告做成哪种形式？`,kind:`single`,options:[{value:`page`,label:`一页纸的摘要`},{value:`slides`,label:`开会时投影用的幻灯片`},{value:`full`,label:`附上依据的详细报告`}]}],terms:[{id:`terms`,question:`要预订这家酒店吗？`,note:`预订后取消，将收取全部房费。`,kind:`single`,onlyOptions:!0,options:[{value:`yes`,label:`同意条款并预订`},{value:`no`,label:`不预订`}]}],given:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:`有健身房`}}},en:{scene:`Before it books the trip`,sceneNote:`One question at a time, and everything once more before it is sent. If no option fits, the last row takes your own words.`,single:`Only one question`,singleNote:`There is nothing to look over, so the answer is sent straight away.`,filled:`When it already knows`,filledNote:`The agent can fill in what it knows, so there is nothing left to do but check.`,conditions:`Only the options`,conditionsNote:`Some questions need a definite answer, such as agreeing to conditions. They leave out the row for your own words.`,closed:`When none of the questions fit`,closedNote:`The box below stays usable while questions are open. What you send there is taken as the answer, and the questions close.`,message:`I’ll join the meeting online, so there’s no trip to book`,trip:[{id:`transport`,question:`How would you like to get to Edinburgh?`,note:`The meeting starts at one on Thursday.`,kind:`single`,options:[{value:`morning`,label:`By train that morning`,note:`Leaves at 7:00 and arrives at 11:20.`},{value:`evening`,label:`By train the evening before`,note:`You would need the hotel for one more night.`},{value:`plane`,label:`By plane that morning`}]},{id:`hotel`,question:`What should the hotel have?`,kind:`multiple`,placeholder:`Something else, such as a gym`,options:[{value:`near`,label:`Close enough to walk to the meeting`},{value:`breakfast`,label:`Breakfast included`},{value:`quiet`,label:`A quiet room to work in`}]},{id:`wishes`,question:`Is there anything else I should know?`,kind:`text`,optional:!0,placeholder:`For example, back in London by three on Friday`}],format:[{id:`format`,question:`What kind of report do you need?`,kind:`single`,options:[{value:`page`,label:`A summary on one page`},{value:`slides`,label:`Slides for the meeting`},{value:`full`,label:`A full report with the evidence`}]}],terms:[{id:`terms`,question:`Shall I book this hotel?`,note:`If you cancel after booking, you pay the full price.`,kind:`single`,onlyOptions:!0,options:[{value:`yes`,label:`Agree to the conditions and book`},{value:`no`,label:`Don’t book`}]}],given:{transport:{chosen:[`evening`],text:``},hotel:{chosen:[`near`,`quiet`],text:`A gym that opens early`}}}});function p(){let t=r(f),[n,i]=(0,l.useState)(!1),[a,o]=(0,l.useState)(t.message);return(0,u.jsxs)(`div`,{className:`pv-questionnaire-chat`,children:[(0,u.jsx)(s,{questions:t.trip,closed:n,onSubmit:()=>void 0}),(0,u.jsx)(e,{value:a,onValueChange:o,onSend:()=>{i(!0),o(``)}})]})}function m(){let e=r(f);return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(i,{title:e.scene,props:[`questions`,`onSubmit`],note:e.sceneNote,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

        <Replay>
          <Questionnaire questions={[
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
      { value: "evening", label: "前日の夜の新幹線", note: "ホテルにもう1泊します。" },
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
]} onSubmit={() => undefined} />
        </Replay>`,zh:`import { Questionnaire } from "./ui/questionnaire";

        <Replay>
          <Questionnaire questions={[
  {
    id: "transport",
    question: "去上海打算怎么走？",
    note: "会议周四 13 点开始。",
    kind: "single",
    options: [
      { value: "morning", label: "当天早上坐高铁", note: "7 点发车，11 点半到上海。" },
      { value: "evening", label: "前一天晚上坐高铁", note: "需要多住一晚酒店。" },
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
]} onSubmit={() => undefined} />
        </Replay>`,en:`import { Questionnaire } from "./ui/questionnaire";

        <Replay>
          <Questionnaire questions={[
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
]} onSubmit={() => undefined} />
        </Replay>`},children:(0,u.jsx)(c,{children:(0,u.jsx)(s,{questions:e.trip,onSubmit:()=>void 0})})}),(0,u.jsx)(i,{title:e.filled,props:[`defaultAnswers`],note:e.filledNote,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire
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
      { value: "evening", label: "前日の夜の新幹線", note: "ホテルにもう1泊します。" },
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
          defaultAnswers={{
  transport: { chosen: ["evening"], text: "" },
  hotel: { chosen: ["near", "quiet"], text: "大浴場がある" },
}}
          onSubmit={() => undefined}
        />`,zh:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire
          questions={[
  {
    id: "transport",
    question: "去上海打算怎么走？",
    note: "会议周四 13 点开始。",
    kind: "single",
    options: [
      { value: "morning", label: "当天早上坐高铁", note: "7 点发车，11 点半到上海。" },
      { value: "evening", label: "前一天晚上坐高铁", note: "需要多住一晚酒店。" },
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
          defaultAnswers={{
  transport: { chosen: ["evening"], text: "" },
  hotel: { chosen: ["near", "quiet"], text: "有健身房" },
}}
          onSubmit={() => undefined}
        />`,en:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire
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
          defaultAnswers={{
  transport: { chosen: ["evening"], text: "" },
  hotel: { chosen: ["near", "quiet"], text: "A gym that opens early" },
}}
          onSubmit={() => undefined}
        />`},children:(0,u.jsx)(s,{questions:e.trip,defaultAnswers:e.given,onSubmit:()=>void 0})}),(0,u.jsx)(i,{title:e.single,note:e.singleNote,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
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
]} onSubmit={() => undefined} />`,zh:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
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
]} onSubmit={() => undefined} />`,en:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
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
]} onSubmit={() => undefined} />`},children:(0,u.jsx)(s,{questions:e.format,onSubmit:()=>void 0})}),(0,u.jsx)(i,{title:e.closed,props:[`closed`],note:e.closedNote,code:{ja:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

function AnsweredBelow() {
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState("オンラインで参加するので、出張の手配は取りやめてください");
  return (
    <div>
      <Questionnaire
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
      { value: "evening", label: "前日の夜の新幹線", note: "ホテルにもう1泊します。" },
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
        closed={closed}
        onSubmit={() => undefined}
      />
      <Composer
        value={message}
        onValueChange={setMessage}
        onSend={() => {
          setClosed(true);
          setMessage("");
        }}
      />
    </div>
  );
}

<Replay>
  <AnsweredBelow />
</Replay>`,zh:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

function AnsweredBelow() {
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState("我改为线上参会，出差不用安排了");
  return (
    <div>
      <Questionnaire
        questions={[
  {
    id: "transport",
    question: "去上海打算怎么走？",
    note: "会议周四 13 点开始。",
    kind: "single",
    options: [
      { value: "morning", label: "当天早上坐高铁", note: "7 点发车，11 点半到上海。" },
      { value: "evening", label: "前一天晚上坐高铁", note: "需要多住一晚酒店。" },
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
        closed={closed}
        onSubmit={() => undefined}
      />
      <Composer
        value={message}
        onValueChange={setMessage}
        onSend={() => {
          setClosed(true);
          setMessage("");
        }}
      />
    </div>
  );
}

<Replay>
  <AnsweredBelow />
</Replay>`,en:`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

function AnsweredBelow() {
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState("I’ll join the meeting online, so there’s no trip to book");
  return (
    <div>
      <Questionnaire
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
        closed={closed}
        onSubmit={() => undefined}
      />
      <Composer
        value={message}
        onValueChange={setMessage}
        onSend={() => {
          setClosed(true);
          setMessage("");
        }}
      />
    </div>
  );
}

<Replay>
  <AnsweredBelow />
</Replay>`},children:(0,u.jsx)(c,{children:(0,u.jsx)(p,{})})}),(0,u.jsx)(i,{title:e.conditions,props:[`questions`],note:e.conditionsNote,code:{ja:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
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
]} onSubmit={() => undefined} />`,zh:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
  {
    id: "terms",
    question: "要预订这家酒店吗？",
    note: "预订后取消，将收取全部房费。",
    kind: "single",
    onlyOptions: true,
    options: [{ value: "yes", label: "同意条款并预订" }, { value: "no", label: "不预订" }],
  },
]} onSubmit={() => undefined} />`,en:`import { Questionnaire } from "./ui/questionnaire";

        <Questionnaire questions={[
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
]} onSubmit={() => undefined} />`},children:(0,u.jsx)(s,{questions:e.terms,onSubmit:()=>void 0})})]})}export{m as default,d as meta};