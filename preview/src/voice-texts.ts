import { defineTexts } from "./language";
import type { VoiceScript } from "./voice-script";

// Every word here is prepared; the page never listens and never makes a sound.
export const voiceTexts = defineTexts<VoiceScript>({
  ja: {
    msPerLetter: 95,
    dictated: [
      ["来週の"],
      ["大阪出張の", "大阪主張の"],
      ["費用を"],
      ["見積もって", "見つもって"],
      ["ください"],
    ],
    talk: [
      {
        user: [["明日の"], ["予定を", "予定"], ["教えて"], ["ください。"]],
        agent: [
          "明日の予定は3つです。",
          "10時に企画会議、13時に石川様とのお電話、16時に面談が入っています。",
          "お電話の前に、納品日の資料を見ておくと安心です。",
        ],
      },
      {
        user: [
          ["面談を"],
          ["30分", "三十分"],
          ["遅らせる"],
          ["ことは"],
          ["できますか？", "できます"],
        ],
        agent: [
          "はい、できます。",
          "16時30分なら、お二人とも空いています。",
          "この時間に変更して、お相手にもお知らせしましょうか？",
        ],
      },
      {
        user: [["はい、"], ["お願いします。", "お願い"]],
        agent: [
          "承知しました。",
          "面談を16時30分に変更し、お相手にもお知らせしました。",
        ],
      },
    ],
  },
  zh: {
    msPerLetter: 130,
    dictated: [
      ["请估算"],
      ["下周"],
      ["去上海", "去商海"],
      ["出差的"],
      ["费用", "费用。"],
    ],
    talk: [
      {
        user: [["明天"], ["有哪些"], ["安排？", "安排"]],
        agent: [
          "明天有三项安排。",
          "上午十点是策划会，下午一点和石女士通电话，四点有一场面谈。",
          "通话之前，建议先看一下交货日期的资料。",
        ],
      },
      {
        user: [["面谈"], ["能不能"], ["推迟", "推辞"], ["半小时？"]],
        agent: [
          "可以。",
          "四点半你们两位都有空。",
          "要改到这个时间，并通知对方吗？",
        ],
      },
      {
        user: [["好的，"], ["麻烦你了。", "麻烦你"]],
        agent: ["好的。", "面谈已经改到四点半，也通知对方了。"],
      },
    ],
  },
  en: {
    msPerLetter: 48,
    dictated: [
      ["Estimate"],
      [" the cost of"],
      [" next week’s", " next weeks"],
      [" trip"],
      [" to Leeds", " to leads"],
    ],
    talk: [
      {
        user: [
          ["What’s"],
          [" on my calendar", " in my calendar"],
          [" tomorrow?"],
        ],
        agent: [
          "You have three things tomorrow.",
          "There’s the planning meeting at ten, a call with Ms Carter at one, and an interview at four.",
          "It’s worth reading the delivery notes before the call.",
        ],
      },
      {
        user: [
          ["Could we"],
          [" move"],
          [" the interview", " the interviews"],
          [" back"],
          [" half an hour?"],
        ],
        agent: [
          "Yes, that works.",
          "You’re both free at half past four.",
          "Shall I move it and let them know?",
        ],
      },
      {
        user: [["Yes,"], [" please."]],
        agent: [
          "All done.",
          "The interview is now at half past four, and I’ve told the other side.",
        ],
      },
    ],
  },
});
