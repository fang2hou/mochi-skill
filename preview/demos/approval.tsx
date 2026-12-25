import { useState } from "react";
import { Approval, type Decision } from "../../registry/ui/approval";
import { Button } from "../../registry/ui/button";
import { CodeCommand } from "../../registry/ui/code-block";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "実行の許可", zh: "执行确认", en: "Approval" },
  group: "agents",
  order: 13,
};

type Facts = readonly (readonly [string, string])[];

interface ApprovalTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly instead: string;
  readonly again: string;
  readonly mail: string;
  readonly mailFacts: Facts;
  readonly always: string;
  readonly alwaysNote: string;
  readonly command: string;
  readonly consent: string;
  readonly consentNote: string;
  readonly record: string;
  readonly decided: string;
  readonly calendar: string;
  readonly calendarFacts: Facts;
  readonly share: string;
  readonly shareFacts: Facts;
  readonly folder: string;
  readonly said: string;
  readonly by: string;
}

const texts = defineTexts<ApprovalTexts>({
  ja: {
    scene: "送る前に確かめる",
    sceneNote:
      "どちらのボタンも、1回押せば決まります。希望があれば、先に書き添えられます。",
    instead: "例：今月分だけにしてください",
    again: "もう一度たずねる",
    mail: "未払いの取引先3社に、支払いのお願いをメールで送ります。",
    mailFacts: [
      ["宛先", "経理ご担当者さま 3名"],
      ["件名", "11月分のお支払いについて"],
      ["送信日時", "今日 15:00"],
    ],
    always: "今後も許可する選択肢",
    alwaysNote: "何度も行う作業では、次からたずねないように選べます。",
    command: "売上の集計を最新にするため、このコマンドを実行します。",
    consent: "「はい」か「いいえ」だけで足りるとき",
    consentNote:
      "録音への同意のように、ほかの答えがない確認では、書く欄を外します。",
    record: "この会議を録音して、議事録の作成に使います。",
    decided: "答えたあと",
    calendar: "来週の定例会議を、火曜の10時から木曜の14時に移します。",
    calendarFacts: [["参加者", "佐藤さん、中村さんほか4名"]],
    share: "見積書のフォルダを、社外の方にも見えるようにします。",
    shareFacts: [["共有先", "リンクを知っている全員"]],
    folder: "議事録を「2026年度 企画会議」のフォルダに保存します。",
    said: "社外の方には、フォルダではなく見積書のPDFを1つずつ送ってください。",
    by: "佐藤さん",
  },
  zh: {
    scene: "发送之前先确认",
    sceneNote: "两个按钮都是按一下就生效。有别的想法，可以先写在上面。",
    instead: "例如：只更新这个月的",
    again: "重新询问",
    mail: "我准备给三家逾期未付款的客户发邮件，提醒他们付款。",
    mailFacts: [
      ["收件人", "三家公司的财务联系人"],
      ["主题", "关于 11 月货款的付款提醒"],
      ["发送时间", "今天 15:00"],
    ],
    always: "提供“始终允许”",
    alwaysNote: "需要反复做的事，可以选择以后不再询问。",
    command: "为了更新销售汇总，我需要运行下面这条命令。",
    consent: "只需要回答是或否时",
    consentNote: "像同意录音这样没有其他答案的确认，可以去掉填写的地方。",
    record: "我准备给这次会议录音，用来整理会议纪要。",
    decided: "回答之后",
    calendar: "我准备把下周的例会从周二 10 点改到周四 14 点。",
    calendarFacts: [["参会人", "王建国、李思敏等 6 人"]],
    share: "我准备把报价单文件夹开放给公司以外的人查看。",
    shareFacts: [["可以查看的人", "所有拿到链接的人"]],
    folder: "我准备把会议纪要存到“2026 年企划会”文件夹。",
    said: "不要开放整个文件夹，把需要的报价单单独发给对方就好。",
    by: "王建国",
  },
  en: {
    scene: "Asking before it sends",
    sceneNote:
      "Either button decides with one press. If you want something else, write it first.",
    instead: "For example, only this month",
    again: "Ask again",
    mail: "I’d like to email three customers to remind them of an unpaid invoice.",
    mailFacts: [
      ["To", "The accounts teams of all three"],
      ["Subject", "Your invoice for November"],
      ["Send at", "Today, 15:00"],
    ],
    always: "Offering not to ask again",
    alwaysNote: "For something it does often, you can tell it to stop asking.",
    command:
      "To bring the sales summary up to date, I need to run this command.",
    consent: "When yes or no is enough",
    consentNote:
      "Some requests have no other answer, such as consent to a recording. They leave out the field.",
    record: "I’d like to record this meeting so that I can write the minutes.",
    decided: "After the answer",
    calendar:
      "I’d like to move next week’s team meeting from Tuesday at 10:00 to Thursday at 14:00.",
    calendarFacts: [["Guests", "Emma Clark, James Reed and four others"]],
    share:
      "I’d like to let people outside the company see the folder with our quotes.",
    shareFacts: [["Who can see it", "Anyone with the link"]],
    folder: "I’d like to save the minutes in the folder “Planning 2026”.",
    said: "Please send each customer their own quote as a PDF instead.",
    by: "Emma Clark",
  },
});

const refresh =
  "make sales-summary PERIOD=2026-12 REGION=all --no-print-directory";

export default function ApprovalDemo() {
  const t = useTexts(texts);
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <>
      <DemoSection title={t.scene} props={["onDecide"]} note={t.sceneNote}>
        <Approval
          key={round}
          request={t.mail}
          facts={t.mailFacts}
          decision={decision}
          onDecide={(next) => setDecision(next)}
        />
        <DemoRow>
          <Button
            tone="quiet"
            size="compact"
            disabled={decision === undefined}
            onClick={() => {
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            {t.again}
          </Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.always}
        props={["offersAlways", "insteadPlaceholder"]}
        note={t.alwaysNote}
      >
        <Approval
          request={t.command}
          offersAlways
          insteadPlaceholder={t.instead}
        >
          <CodeCommand command={refresh} />
        </Approval>
      </DemoSection>
      <DemoSection
        title={t.consent}
        props={["withoutWords"]}
        note={t.consentNote}
      >
        <Approval request={t.record} withoutWords />
      </DemoSection>
      <DemoSection title={t.decided} props={["decision", "words", "decidedBy"]}>
        <Approval
          request={t.calendar}
          facts={t.calendarFacts}
          decision="allowed"
          decidedBy={[t.by, "14:32"]}
        />
        <Approval request={t.folder} decision="always" />
        <Approval
          request={t.share}
          facts={t.shareFacts}
          decision="refused"
          words={t.said}
          decidedBy={[t.by, "14:35"]}
        />
      </DemoSection>
    </>
  );
}
