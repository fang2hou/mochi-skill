import type { Script, SentFile } from "./chat-script";
import { defineTexts } from "./language";

export type SuggestionIcon = "minutes" | "trip" | "mails" | "rooms";

export interface SavedTurn {
  readonly question: string;
  readonly files?: readonly SentFile[];
  readonly answer: Script;
  // A point to come back to, after the answer.
  readonly checkpoint?: string;
  // The words of the question before the user changed them, and what the answer was then.
  readonly before?: { readonly question: string; readonly answer: Script };
}

export interface SavedChat {
  readonly id: string;
  readonly title: string;
  readonly when: "today" | "yesterday" | "earlier";
  readonly turns: readonly SavedTurn[];
}

export interface DailyTexts {
  readonly title: string;
  readonly questions: readonly string[];
  readonly report: (orders: number, more: number) => string;
  readonly remarks: readonly string[];
}

export interface ChatTexts {
  readonly chats: string;
  readonly search: string;
  readonly nothing: string;
  readonly create: string;
  readonly back: string;
  readonly groups: Readonly<Record<SavedChat["when"], string>>;
  readonly questions: string;
  readonly greeting: string;
  readonly greetingNote: string;
  readonly thinking: string;
  readonly stopped: string;
  readonly again: string;
  readonly waits: string;
  readonly works: string;
  readonly attach: string;
  readonly example: string;
  readonly exampleNote: string;
  readonly models: readonly (readonly [
    value: string,
    label: string,
    note: string,
  ])[];
  readonly room: {
    readonly conversation: string;
    readonly files: string;
    readonly instructions: string;
    readonly low: string;
  };
  readonly returned: string;
  readonly undo: string;
  readonly starters: readonly (readonly [
    icon: SuggestionIcon,
    prompt: string,
  ])[];
  // By the words of the question.
  readonly scripts: Readonly<Record<string, Script>>;
  readonly unknown: Script;
  // To an answer in the user's own words.
  readonly heeded: Script;
  // To files with words the scripts do not know.
  readonly withFiles: Script;
  readonly saved: readonly SavedChat[];
  readonly daily: DailyTexts;
}

export const chatTexts = defineTexts<ChatTexts>({
  ja: {
    chats: "会話",
    search: "会話を探す",
    nothing: "該当する会話はありません",
    create: "新しい会話",
    back: "コンポーネントに戻る",
    groups: { today: "今日", yesterday: "昨日", earlier: "先週" },
    questions: "質問へ移動",
    greeting: "今日は何から始めましょうか？",
    greetingNote:
      "社内の資料、メール、予定表を確かめながらお手伝いします。送信や登録の前には、必ず確認します。",
    thinking: "考えています",
    stopped: "回答の途中で止めました",
    again: "もう一度",
    waits: "確認待ち",
    works: "作業中",
    attach: "ファイルを添付",
    example: "デモ",
    exampleNote:
      "画面の見本です。返答も聞き取りもあらかじめ用意したもので、録音や送信はしていません。",
    models: [
      ["standard", "標準", "ふだんの仕事に向いています"],
      ["fast", "高速", "短い質問にすぐ答えます"],
      ["deep", "熟考", "込み入った課題に時間をかけます"],
    ],
    room: {
      conversation: "これまでの会話",
      files: "添付ファイル",
      instructions: "あらかじめ決めた指示",
      low: "長くなった会話は、新しい会話に分けると答えが早くなります。",
    },
    returned: "選んだ時点に戻りました",
    undo: "元に戻す",
    starters: [
      ["minutes", "今週の会議で決まったことをまとめてください"],
      ["trip", "来週の大阪出張の費用を見積もってください"],
      ["mails", "返事がまだのお客さまを教えてください"],
      ["rooms", "金曜日の午後に空いている会議室はありますか？"],
    ],
    scripts: {
      今週の会議で決まったことをまとめてください: {
        steps: [
          {
            plan: "今週の議事録を探しています",
            result: "議事録を3つ見つけました",
            detail: "月曜日の営業会議、水曜日の企画会議、木曜日の朝会です。",
            ms: 1500,
          },
          {
            plan: "決まったことを抜き出しています",
            result: "決まったことを5つ抜き出しました",
            ms: 1900,
          },
          {
            plan: "担当と期限を予定表で確かめています",
            result: "担当と期限を予定表で確かめました",
            ms: 1400,
          },
        ],
        text: "今週の会議では、5つのことが決まりました。急ぐものから順に並べます。\n\n- **見積もりの出し直し**は佐藤さんの担当で、期限は12月28日です。保守の費用を分けて書きます。[1]\n- **展示会の会場**は中村さんが仮予約します。年内に電話が必要です。[2]\n- **問い合わせの窓口**は、1月から営業部にまとめます。[1]\n- **受付の当番**は、週ごとの交代に変わります。[3]\n- **次の企画会議**は、1月13日の10時に始まります。[2]\n\n見積もりと会場の2つは、年内の対応が必要です。残りの3つは、年が明けてから進めても間に合います。",
        sources: [
          {
            title: "12月21日 営業会議 議事録",
            place: "営業部の共有フォルダ",
            excerpt:
              "見積もりは保守を別立てにして、28日までに佐藤が出し直す。問い合わせの窓口は1月から営業部とする。",
          },
          {
            title: "12月23日 企画会議 議事録",
            place: "企画部の共有フォルダ",
            excerpt:
              "会場は中村が年内に電話で仮予約する。次回は1月13日の10時から。",
          },
          {
            title: "12月24日 朝会の記録",
            place: "総務部の共有フォルダ",
            excerpt: "受付の当番は、1月から1週間ごとに交代する。",
          },
        ],
        next: [
          "佐藤さんと中村さんに期限を知らせてください",
          "予定表に期限を入れてください",
        ],
      },
      佐藤さんと中村さんに期限を知らせてください: {
        text: "お二人に知らせるメールを用意しました。佐藤さんには12月28日の見積もり、中村さんには年内の会場の電話について書いています。",
        approval: {
          request: "佐藤さんと中村さんにメールを送ってもよろしいですか？",
          facts: [
            ["宛先", "佐藤さん、中村さん"],
            ["件名", "今週の会議で決まった期限について"],
          ],
          allow: "送信する",
          refuse: "送信しない",
          allowed: "メールを送信しました",
          refused: "メールは送信しませんでした",
          then: {
            text: "お二人に送信しました。期限の前の日にも、もう一度お知らせします。",
          },
          instead: {
            text: "メールは下書きに残してあります。直したいところがあれば教えてください。",
          },
        },
      },
      予定表に期限を入れてください: {
        text: "予定表に2件入れました。見積もりの出し直しは12月28日の17時、会場の電話は12月25日の12時です。どちらも、1時間前に知らせが届きます。",
      },
      来週の大阪出張の費用を見積もってください: {
        steps: [
          {
            plan: "予定表で日程を確かめています",
            result: "12月28日と29日の1泊2日です",
            ms: 1300,
          },
          {
            plan: "新幹線の運賃を調べています",
            result: "往復の運賃を調べました",
            ms: 1700,
          },
          {
            plan: "宿泊費の上限を規程で確かめています",
            result: "宿泊費の上限は1泊12,000円です",
            detail: "役職による違いはありません。",
            ms: 1300,
          },
        ],
        text: "1泊2日で、合計は**約43,000円**の見込みです。\n\n- 新幹線は、往復で29,000円ほどです。\n- 宿泊費は、規程の上限が12,000円です。[1]\n- 市内の移動は、2日で2,000円ほどです。\n\n年末は席が埋まりやすいので、今日のうちに予約しておくと安心です。",
        sources: [
          {
            title: "出張旅費規程",
            place: "第4条 宿泊費",
            excerpt: "宿泊費は、1泊につき12,000円を上限として実費を支給する。",
          },
        ],
        next: [
          "申請書の下書きを作ってください",
          "日帰りにした場合の費用も教えてください",
        ],
      },
      申請書の下書きを作ってください: {
        steps: [
          {
            plan: "申請書に日程と費用を書き込んでいます",
            result: "申請書に日程と費用を書き込みました",
            ms: 2200,
          },
        ],
        text: "下書きができました。出張の目的だけ空けてあるので、書き加えてから上司の方へ出してください。",
        file: { name: "大阪出張_申請書.docx", bytes: 38_000 },
      },
      日帰りにした場合の費用も教えてください: {
        text: "日帰りなら**約31,000円**で、12,000円少なくなります。ただし、2日目の10時に訪問の予定が入っています。日帰りにする場合は、先方に日程の相談が必要です。",
      },
      返事がまだのお客さまを教えてください: {
        thoughts:
          "まず、今週届いたメールと返信済みのメールを照らし合わせます。返事がまだのものは、内容を読んで急ぎかどうかを見分けます。納品日の相談が含まれていれば、答える前に倉庫の予定も確かめておきます。",
        steps: [
          {
            plan: "今週届いたメールを確認しています",
            result: "今週届いた46通を確認しました",
            ms: 1700,
          },
          {
            plan: "返信したものと照らし合わせています",
            result: "返事がまだのメールが3通ありました",
            ms: 1500,
          },
          {
            plan: "倉庫の予定を確かめています",
            result: "1月15日に納品できます",
            detail: "ほかの納品と重ならず、必要な数も在庫にあります。",
            ms: 1200,
          },
        ],
        text: "返事がまだのお客さまは3名です。\n\n- **石川様**は、納品日を1月15日に変更できるかを尋ねています。月曜日のメールです。\n- **岡田様**は、請求書の再発行を希望しています。火曜日のメールです。\n- **松本様**は、追加で20個の見積もりを待っています。昨日のメールです。\n\nいちばん急いでいるのは石川様です。1月15日に納品できるので、お受けする返信を用意しました。",
        approval: {
          request: "石川様への返信を送ってもよろしいですか？",
          facts: [
            ["宛先", "石川 真理 様"],
            ["件名", "納品日の変更について"],
            ["内容", "1月15日の納品で承ります。"],
          ],
          allow: "送信する",
          refuse: "送信しない",
          allowed: "返信を送りました",
          refused: "返信は送りませんでした",
          then: {
            text: "石川様に返信しました。変更した納品日は、倉庫の予定表にも入れてあります。\n\n残りのお二人には、請求書と見積もりの準備が必要です。どちらから進めましょうか？",
            next: [
              "岡田様の請求書を再発行してください",
              "松本様の見積もりを作ってください",
            ],
          },
          instead: {
            text: "返信は下書きに残してあります。文面を直したいところがあれば、このまま教えてください。",
          },
        },
      },
      岡田様の請求書を再発行してください: {
        text: "11月分の請求書を、同じ番号のまま再発行しました。発行日は今日の日付になっています。内容を確かめてからお送りください。",
        file: { name: "請求書_岡田様_11月分.pdf", bytes: 126_000 },
      },
      松本様の見積もりを作ってください: {
        text: "前回と同じ単価で、20個の見積もりを作りました。合計は**196,000円**で、有効期限は30日後にしています。",
        file: { name: "見積書_松本様_20個.pdf", bytes: 118_000 },
      },
      "金曜日の午後に空いている会議室はありますか？": {
        text: "金曜日の午後は、2つの会議室が空いています。\n\n- **2階の会議室**は14時から16時まで空いていて、8名まで入れます。\n- **4階の会議室**は15時から18時まで空いていて、20名まで入れます。\n\n予約に必要なことを2つだけ教えてください。どれも合わなければ、下の入力欄にご希望をそのまま書いてください。",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "どちらの会議室にしますか？",
              kind: "single",
              options: [
                { value: "small", label: "2階の会議室", note: "8名まで" },
                { value: "large", label: "4階の会議室", note: "20名まで" },
              ],
            },
            {
              id: "time",
              question: "何時から使いますか？",
              note: "どちらの部屋も、15時から16時までは空いています。",
              kind: "single",
              options: [
                { value: "15:00", label: "15時から30分" },
                { value: "15:00-16:00", label: "15時から1時間" },
              ],
            },
          ],
          then: {
            text: "会議室を予約して、予定表に入れました。参加する方が決まったら、ここに名前を書いてください。招待を送ります。",
          },
        },
      },
    },
    withFiles: {
      text: "これは画面の見本なので、添付したファイルは読み込んでいません。ファイルも入力した内容も、どこにも送信されていません。",
      next: [
        "来週の大阪出張の費用を見積もってください",
        "金曜日の午後に空いている会議室はありますか？",
      ],
    },
    unknown: {
      text: "これは画面の見本なので、用意した質問にしかお答えできません。入力した内容は、どこにも送信されていません。\n\n下の質問を選ぶと、エージェントが調べて答えるまでの流れをご覧いただけます。",
      next: [
        "来週の大阪出張の費用を見積もってください",
        "金曜日の午後に空いている会議室はありますか？",
      ],
    },
    heeded: {
      text: "ご希望を、質問への答えとして受け取りました。\n\nこれは画面の見本なので、この先の返答は用意していません。実際のエージェントなら、いただいた言葉に合わせて進め方を変えます。",
    },
    saved: [
      {
        id: "holiday",
        title: "休業のお知らせ",
        when: "today",
        turns: [
          {
            question: "年末年始の休業を、取引先に知らせる準備をしてください。",
            files: [{ name: "取引先一覧_12月.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "取引先一覧から42社の宛先を取り出しました",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "担当者が変わった3社の宛先を直しました",
                  detail:
                    "引き継ぎの記録にある新しい担当者のアドレスを使いました。",
                  ms: 9000,
                },
                { plan: "", result: "お知らせの文面を用意しました", ms: 7000 },
              ],
              text: "一覧にある取引先は42社でした。休業は**12月29日から1月4日まで**とし、急ぎの場合の連絡先を添えています。\n\n今年になって担当者が変わった3社は、新しい方を宛先にしました。[1]",
              sources: [
                {
                  title: "取引先の引き継ぎ記録",
                  place: "営業部の共有フォルダ",
                  excerpt: "担当者の変更は3社。新しい連絡先は下の表のとおり。",
                },
              ],
              approval: {
                request: "42社へ休業のお知らせを送ってもよろしいですか？",
                facts: [
                  ["宛先", "42社の担当者"],
                  ["件名", "年末年始の休業のお知らせ"],
                  ["送信", "今日の15時"],
                ],
                allow: "送信する",
                refuse: "送信しない",
                allowed: "送信を予約しました",
                refused: "送信を取りやめました",
                then: {
                  text: "15時に42社へ送ります。届かなかった宛先があれば、この会話でお知らせします。",
                },
                instead: {
                  text: "送信は取りやめました。文面と宛先は残してあるので、直したいところを教えてください。",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "保守の見積もりの比較",
        when: "yesterday",
        turns: [
          {
            question:
              "保守の見積もりが3つ届きました。どれがよいか比べてください。",
            files: [
              { name: "保守見積_01.pdf", bytes: 212_000 },
              { name: "保守見積_02.pdf", bytes: 187_000 },
              { name: "保守見積_03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "3つの見積もりを読みました",
                  ms: 8000,
                },
                {
                  plan: "",
                  result: "対応の時間と範囲をそろえて比べました",
                  detail: "3つ目の見積もりだけ、部品の費用が別になっています。",
                  ms: 11_000,
                },
              ],
              text: "おすすめは**2つ目の見積もり**です。年54万円で、夜間の対応と部品の費用が含まれています。[2]\n\n- 1つ目は年48万円でいちばん安いものの、夜間の対応がありません。[1]\n- 3つ目は年51万円ですが、部品の費用が別にかかります。[3]\n\n去年は夜間の呼び出しが4回ありました。1つ目を選ぶと、そのたびに3万円ほどかかるため、合計では2つ目より高くなります。",
              sources: [
                { title: "保守見積_01.pdf", place: "添付されたファイル" },
                { title: "保守見積_02.pdf", place: "添付されたファイル" },
                { title: "保守見積_03.pdf", place: "添付されたファイル" },
              ],
              file: { name: "保守見積の比較.xlsx", bytes: 46_000 },
            },
            checkpoint: "3つの見積もりを比べた時点",
          },
          {
            question: "夜間の呼び出しが去年の半分になった場合はどうですか？",
            answer: {
              text: "呼び出しが2回なら、1つ目の合計は年54万円ほどになり、2つ目と並びます。金額は同じでも、2つ目は回数が増えても費用が変わらないので、予算を立てやすいという違いがあります。",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "1月に入社する方の準備",
        when: "yesterday",
        turns: [
          {
            question:
              "1月に2名入社します。初日までに準備するものを教えてください。",
            answer: {
              text: "初日は1月5日です。準備は次の順に進めると間に合います。[1]\n\n- **年内**に、パソコン2台と入館証を申請します。\n- **1月4日まで**に、席と電話を用意します。\n- **初日の朝**に、書類の説明と社内の案内をします。\n\nパソコンの申請は、届くまでに5営業日かかります。今日のうちに出してください。",
              sources: [
                {
                  title: "入社の受け入れ手順",
                  place: "人事部の共有フォルダ",
                  excerpt: "パソコンは入社日の5営業日前までに申請する。",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "宿泊費の上限",
        when: "earlier",
        turns: [
          {
            question: "出張の宿泊費に上限はありますか？",
            before: {
              question: "出張の費用について教えてください。",
              answer: {
                text: "交通費と宿泊費は実費を支給します。日当は1日2,000円です。詳しく知りたい項目があれば教えてください。",
              },
            },
            answer: {
              text: "1泊につき**12,000円**が上限です。超える場合は、出発の前に上司の承認を受けてください。[1]",
              sources: [
                {
                  title: "出張旅費規程",
                  place: "第4条 宿泊費",
                  excerpt:
                    "宿泊費は、1泊につき12,000円を上限として実費を支給する。",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "毎朝の受注の確認",
      questions: [
        "昨日の受注はどうでしたか？",
        "昨日の受注状況を教えてください。",
        "受注の件数と、気になることを教えてください。",
      ],
      report: (orders, more) =>
        `受注は**${orders}件**で、${more === 0 ? "前の営業日と同じでした" : more > 0 ? `前の営業日より${more}件増えました` : `前の営業日より${-more}件減りました`}。`,
      remarks: [
        "出荷は予定どおり進んでいます。急ぎの注文はありませんでした。",
        "在庫が足りない商品が1点あります。倉庫に入荷日を確認しているので、分かりしだいお知らせします。",
        "数量の変更を希望されたお客さまが2名いらっしゃいます。\n\n- **1件目**は、30個から50個への変更です。在庫は足りています。\n- **2件目**は、10個から8個への変更です。まだ出荷していません。\n\n午前中に担当者から連絡すれば、どちらも今日の出荷に間に合います。",
        "午後にまとまった注文が入ったため、梱包が今日の午前までかかります。配送の時間は変わりません。",
        "初めてのお客さまからの注文が3件ありました。担当者を決めて、お礼のメールを送ると丁寧です。",
      ],
    },
  },
  zh: {
    chats: "对话",
    search: "查找对话",
    nothing: "没有符合条件的对话",
    create: "新对话",
    back: "返回组件",
    groups: { today: "今天", yesterday: "昨天", earlier: "上周" },
    questions: "跳到某个问题",
    greeting: "今天想先处理什么？",
    greetingNote:
      "我会查阅公司内部的资料、邮件和日程来帮你。发送或登记之前，一定会先请你确认。",
    thinking: "正在思考",
    stopped: "回答中途停止了",
    again: "重新回答",
    waits: "待确认",
    works: "处理中",
    attach: "添加文件",
    example: "演示",
    exampleNote:
      "这是界面演示。回复和语音识别都是事先准备好的，不会录音，也不会发送任何内容。",
    models: [
      ["standard", "标准", "适合日常工作"],
      ["fast", "快速", "简短的问题马上回答"],
      ["deep", "深思", "遇到复杂的问题多花些时间"],
    ],
    room: {
      conversation: "此前的对话",
      files: "附件",
      instructions: "预设的要求",
      low: "对话已经很长，另开一个新对话，回答会更快。",
    },
    returned: "已回到所选的位置",
    undo: "撤销",
    starters: [
      ["minutes", "请整理本周会议的决定事项"],
      ["trip", "请估算下周去上海出差的费用"],
      ["mails", "哪些客户的邮件还没有回复？"],
      ["rooms", "周五下午有空的会议室吗？"],
    ],
    scripts: {
      请整理本周会议的决定事项: {
        steps: [
          {
            plan: "正在查找本周的会议纪要",
            result: "找到三份会议纪要",
            detail: "分别是周一的销售会、周三的策划会和周四的晨会。",
            ms: 1500,
          },
          {
            plan: "正在整理决定事项",
            result: "整理出五项决定",
            ms: 1900,
          },
          {
            plan: "正在对照日程确认负责人和期限",
            result: "已对照日程确认负责人和期限",
            ms: 1400,
          },
        ],
        text: "本周的会议一共定了五件事，按紧急程度排列如下。\n\n- **重新提交报价**由王建国负责，12 月 28 日前完成，维护费用要单独列出。[1]\n- **展会的场地**由李思敏预订，需要在年内打电话确认。[2]\n- **客户咨询**从 1 月起统一由销售部受理。[1]\n- **前台值班**改为每周轮换。[3]\n- **下次策划会**定在 1 月 13 日上午十点。[2]\n\n报价和场地必须在年内处理，其余三件过完年再推进也来得及。",
        sources: [
          {
            title: "12 月 21 日销售会会议纪要",
            place: "销售部共享文件夹",
            excerpt:
              "报价中维护费用单列，由王建国在 28 日前重新提交。客户咨询从 1 月起由销售部统一受理。",
          },
          {
            title: "12 月 23 日策划会会议纪要",
            place: "策划部共享文件夹",
            excerpt:
              "场地由李思敏在年内电话预订。下次会议为 1 月 13 日上午十点。",
          },
          {
            title: "12 月 24 日晨会记录",
            place: "行政部共享文件夹",
            excerpt: "从 1 月起，前台值班每周轮换一次。",
          },
        ],
        next: ["请通知王建国和李思敏", "请把期限加到日程里"],
      },
      请通知王建国和李思敏: {
        text: "给两位的邮件已经写好。给王建国的写明了 12 月 28 日的报价，给李思敏的写明了年内要打的场地电话。",
        approval: {
          request: "可以给王建国和李思敏发送邮件吗？",
          facts: [
            ["收件人", "王建国、李思敏"],
            ["主题", "本周会议确定的期限"],
          ],
          allow: "发送",
          refuse: "暂不发送",
          allowed: "邮件已发送",
          refused: "邮件没有发送",
          then: { text: "已经发给两位。到期前一天，我会再提醒一次。" },
          instead: {
            text: "邮件留在草稿里。有想修改的地方，直接告诉我就好。",
          },
        },
      },
      请把期限加到日程里: {
        text: "已添加两条日程：12 月 28 日下午五点提交报价，12 月 25 日中午十二点打电话预订场地。两条都会提前一小时提醒。",
      },
      请估算下周去上海出差的费用: {
        steps: [
          {
            plan: "正在查看出差日程",
            result: "12 月 28 日出发，29 日返回",
            ms: 1300,
          },
          {
            plan: "正在查询高铁票价",
            result: "已查到往返票价",
            ms: 1700,
          },
          {
            plan: "正在核对住宿标准",
            result: "住宿标准为每晚 500 元",
            detail: "所有职级的标准相同。",
            ms: 1300,
          },
        ],
        text: "两天一晚，预计一共**约 1,820 元**。\n\n- 高铁往返约 1,120 元。\n- 住宿标准是每晚 500 元。[1]\n- 市内交通两天约 200 元。\n\n年底车票紧张，最好今天就订好。",
        sources: [
          {
            title: "差旅费管理办法",
            place: "第四条 住宿费",
            excerpt: "住宿费按实际金额报销，每晚不超过 500 元。",
          },
        ],
        next: ["请起草出差申请", "如果当天往返，要多少钱？"],
      },
      请起草出差申请: {
        steps: [
          {
            plan: "正在填写日期和费用",
            result: "日期和费用已填好",
            ms: 2200,
          },
        ],
        text: "申请已经起草好了，只有出差目的还空着。补上之后就可以交给上级审批。",
        file: { name: "上海出差_申请表.docx", bytes: 38_000 },
      },
      "如果当天往返，要多少钱？": {
        text: "当天往返**约 1,320 元**，可以省下 500 元。不过第二天上午十点已经约了拜访，改成当天往返的话，需要先和对方商量时间。",
      },
      "哪些客户的邮件还没有回复？": {
        thoughts:
          "先把本周收到的邮件和已经回复的对照一遍，找出还没有回复的。再看内容，分清哪些比较急。如果有人问到送货日期，回复之前要先确认仓库的安排。",
        steps: [
          {
            plan: "正在查看本周收到的邮件",
            result: "已查看本周收到的 46 封邮件",
            ms: 1700,
          },
          {
            plan: "正在和已发送的回复对照",
            result: "有三封邮件还没有回复",
            ms: 1500,
          },
          {
            plan: "正在确认仓库的安排",
            result: "1 月 15 日可以送货",
            detail: "当天没有其他送货，库存数量也足够。",
            ms: 1200,
          },
        ],
        text: "有三位客户还在等回复。\n\n- **陈宇**想把送货日期改到 1 月 15 日，邮件是周一发来的。\n- **赵一帆**希望重新开具发票，邮件是周二发来的。\n- **周可欣**在等追加 20 件的报价，邮件是昨天发来的。\n\n最着急的是陈宇。1 月 15 日可以送货，所以我先写好了同意的回复。",
        approval: {
          request: "可以把回复发给陈宇吗？",
          facts: [
            ["收件人", "陈宇"],
            ["主题", "关于更改送货日期"],
            ["内容", "可以改为 1 月 15 日送货。"],
          ],
          allow: "发送",
          refuse: "暂不发送",
          allowed: "回复已发送",
          refused: "回复没有发送",
          then: {
            text: "已回复陈宇，新的送货日期也写进了仓库的日程。\n\n另外两位分别需要发票和报价，先处理哪一个？",
            next: ["请给赵一帆重新开发票", "请给周可欣做报价"],
          },
          instead: {
            text: "回复留在草稿里。想改哪一句，直接告诉我就好。",
          },
        },
      },
      请给赵一帆重新开发票: {
        text: "11 月的发票已按原来的编号重新开具，日期是今天。发送之前请再核对一遍内容。",
        file: { name: "发票_赵一帆_11月.pdf", bytes: 126_000 },
      },
      请给周可欣做报价: {
        text: "按上次的单价做好了 20 件的报价，总价**9,600 元**，有效期 30 天。",
        file: { name: "报价单_周可欣_20件.pdf", bytes: 118_000 },
      },
      "周五下午有空的会议室吗？": {
        text: "周五下午有两间会议室空着。\n\n- **二楼会议室**下午两点到四点有空，能坐 8 人。\n- **四楼会议室**下午三点到六点有空，能坐 20 人。\n\n预订之前，还有两件事需要你来定。如果都不合适，直接在下面的输入框里写出你的要求就好。",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "想用哪一间会议室？",
              kind: "single",
              options: [
                { value: "small", label: "二楼会议室", note: "能坐 8 人" },
                { value: "large", label: "四楼会议室", note: "能坐 20 人" },
              ],
            },
            {
              id: "time",
              question: "从几点开始用？",
              note: "下午三点到四点，两间都空着。",
              kind: "single",
              options: [
                { value: "15:00", label: "下午三点，半小时" },
                { value: "15:00-16:00", label: "下午三点，一小时" },
              ],
            },
          ],
          then: {
            text: "会议室已经订好，也加进了你的日程。参加的人定下来之后，把名字写在这里，我来发邀请。",
          },
        },
      },
    },
    withFiles: {
      text: "这是界面演示，没有读取你添加的文件。文件和你输入的内容都没有发送到任何地方。",
      next: ["请估算下周去上海出差的费用", "周五下午有空的会议室吗？"],
    },
    unknown: {
      text: "这是界面演示，只能回答事先准备好的问题。你输入的内容没有发送到任何地方。\n\n选择下面的问题，可以看到智能体从查找到回答的整个过程。",
      next: ["请估算下周去上海出差的费用", "周五下午有空的会议室吗？"],
    },
    heeded: {
      text: "你写的内容已经作为回答收下了。\n\n这是界面演示，后面的回复没有准备。真正的智能体会按你说的调整接下来的做法。",
    },
    saved: [
      {
        id: "holiday",
        title: "元旦放假通知",
        when: "today",
        turns: [
          {
            question: "请准备一下，把元旦放假的安排通知给客户。",
            files: [{ name: "客户名单_12月.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "从名单中整理出 42 家客户的收件人",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "更新了三家客户的联系人",
                  detail: "使用了交接记录里的新联系人邮箱。",
                  ms: 9000,
                },
                { plan: "", result: "写好了通知正文", ms: 7000 },
              ],
              text: "名单里一共有 42 家客户。放假时间写的是**1 月 1 日到 3 日**，并附上了紧急联系方式。\n\n今年有三家客户换了联系人，收件人已改成新的负责人。[1]",
              sources: [
                {
                  title: "客户交接记录",
                  place: "销售部共享文件夹",
                  excerpt: "三家客户更换了联系人，新的联系方式见下表。",
                },
              ],
              approval: {
                request: "可以把放假通知发给这 42 家客户吗？",
                facts: [
                  ["收件人", "42 家客户的联系人"],
                  ["主题", "元旦放假安排"],
                  ["发送时间", "今天下午三点"],
                ],
                allow: "发送",
                refuse: "暂不发送",
                allowed: "已安排发送",
                refused: "已取消发送",
                then: {
                  text: "下午三点会发给 42 家客户。如果有邮件没有送达，我会在这里告诉你。",
                },
                instead: {
                  text: "已经取消发送。正文和收件人都还留着，想改哪里告诉我就好。",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "比较维护报价",
        when: "yesterday",
        turns: [
          {
            question: "收到了三份维护报价，请比较一下哪份更合适。",
            files: [
              { name: "维护报价_01.pdf", bytes: 212_000 },
              { name: "维护报价_02.pdf", bytes: 187_000 },
              { name: "维护报价_03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                { plan: "", result: "读完了三份报价", ms: 8000 },
                {
                  plan: "",
                  result: "按相同的服务时间和范围做了比较",
                  detail: "只有第三份报价的配件费用需要另付。",
                  ms: 11_000,
                },
              ],
              text: "建议选**第二份报价**。每年 5.4 万元，包含夜间服务和配件费用。[2]\n\n- 第一份每年 4.8 万元，价格最低，但不包含夜间服务。[1]\n- 第三份每年 5.1 万元，配件费用要另付。[3]\n\n去年夜间一共报修了四次。如果选第一份，每次要另付约 3,000 元，加起来反而比第二份贵。",
              sources: [
                { title: "维护报价_01.pdf", place: "你添加的文件" },
                { title: "维护报价_02.pdf", place: "你添加的文件" },
                { title: "维护报价_03.pdf", place: "你添加的文件" },
              ],
              file: { name: "维护报价比较.xlsx", bytes: 46_000 },
            },
            checkpoint: "比较完三份报价",
          },
          {
            question: "如果夜间报修只有去年的一半呢？",
            answer: {
              text: "如果是两次，第一份一年合计约 5.4 万元，和第二份持平。价格虽然一样，但第二份不会随次数增加，做预算更省心。",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "一月新同事入职准备",
        when: "yesterday",
        turns: [
          {
            question: "一月有两位新同事入职，第一天之前要准备什么？",
            answer: {
              text: "入职日是 1 月 5 日，按下面的顺序准备就来得及。[1]\n\n- **年内**申请两台电脑和门禁卡。\n- **1 月 4 日之前**安排好座位和电话。\n- **入职当天上午**说明需要填写的材料，再带他们熟悉办公区。\n\n电脑从申请到送达要五个工作日，请今天就提交申请。",
              sources: [
                {
                  title: "新员工入职流程",
                  place: "人事部共享文件夹",
                  excerpt: "电脑须在入职日前五个工作日提出申请。",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "住宿标准",
        when: "earlier",
        turns: [
          {
            question: "出差住宿有金额上限吗？",
            before: {
              question: "请说一下出差的费用标准。",
              answer: {
                text: "交通费和住宿费按实际金额报销，另有每天 100 元的补贴。想进一步了解哪一项，可以告诉我。",
              },
            },
            answer: {
              text: "每晚最多报销**500 元**。如果会超出，请在出发前请上级批准。[1]",
              sources: [
                {
                  title: "差旅费管理办法",
                  place: "第四条 住宿费",
                  excerpt: "住宿费按实际金额报销，每晚不超过 500 元。",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "每天早上的订单情况",
      questions: [
        "昨天的订单怎么样？",
        "请说一下昨天的订单情况。",
        "昨天有多少订单，有需要留意的吗？",
      ],
      report: (orders, more) =>
        `昨天共有**${orders} 笔**订单，${more === 0 ? "和前一个工作日一样" : more > 0 ? `比前一个工作日多 ${more} 笔` : `比前一个工作日少 ${-more} 笔`}。`,
      remarks: [
        "发货按计划进行，没有加急订单。",
        "有一件商品库存不足，正在向仓库确认到货日期，有消息会马上告诉你。",
        "有两位客户希望修改数量。\n\n- **第一笔**从 30 件改为 50 件，库存足够。\n- **第二笔**从 10 件改为 8 件，还没有发货。\n\n上午联系客户的话，两笔都赶得上今天发货。",
        "下午来了一批大订单，打包要到今天上午才能完成，送货时间不受影响。",
        "有三笔订单来自新客户。安排好负责人后，发一封感谢邮件会更周到。",
      ],
    },
  },
  en: {
    chats: "Conversations",
    search: "Find a conversation",
    nothing: "No conversation matches",
    create: "New conversation",
    back: "Back to the components",
    groups: { today: "Today", yesterday: "Yesterday", earlier: "Last week" },
    questions: "Go to a question",
    greeting: "What shall we start with today?",
    greetingNote:
      "I can look through your files, mail and calendar. I always ask before I send or change anything.",
    thinking: "Thinking",
    stopped: "You stopped this answer",
    again: "Try again",
    waits: "Needs you",
    works: "Working",
    attach: "Attach a file",
    example: "Demo",
    exampleNote:
      "This is a sample screen. Replies and speech are prepared, and nothing is recorded or sent.",
    models: [
      ["standard", "Standard", "For everyday work"],
      ["fast", "Fast", "Quick answers to short questions"],
      ["deep", "Thorough", "Takes its time over difficult work"],
    ],
    room: {
      conversation: "The conversation so far",
      files: "Attached files",
      instructions: "Standing instructions",
      low: "This conversation has grown long. Answers come faster in a new one.",
    },
    returned: "Back to the point you chose",
    undo: "Undo",
    starters: [
      ["minutes", "Summarise what this week’s meetings decided"],
      ["trip", "Estimate the cost of next week’s trip to Leeds"],
      ["mails", "Which customers are still waiting for a reply?"],
      ["rooms", "Is there a meeting room free on Friday afternoon?"],
    ],
    scripts: {
      "Summarise what this week’s meetings decided": {
        steps: [
          {
            plan: "Looking for this week’s minutes",
            result: "Found three sets of minutes",
            detail:
              "Monday’s sales meeting, Wednesday’s planning meeting and Thursday’s stand-up.",
            ms: 1500,
          },
          {
            plan: "Picking out the decisions",
            result: "Picked out five decisions",
            ms: 1900,
          },
          {
            plan: "Checking owners and dates in the calendar",
            result: "Checked owners and dates in the calendar",
            ms: 1400,
          },
        ],
        text: "This week’s meetings settled five things. Here they are, the most urgent first.\n\n- **The revised quote** is Emma’s, due on 28 December, with maintenance listed separately.[1]\n- **The venue for the trade fair** is James’s. It needs a phone call before the holidays.[2]\n- **Customer enquiries** all go to the sales team from January.[1]\n- **Reception duty** will rotate weekly.[3]\n- **The next planning meeting** is on 13 January at 10 am.[2]\n\nThe quote and the venue have to be done this year. The other three can wait until January.",
        sources: [
          {
            title: "Sales meeting, 21 December",
            place: "Sales shared folder",
            excerpt:
              "Emma to send the revised quote by the 28th, maintenance as a separate item. Sales takes all enquiries from January.",
          },
          {
            title: "Planning meeting, 23 December",
            place: "Planning shared folder",
            excerpt:
              "James to hold the venue by phone this year. Next meeting on 13 January at 10 am.",
          },
          {
            title: "Stand-up notes, 24 December",
            place: "Office shared folder",
            excerpt: "From January, reception duty changes every week.",
          },
        ],
        next: [
          "Let Emma and James know their deadlines",
          "Put the deadlines in the calendar",
        ],
      },
      "Let Emma and James know their deadlines": {
        text: "I’ve written an email to each of them. Emma’s is about the quote on 28 December, James’s about calling the venue before the holidays.",
        approval: {
          request: "Shall I send the emails to Emma and James?",
          facts: [
            ["To", "Emma Clark and James Reed"],
            ["Subject", "Deadlines from this week’s meetings"],
          ],
          allow: "Send",
          refuse: "Don’t send",
          allowed: "Emails sent",
          refused: "Emails not sent",
          then: {
            text: "Both emails are on their way. I’ll remind them again the day before.",
          },
          instead: {
            text: "The emails are in your drafts. Tell me what you’d like to change.",
          },
        },
      },
      "Put the deadlines in the calendar": {
        text: "I’ve added two entries: the quote on 28 December at 5 pm, and the call to the venue on 25 December at noon. You’ll get a reminder an hour before each.",
      },
      "Estimate the cost of next week’s trip to Leeds": {
        steps: [
          {
            plan: "Checking the dates in your calendar",
            result: "You leave on 28 December and return on the 29th",
            ms: 1300,
          },
          {
            plan: "Looking up train fares",
            result: "Looked up the return fare",
            ms: 1700,
          },
          {
            plan: "Checking the limit for hotels",
            result: "The limit is £110 a night",
            detail: "It is the same for everyone.",
            ms: 1300,
          },
        ],
        text: "Two days with one night come to **about £260**.\n\n- The return train is about £125.\n- Hotels are covered up to £110 a night.[1]\n- Allow £25 for getting around in the city.\n\nTrains fill up before the new year, so it’s worth booking today.",
        sources: [
          {
            title: "Travel policy",
            place: "Section 4, accommodation",
            excerpt: "Hotels are reimbursed at cost, up to £110 a night.",
          },
        ],
        next: ["Draft the travel request", "What would a day trip cost?"],
      },
      "Draft the travel request": {
        steps: [
          {
            plan: "Filling in the dates and costs",
            result: "Filled in the dates and costs",
            ms: 2200,
          },
        ],
        text: "The draft is ready. I’ve left the purpose of the trip empty, so please add that before you send it to your manager.",
        file: { name: "Travel request Leeds.docx", bytes: 38_000 },
      },
      "What would a day trip cost?": {
        text: "A day trip costs **about £150**, which saves £110. You do have a visit at 10 am on the second day, though, so you’d have to agree another time with them first.",
      },
      "Which customers are still waiting for a reply?": {
        thoughts:
          "I’ll compare this week’s mail with what has already been answered, then read what is left to see how urgent it is. If someone asks about a delivery date, I should check the warehouse schedule before I suggest an answer.",
        steps: [
          {
            plan: "Going through this week’s mail",
            result: "Went through this week’s 46 emails",
            ms: 1700,
          },
          {
            plan: "Comparing it with what has been answered",
            result: "Three emails are still unanswered",
            ms: 1500,
          },
          {
            plan: "Checking the warehouse schedule",
            result: "Delivery on 15 January is possible",
            detail:
              "Nothing else goes out that day, and there is enough stock.",
            ms: 1200,
          },
        ],
        text: "Three customers are still waiting.\n\n- **Maya Reed** asks whether her delivery can move to 15 January. She wrote on Monday.\n- **Owen Clarke** needs a new copy of his invoice. He wrote on Tuesday.\n- **Ines Duarte** is waiting for a quote for 20 more units. She wrote yesterday.\n\nMaya’s is the most urgent. Delivery on 15 January is possible, so I’ve written a reply that confirms it.",
        approval: {
          request: "Shall I send the reply to Maya Reed?",
          facts: [
            ["To", "Maya Reed"],
            ["Subject", "Your new delivery date"],
            ["Message", "We are happy to deliver on 15 January."],
          ],
          allow: "Send",
          refuse: "Don’t send",
          allowed: "Reply sent",
          refused: "Reply not sent",
          then: {
            text: "Maya has her reply, and the new date is in the warehouse schedule.\n\nThe other two need an invoice and a quote. Which one shall I do first?",
            next: [
              "Make a new copy of Owen’s invoice",
              "Prepare the quote for Ines",
            ],
          },
          instead: {
            text: "The reply is in your drafts. Tell me which part you’d like to change.",
          },
        },
      },
      "Make a new copy of Owen’s invoice": {
        text: "Here is November’s invoice again, with the same number and today’s date. Please look it over before you send it.",
        file: { name: "Invoice Owen Clarke November.pdf", bytes: 126_000 },
      },
      "Prepare the quote for Ines": {
        text: "The quote for 20 units uses the same price as last time. It comes to **£1,960** and is valid for 30 days.",
        file: { name: "Quote Ines Duarte 20 units.pdf", bytes: 118_000 },
      },
      "Is there a meeting room free on Friday afternoon?": {
        text: "Two rooms are free on Friday afternoon.\n\n- **The room on the second floor** is free from 2 to 4 pm and seats 8.\n- **The room on the fourth floor** is free from 3 to 6 pm and seats 20.\n\nI need to know two things before I book one. If nothing here fits, just write what you need in the box below.",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "Which room would you like?",
              kind: "single",
              options: [
                {
                  value: "small",
                  label: "The room on the second floor",
                  note: "Seats 8",
                },
                {
                  value: "large",
                  label: "The room on the fourth floor",
                  note: "Seats 20",
                },
              ],
            },
            {
              id: "time",
              question: "When do you need it?",
              note: "Both rooms are free from 3 to 4 pm.",
              kind: "single",
              options: [
                { value: "15:00", label: "At 3 pm for half an hour" },
                { value: "15:00-16:00", label: "At 3 pm for an hour" },
              ],
            },
          ],
          then: {
            text: "The room is booked and in your calendar. Once you know who is coming, write their names here and I’ll send the invitations.",
          },
        },
      },
    },
    withFiles: {
      text: "This is a sample screen, so your files haven’t been read. Neither they nor what you typed has been sent anywhere.",
      next: [
        "Estimate the cost of next week’s trip to Leeds",
        "Is there a meeting room free on Friday afternoon?",
      ],
    },
    unknown: {
      text: "This is a sample screen, so I can only answer the questions it was made for. What you typed hasn’t been sent anywhere.\n\nPick one of the questions below to see how an agent looks things up and answers.",
      next: [
        "Estimate the cost of next week’s trip to Leeds",
        "Is there a meeting room free on Friday afternoon?",
      ],
    },
    heeded: {
      text: "I’ve taken your message as the answer to my question.\n\nThis is a sample screen, so the conversation has no prepared reply from here. A real agent would now change its plan to match what you said.",
    },
    saved: [
      {
        id: "holiday",
        title: "Holiday notice",
        when: "today",
        turns: [
          {
            question:
              "Please get everything ready to tell our customers about the holiday closure.",
            files: [{ name: "Customer list December.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "Took the 42 recipients from the list",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "Corrected three contacts who have changed",
                  detail: "The new addresses come from the handover notes.",
                  ms: 9000,
                },
                { plan: "", result: "Wrote the notice", ms: 7000 },
              ],
              text: "There are 42 customers on the list. The notice says you are closed **from 29 December to 4 January** and gives a number for anything urgent.\n\nThree customers have a new contact this year, so theirs goes to the new person.[1]",
              sources: [
                {
                  title: "Customer handover notes",
                  place: "Sales shared folder",
                  excerpt:
                    "Three customers have new contacts. Their details are in the table below.",
                },
              ],
              approval: {
                request: "Shall I send the holiday notice to all 42 customers?",
                facts: [
                  ["To", "The contacts of 42 customers"],
                  ["Subject", "Our opening hours over the holidays"],
                  ["When", "Today at 3 pm"],
                ],
                allow: "Send",
                refuse: "Don’t send",
                allowed: "Scheduled for 3 pm",
                refused: "Not sent",
                then: {
                  text: "It goes out to all 42 customers at 3 pm. If any address bounces, I’ll tell you here.",
                },
                instead: {
                  text: "Nothing has been sent. The text and the list are still here, so tell me what you’d like to change.",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "Comparing maintenance quotes",
        when: "yesterday",
        turns: [
          {
            question:
              "We’ve received three quotes for maintenance. Which one should we take?",
            files: [
              { name: "Maintenance quote 01.pdf", bytes: 212_000 },
              { name: "Maintenance quote 02.pdf", bytes: 187_000 },
              { name: "Maintenance quote 03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                { plan: "", result: "Read all three quotes", ms: 8000 },
                {
                  plan: "",
                  result: "Compared them for the same hours and services",
                  detail: "Only the third quote charges for parts separately.",
                  ms: 11_000,
                },
              ],
              text: "I’d take **the second quote**. It costs £5,400 a year and includes night calls and parts.[2]\n\n- The first is the cheapest at £4,800, but night calls are extra.[1]\n- The third costs £5,100, and parts are extra.[3]\n\nYou had four night calls last year. With the first quote each would cost about £300, which makes it dearer than the second overall.",
              sources: [
                {
                  title: "Maintenance quote 01.pdf",
                  place: "A file you attached",
                },
                {
                  title: "Maintenance quote 02.pdf",
                  place: "A file you attached",
                },
                {
                  title: "Maintenance quote 03.pdf",
                  place: "A file you attached",
                },
              ],
              file: { name: "Maintenance comparison.xlsx", bytes: 46_000 },
            },
            checkpoint: "After comparing the three quotes",
          },
          {
            question: "What if we only have half as many night calls?",
            answer: {
              text: "With two calls, the first quote comes to about £5,400, the same as the second. The second still has one advantage: its price stays the same however often you call, which makes it easier to budget for.",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "Two people joining in January",
        when: "yesterday",
        turns: [
          {
            question:
              "Two people are joining us in January. What do I have to prepare before their first day?",
            answer: {
              text: "Their first day is 5 January. This order leaves you enough time.[1]\n\n- **Before the holidays**, request two laptops and two door passes.\n- **By 4 January**, arrange their desks and phones.\n- **On the first morning**, go through the paperwork and show them around.\n\nLaptops take five working days to arrive, so please send that request today.",
              sources: [
                {
                  title: "Welcoming new colleagues",
                  place: "HR shared folder",
                  excerpt:
                    "Request laptops at least five working days before the first day.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "Limit for hotels",
        when: "earlier",
        turns: [
          {
            question: "Is there a limit for hotels when I travel?",
            before: {
              question: "What are the rules for travel costs?",
              answer: {
                text: "Travel and hotels are paid back at cost, and there’s an allowance of £20 a day. Tell me which part you’d like to know more about.",
              },
            },
            answer: {
              text: "Yes, **£110 a night**. If it will cost more, ask your manager to approve it before you leave.[1]",
              sources: [
                {
                  title: "Travel policy",
                  place: "Section 4, accommodation",
                  excerpt: "Hotels are reimbursed at cost, up to £110 a night.",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "Orders every morning",
      questions: [
        "How did yesterday’s orders go?",
        "What did we get in orders yesterday?",
        "How many orders came in, and is there anything I should know?",
      ],
      report: (orders, more) =>
        `There were **${orders} orders**, ${more === 0 ? "the same as on the working day before" : more > 0 ? `${more} more than on the working day before` : `${-more} fewer than on the working day before`}.`,
      remarks: [
        "Shipping is on schedule, and nothing was urgent.",
        "One product is short in stock. The warehouse is checking when more arrives, and I’ll let you know as soon as it does.",
        "Two customers would like to change their quantities.\n\n- **The first** goes from 30 to 50 units. There is enough stock.\n- **The second** goes from 10 to 8 units. It hasn’t been shipped yet.\n\nIf someone calls them this morning, both can still go out today.",
        "A large order came in during the afternoon, so packing will take until late this morning. Delivery times stay the same.",
        "Three orders came from new customers. Once someone is responsible for them, a short thank-you email would be a nice touch.",
      ],
    },
  },
});
