import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "../../registry/ui/tool-call";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { Replay, useStage } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "ツールの利用", zh: "工具调用", en: "Tool call" },
  group: "agents",
  order: 9,
};

interface ToolTexts {
  readonly states: string;
  readonly statesNote: string;
  readonly running: string;
  readonly done: string;
  readonly failed: string;
  readonly scene: string;
  readonly sceneNote: string;
  readonly looking: string;
  readonly looked: string;
  readonly calendar: readonly (readonly [string, string])[];
  readonly free: string;
  readonly contacts: string;
  readonly person: readonly (readonly [string, string])[];
  readonly found: string;
  readonly mail: string;
  readonly mailTo: readonly (readonly [string, string])[];
  readonly refused: string;
}

const texts = defineTexts<ToolTexts>({
  ja: {
    states: "状態",
    statesNote: "押すと、渡した内容と返ってきた結果を確かめられます。",
    running: "実行中",
    done: "完了",
    failed: "失敗",
    scene: "呼び出しから結果まで",
    sceneNote:
      "すぐに終わる作業なので、自分からは開きません。失敗したときだけ、理由を開いて見せます。",
    looking: "来週の会議室の空きを調べています",
    looked: "来週の会議室の空きを調べました",
    calendar: [
      ["期間", "1月5日（月）から9日（金）"],
      ["人数", "8人以上"],
      ["時間帯", "13:00から17:00"],
    ],
    free: "大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。",
    contacts: "取引先の連絡先を顧客台帳で調べました",
    person: [
      ["会社名", "みなと工業"],
      ["部署", "購買部"],
    ],
    found:
      "購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。",
    mail: "中井さんにメールを送れませんでした",
    mailTo: [
      ["宛先", "みなと工業 購買部 中井様"],
      ["件名", "お見積もりの有効期限について"],
    ],
    refused:
      "添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。",
  },
  zh: {
    states: "状态",
    statesNote: "点开可以看到传入的内容和返回的结果。",
    running: "进行中",
    done: "已完成",
    failed: "失败",
    scene: "从调用到得到结果",
    sceneNote:
      "这类操作很快就结束，所以不会自动展开；只有失败时才会展开说明原因。",
    looking: "正在查询下周会议室的空闲时间",
    looked: "查好了下周会议室的空闲时间",
    calendar: [
      ["日期", "1月5日（周一）至9日（周五）"],
      ["人数", "8 人以上"],
      ["时段", "13:00 到 17:00"],
    ],
    free: "大会议室周三 13 点到 17 点空着，其他会议室都坐不下。",
    contacts: "在客户档案里查到了联系人",
    person: [
      ["公司", "海港工业"],
      ["部门", "采购部"],
    ],
    found: "采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。",
    mail: "给周敏的邮件没能发出去",
    mailTo: [
      ["收件人", "海港工业采购部 周敏"],
      ["主题", "关于报价的有效期"],
    ],
    refused: "附件超过 25 MB，被对方的邮件服务器拒收了。",
  },
  en: {
    states: "States",
    statesNote: "Press a line to see what it was given and what came back.",
    running: "Running",
    done: "Done",
    failed: "Failed",
    scene: "From the call to the result",
    sceneNote:
      "Work this short does not open by itself. Only when it fails does it open, to say why.",
    looking: "Checking which meeting rooms are free next week",
    looked: "Checked which meeting rooms are free next week",
    calendar: [
      ["Days", "Monday 5 to Friday 9 January"],
      ["People", "8 or more"],
      ["Time", "1 pm to 5 pm"],
    ],
    free: "The large room is free on Wednesday from one to five. The other rooms are too small.",
    contacts: "Looked up the contact in the customer records",
    person: [
      ["Company", "Harbour Works"],
      ["Department", "Purchasing"],
    ],
    found:
      "Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten.",
    mail: "Could not send the email to Helen Marsh",
    mailTo: [
      ["To", "Helen Marsh, Harbour Works"],
      ["Subject", "How long your quote is valid"],
    ],
    refused:
      "The attachment is larger than 25 MB, so their mail server did not accept it.",
  },
});

function Lookup() {
  const t = useTexts(texts);
  const stage = useStage(2, 1600);
  const [since] = useState(() => Date.now());
  const done = stage === 2;
  return (
    <ToolCall
      icon={CalendarSearch}
      state={done ? "done" : "running"}
      text={done ? t.looked : t.looking}
      since={since}
      tookMs={done ? 3200 : undefined}
      input={t.calendar}
      output={done ? t.free : undefined}
    />
  );
}

export default function ToolCallDemo() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 2000);
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["input", "output"]}
        note={t.sceneNote}
      >
        <Replay>
          <Lookup />
        </Replay>
      </DemoSection>
      <DemoSection
        title={t.states}
        props={["state", "error"]}
        note={t.statesNote}
      >
        <DemoRow label={t.running}>
          <ToolCall
            defaultOpen
            icon={CalendarSearch}
            state="running"
            text={t.looking}
            since={since}
            input={t.calendar}
          />
        </DemoRow>
        <DemoRow label={t.done}>
          <ToolCall
            icon={BookUser}
            state="done"
            text={t.contacts}
            tookMs={1400}
            input={t.person}
            output={t.found}
          />
        </DemoRow>
        <DemoRow label={t.failed}>
          <ToolCall
            icon={Mail}
            state="failed"
            text={t.mail}
            tookMs={5200}
            input={t.mailTo}
            error={t.refused}
          />
        </DemoRow>
      </DemoSection>
    </>
  );
}
