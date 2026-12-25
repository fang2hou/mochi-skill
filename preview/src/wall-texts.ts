import type { Source } from "../../registry/ui/source";
import { defineTexts } from "./language";

export type Status = "waiting" | "approved" | "returned";

export type Role = "admin" | "editor" | "viewer";

export interface Person {
  readonly name: string;
  readonly team: string;
}

export interface Claim {
  readonly title: string;
  readonly person: string;
  readonly amount: number;
}

export interface Answer {
  readonly text: string;
  readonly source: number;
}

export interface WorkStep {
  readonly plan: string;
  readonly result: string;
  readonly detail?: string;
}

export const wallTexts = defineTexts({
  ja: {
    basics: "基本の部品",
    save: "保存",
    saving: "保存中",
    saved: "保存しました",
    cancel: "キャンセル",
    remove: "削除",
    removeTitle: "入力した内容を削除しますか？",
    removeText: "削除した内容は元に戻せません。",
    removeIt: "削除する",
    mail: "メールアドレス",
    message: "お問い合わせ内容",
    messageHint: "ご用件をお書きください",
    team: "部署",
    teams: ["営業部", "経理部", "総務部", "開発部"] as readonly string[],
    show: "表示項目",
    columns: ["担当者", "期限", "優先度"] as readonly string[],
    period: "期間",
    periods: ["日", "週", "月"] as readonly string[],
    badges: ["完了", "対応中", "未着手"] as readonly string[],
    checkBox: "チェックボックス",
    radios: "ラジオボタン",
    switch: "スイッチ",

    chat: "社内文書への質問",
    example: "デモ",
    question: "保守契約を更新しない場合、いつまでに連絡が必要ですか？",
    answers: [
      {
        text: "更新日の60日前までに、書面で連絡する必要があります。",
        source: 1,
      },
      { text: "期限を過ぎると、同じ条件で1年間更新されます。", source: 2 },
    ] as readonly Answer[],
    sources: [
      {
        title: "保守契約書",
        place: "第8条 契約期間",
        excerpt:
          "契約を更新しない場合は、更新日の60日前までに書面で相手方に通知するものとする。",
      },
      {
        title: "契約管理の手引き",
        place: "12ページ",
        excerpt:
          "期限までに通知がないときは、同じ条件でさらに1年間更新される。",
      },
    ] as readonly Source[],
    draft: "更新しないことを伝える文面も書いてください。",
    reply:
      "次の文面でいかがでしょうか。「保守契約につきまして、次回の更新は行わず、契約期間の満了をもって終了いたします。」送付先は契約書の最終ページに記載されています。",
    unknown:
      "これは画面の見本なので、用意した質問にしかお答えできません。入力した内容は、どこにも送信されていません。",
    attach: "ファイルを添付",
    scope: "検索範囲",
    scopes: ["契約書", "社内規程", "議事録"] as readonly string[],

    run: "見積書の作成",
    steps: [
      {
        plan: "問い合わせの内容を確認します",
        result: "数量は200個、納期は月末です",
      },
      {
        plan: "条件の近い見積を探します",
        result: "条件の近い見積が3件ありました",
        detail: "どれも同じ部品で、数量は150個から300個です。",
      },
      {
        plan: "最新の単価を確認します",
        result: "値上げ後の単価を使いました",
        detail: "10月の改定で、1個980円になっています。",
      },
      { plan: "見積書を作成します", result: "見積書を作成しました" },
      { plan: "金額を検算します", result: "金額に誤りはありませんでした" },
    ] as readonly WorkStep[],
    quote: "見積書.pdf",
    writingQuote: "作成中",
    runAgain: "もう一度実行",

    approval: "見積アシスタント",
    approvalState: {
      open: "承認待ち",
      allowed: "送信済み",
      refused: "取りやめ",
    },
    ask: "見積書をメールで送信してもよろしいですか？",
    mailFacts: [
      ["宛先", "中村 真由 様"],
      ["件名", "お見積書の送付"],
      ["添付", "見積書.pdf"],
      ["合計", "¥215,600（税込）"],
    ] as readonly (readonly [string, string])[],
    allow: "送信を許可",
    refuse: "許可しない",
    instead: "例：送信は明日にしてください",
    allowed: "メールを送信しました",
    refused: "送信を取りやめました",

    create: "エージェントを作成",
    agentName: "名前",
    agentNameValue: "見積アシスタント",
    instructions: "指示",
    instructionsValue:
      "問い合わせの内容を読み、過去の見積と単価表をもとに見積書を作成してください。有効期限は30日とします。送信する前に、必ず担当者の確認を取ってください。",
    toolbox: "使えるツール",
    toolNames: [
      "社内文書の検索",
      "見積書の作成",
      "メールの送信",
      "予定表の確認",
    ] as readonly string[],
    createIt: "作成する",
    creating: "作成中",
    created: "作成しました",

    claims: "経費の申請",
    claimList: [
      { title: "出張の交通費", person: "鈴木 健", amount: 48200 },
      { title: "展示会の備品", person: "伊藤 結衣", amount: 126500 },
      { title: "研修の受講料", person: "田中 葵", amount: 33000 },
      { title: "取引先との会食", person: "渡辺 陸", amount: 21780 },
    ] as readonly Claim[],
    content: "内容",
    state: "状況",
    amount: "金額",
    status: { waiting: "確認待ち", approved: "承認済み", returned: "差し戻し" },
    money: (value: number) => `¥${value.toLocaleString("ja")}`,
    chooseAll: "確認待ちの申請をすべて選択",
    choose: (title: string) => `「${title}」を選択`,
    chosen: (count: number) => `${count}件を選択中`,
    approve: "承認する",
    approving: "承認中",
    approved: "承認しました",

    enquiries: "問い合わせ件数",
    enquiriesOf: (count: string) => `${count}件`,
    unit: "件",
    change: "前月比 12%増",
    byMonth: "月別",
    byTeam: "部署別",
    enquiryTeams: ["営業", "サポート", "経理", "総務"] as readonly string[],
    view: "集計の単位",
    byAgent: "エージェントが回答",
    byPerson: "担当者が回答",

    members: "メンバー",
    invite: "招待",
    inviting: "送信中",
    invited: "招待を送りました",
    inviteMail: "招待する人のメールアドレス",
    pending: "招待中",
    roleOf: (name: string) => `${name}の権限`,
    roles: { admin: "管理者", editor: "編集者", viewer: "閲覧者" },

    settings: "通知",
    finished: "エージェントの完了を知らせる",
    asked: "承認の依頼を知らせる",
    digest: "週のまとめをメールで受け取る",
    sound: "音を鳴らす",
    volume: "音量",

    event: "年末の餅つき",
    going: (count: number) => `${count}人が参加`,
    answer: "出欠",
    yes: "行く",
    maybe: "未定",
    no: "行けない",
    you: "あなた",
    people: [
      { name: "佐藤 美咲", team: "デザイン部" },
      { name: "鈴木 健", team: "開発部" },
      { name: "田中 葵", team: "企画部" },
      { name: "高橋 蓮", team: "デザイン部" },
      { name: "伊藤 結衣", team: "広報部" },
      { name: "渡辺 陸", team: "開発部" },
      { name: "小林 楓", team: "デザイン部" },
      { name: "加藤 翼", team: "企画部" },
    ] as readonly Person[],

    skill: "エージェント用のスキル",
    request: "mochi で設定画面を作って",
    done: [
      "スイッチなど3つの部品を追加しました",
      "角の丸みをほかの画面に揃えました",
      "デザインのルールも確認済みです",
    ] as readonly string[],
  },
  zh: {
    basics: "基础组件",
    save: "保存",
    saving: "正在保存",
    saved: "已保存",
    cancel: "取消",
    remove: "删除",
    removeTitle: "要删除已填写的内容吗？",
    removeText: "删除后无法恢复。",
    removeIt: "删除",
    mail: "邮箱地址",
    message: "咨询内容",
    messageHint: "请填写您想咨询的内容",
    team: "部门",
    teams: ["销售部", "财务部", "行政部", "研发部"],
    show: "显示字段",
    columns: ["负责人", "截止日期", "优先级"],
    period: "周期",
    periods: ["日", "周", "月"],
    badges: ["已完成", "处理中", "未开始"],
    checkBox: "复选框",
    radios: "单选按钮",
    switch: "开关",

    chat: "公司文档问答",
    example: "演示",
    question: "维保合同到期后不续签的话，最晚什么时候要通知对方？",
    answers: [
      { text: "需要在到期日前 60 天，以书面形式通知对方。", source: 1 },
      { text: "逾期未通知的，合同会按原条件自动续期一年。", source: 2 },
    ],
    sources: [
      {
        title: "维保合同",
        place: "第八条 合同期限",
        excerpt: "任何一方不再续签的，应于到期日前 60 天书面通知对方。",
      },
      {
        title: "合同管理办法",
        place: "第 12 页",
        excerpt: "期限内未发出通知的，合同按原条件自动续期一年。",
      },
    ],
    draft: "再帮我写一份不续签的通知。",
    reply:
      "可以这样写：“贵我双方签订的维保合同到期后，我方不再续签，特此通知。”收件地址见合同最后一页。",
    unknown:
      "这是界面演示，只能回答事先准备好的问题。你输入的内容没有发送到任何地方。",
    attach: "添加文件",
    scope: "搜索范围",
    scopes: ["合同", "规章制度", "会议纪要"],

    run: "生成报价单",
    steps: [
      { plan: "确认询价内容", result: "数量 200 件，月底前交货" },
      {
        plan: "查找条件相近的历史报价",
        result: "找到 3 份条件相近的报价",
        detail: "都是同一种零件，数量在 150 到 300 件之间。",
      },
      {
        plan: "核对最新单价",
        result: "已采用调价后的单价",
        detail: "10 月调价后，每件 48 元。",
      },
      { plan: "生成报价单", result: "报价单已生成" },
      { plan: "复核金额", result: "金额核对无误" },
    ],
    quote: "报价单.pdf",
    writingQuote: "正在生成",
    runAgain: "重新运行",

    approval: "报价助手",
    approvalState: { open: "待批准", allowed: "已发送", refused: "已取消" },
    ask: "可以把报价单通过邮件发送给客户吗？",
    mailFacts: [
      ["收件人", "许静怡 女士"],
      ["主题", "报价单，请查收"],
      ["附件", "报价单.pdf"],
      ["合计", "¥10,848（含税）"],
    ],
    allow: "允许发送",
    refuse: "不发送",
    instead: "例如：明天再发",
    allowed: "邮件已发送",
    refused: "已取消发送",

    create: "新建智能体",
    agentName: "名称",
    agentNameValue: "报价助手",
    instructions: "指令",
    instructionsValue:
      "阅读客户的询价邮件，参考历史报价和价目表生成报价单，有效期统一为 30 天。发送之前，必须先请负责人确认。",
    toolbox: "可用工具",
    toolNames: ["搜索内部文档", "生成报价单", "发送邮件", "查看日程"],
    createIt: "创建",
    creating: "正在创建",
    created: "已创建",

    claims: "报销申请",
    claimList: [
      { title: "出差交通费", person: "陈宇", amount: 1860 },
      { title: "展会物料", person: "周可欣", amount: 6420 },
      { title: "培训费用", person: "王思远", amount: 1500 },
      { title: "客户接待", person: "吴磊", amount: 938 },
    ],
    content: "事项",
    state: "状态",
    amount: "金额",
    status: { waiting: "待审批", approved: "已通过", returned: "已退回" },
    money: (value: number) => `¥${value.toLocaleString("zh")}`,
    chooseAll: "选择所有待审批的申请",
    choose: (title: string) => `选择“${title}”`,
    chosen: (count: number) => `已选 ${count} 项`,
    approve: "通过",
    approving: "正在处理",
    approved: "已通过",

    enquiries: "咨询数量",
    enquiriesOf: (count: string) => `${count} 条`,
    unit: "条",
    change: "较上月增长 12%",
    byMonth: "按月",
    byTeam: "按部门",
    enquiryTeams: ["销售", "客服", "财务", "行政"],
    view: "统计方式",
    byAgent: "智能体回复",
    byPerson: "人工回复",

    members: "成员",
    invite: "邀请",
    inviting: "正在发送",
    invited: "邀请已发送",
    inviteMail: "受邀人的邮箱地址",
    pending: "待接受",
    roleOf: (name: string) => `${name}的权限`,
    roles: { admin: "管理员", editor: "可编辑", viewer: "仅查看" },

    settings: "通知",
    finished: "智能体完成任务后通知我",
    asked: "有审批请求时立即通知",
    digest: "每周通过邮件接收摘要",
    sound: "播放提示音",
    volume: "音量",

    event: "年末打年糕",
    going: (count: number) => `${count} 人参加`,
    answer: "是否参加",
    yes: "参加",
    maybe: "待定",
    no: "不参加",
    you: "自己",
    people: [
      { name: "林晓雯", team: "设计部" },
      { name: "陈宇", team: "研发部" },
      { name: "王思远", team: "策划部" },
      { name: "赵一帆", team: "设计部" },
      { name: "周可欣", team: "公关部" },
      { name: "吴磊", team: "研发部" },
      { name: "孙若彤", team: "设计部" },
      { name: "何嘉树", team: "策划部" },
    ],

    skill: "给智能体的技能",
    request: "用 mochi 做一个设置页面",
    done: [
      "已添加开关等 3 个组件",
      "圆角已和其他页面统一",
      "已按设计规则检查，没有问题",
    ],
  },
  en: {
    basics: "The basics",
    save: "Save",
    saving: "Saving",
    saved: "Saved",
    cancel: "Cancel",
    remove: "Delete",
    removeTitle: "Delete what you have entered?",
    removeText: "This cannot be undone.",
    removeIt: "Delete",
    mail: "Email address",
    message: "Message",
    messageHint: "How can we help?",
    team: "Team",
    teams: ["Sales", "Finance", "Operations", "Engineering"],
    show: "Columns",
    columns: ["Owner", "Due date", "Priority"],
    period: "Period",
    periods: ["Day", "Week", "Month"],
    badges: ["Done", "Active", "To do"],
    checkBox: "Check box",
    radios: "Radio buttons",
    switch: "Switch",

    chat: "Ask the company documents",
    example: "Demo",
    question: "How early must we cancel the maintenance contract?",
    answers: [
      {
        text: "You need to give written notice at least 60 days before the renewal date.",
        source: 1,
      },
      {
        text: "After that it renews for another year on the same terms.",
        source: 2,
      },
    ],
    sources: [
      {
        title: "Maintenance contract",
        place: "Section 8, Term",
        excerpt:
          "A party that does not wish to renew shall give written notice at least 60 days before the renewal date.",
      },
      {
        title: "Contract handbook",
        place: "Page 12",
        excerpt:
          "Without notice in time, the contract renews for one year on the same terms.",
      },
    ],
    draft: "Please draft the notice as well.",
    reply:
      "How about this: “We will not be renewing the maintenance contract and will let it end on its expiry date.” The address for notices is on the last page of the contract.",
    unknown:
      "This is a sample, so I can only answer the question it was made for. What you typed hasn’t been sent anywhere.",
    attach: "Attach a file",
    scope: "Search in",
    scopes: ["Contracts", "Policies", "Minutes"],

    run: "Prepare a quote",
    steps: [
      { plan: "Read the enquiry", result: "200 units, due by month end" },
      {
        plan: "Look for similar quotes",
        result: "Found three similar quotes",
        detail: "All for the same part, between 150 and 300 units.",
      },
      {
        plan: "Check the current price",
        result: "Used the new price",
        detail: "Since October it has been $9.80 a unit.",
      },
      { plan: "Write the quote", result: "The quote is written" },
      { plan: "Check the figures", result: "The figures add up" },
    ],
    quote: "Quote.pdf",
    writingQuote: "Writing",
    runAgain: "Run again",

    approval: "Quote assistant",
    approvalState: {
      open: "Needs approval",
      allowed: "Sent",
      refused: "Not sent",
    },
    ask: "May I email this quote to the customer?",
    mailFacts: [
      ["To", "Nora Whitfield"],
      ["Subject", "Your quote"],
      ["Attached", "Quote.pdf"],
      ["Total", "$1,960.00"],
    ],
    allow: "Allow",
    refuse: "Don’t send",
    instead: "For example, send it tomorrow",
    allowed: "The email has been sent",
    refused: "The email was not sent",

    create: "New agent",
    agentName: "Name",
    agentNameValue: "Quote assistant",
    instructions: "Instructions",
    instructionsValue:
      "Read each enquiry and prepare a quote from past quotes and the price list, valid for 30 days. Always ask the account owner before you send anything.",
    toolbox: "Tools it can use",
    toolNames: [
      "Search documents",
      "Create quotes",
      "Send email",
      "Check calendars",
    ],
    createIt: "Create agent",
    creating: "Creating",
    created: "Created",

    claims: "Expense claims",
    claimList: [
      { title: "Train tickets", person: "Owen Clarke", amount: 312 },
      { title: "Trade fair stand", person: "Ruth Okoye", amount: 1840 },
      { title: "Training course", person: "Ines Duarte", amount: 450 },
      { title: "Client dinner", person: "Sam Weber", amount: 186 },
    ],
    content: "Claim",
    state: "Status",
    amount: "Amount",
    status: { waiting: "Pending", approved: "Approved", returned: "Returned" },
    money: (value: number) => `$${value.toLocaleString("en")}`,
    chooseAll: "Select all pending claims",
    choose: (title: string) => `Select “${title}”`,
    chosen: (count: number) => `${count} selected`,
    approve: "Approve",
    approving: "Approving",
    approved: "Approved",

    enquiries: "Enquiries",
    enquiriesOf: (count: string) => `${count} enquiries`,
    unit: "this month",
    change: "Up 12%",
    byMonth: "By month",
    byTeam: "By team",
    enquiryTeams: ["Sales", "Support", "Finance", "Office"],
    view: "Group by",
    byAgent: "Answered by agents",
    byPerson: "By people",

    members: "Members",
    invite: "Invite",
    inviting: "Sending",
    invited: "Invitation sent",
    inviteMail: "Email address to invite",
    pending: "Invited",
    roleOf: (name: string) => `Role of ${name}`,
    roles: { admin: "Admin", editor: "Editor", viewer: "Viewer" },

    settings: "Notifications",
    finished: "Tell me when an agent finishes",
    asked: "Tell me when approval is needed",
    digest: "Send me a weekly summary",
    sound: "Play a sound",
    volume: "Volume",

    event: "Year-end mochi pounding",
    going: (count: number) => `${count} going`,
    answer: "Your answer",
    yes: "Going",
    maybe: "Maybe",
    no: "Can’t go",
    you: "You",
    people: [
      { name: "Maya Reed", team: "Design" },
      { name: "Owen Clarke", team: "Engineering" },
      { name: "Ines Duarte", team: "Product" },
      { name: "Theo Lang", team: "Design" },
      { name: "Ruth Okoye", team: "Press" },
      { name: "Sam Weber", team: "Engineering" },
      { name: "Clara Novak", team: "Design" },
      { name: "Joel Hart", team: "Product" },
    ],

    skill: "A skill for your agent",
    request: "Build a settings page with mochi",
    done: [
      "Added a switch and two more parts",
      "Matched the corners to your other pages",
      "Checked it against the design rules",
    ],
  },
});
