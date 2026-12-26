import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { ToolCall } from "../../registry/ui/tool-call";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ツールの利用", zh: "工具调用", en: "Tool call" },
  group: "agents",
  order: 9,
};

const texts = defineTexts({
  ja: {
    done: "完了",
    doneNote: "押すと、渡した内容と返ってきた結果を確かめられます。",
    running: "実行中",
    failed: "失敗",
    failedNote: "失敗したときだけ、自分から開いて理由を見せます。",
    simple: "1行だけ",
    scene: "呼び出しから結果まで",
    again: "もう一度見る",
    looking: "来週の会議室の空きを調べています",
    looked: "来週の会議室の空きを調べました",
    daysLabel: "期間",
    days: "1月5日（月）から9日（金）",
    peopleLabel: "人数",
    people: "8人以上",
    timeLabel: "時間帯",
    time: "13:00から17:00",
    free: "大会議室が、水曜の13時から17時まで空いています。ほかの部屋は定員が足りません。",
    contacts: "取引先の連絡先を顧客台帳で調べました",
    companyLabel: "会社名",
    company: "みなと工業",
    departmentLabel: "部署",
    department: "購買部",
    found:
      "購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。",
    mail: "中井さんにメールを送れませんでした",
    toLabel: "宛先",
    to: "みなと工業 購買部 中井様",
    subjectLabel: "件名",
    subject: "お見積もりの有効期限について",
    refused:
      "添付ファイルが25MBを超えているため、相手のサーバーに受け取ってもらえませんでした。",
  },
  zh: {
    done: "已完成",
    doneNote: "点开可以看到传入的内容和返回的结果。",
    running: "进行中",
    failed: "失败",
    failedNote: "只有失败时才会自动展开说明原因。",
    simple: "只有一行",
    scene: "从调用到得到结果",
    again: "再看一遍",
    looking: "正在查询下周会议室的空闲时间",
    looked: "查好了下周会议室的空闲时间",
    daysLabel: "日期",
    days: "1月5日（周一）至9日（周五）",
    peopleLabel: "人数",
    people: "8 人以上",
    timeLabel: "时段",
    time: "13:00 到 17:00",
    free: "大会议室周三 13 点到 17 点空着，其他会议室都坐不下。",
    contacts: "在客户档案里查到了联系人",
    companyLabel: "公司",
    company: "海港工业",
    departmentLabel: "部门",
    department: "采购部",
    found: "采购部的联系人是周敏，工作日上午 10 点以后打电话比较容易找到她。",
    mail: "给周敏的邮件没能发出去",
    toLabel: "收件人",
    to: "海港工业采购部 周敏",
    subjectLabel: "主题",
    subject: "关于报价的有效期",
    refused: "附件超过 25 MB，被对方的邮件服务器拒收了。",
  },
  en: {
    done: "Done",
    doneNote: "Press the line to see what it was given and what came back.",
    running: "Running",
    failed: "Failed",
    failedNote: "Only when it fails does it open by itself, to say why.",
    simple: "The line alone",
    scene: "From the call to the result",
    again: "Play again",
    looking: "Checking which meeting rooms are free next week",
    looked: "Checked which meeting rooms are free next week",
    daysLabel: "Days",
    days: "Monday 5 to Friday 9 January",
    peopleLabel: "People",
    people: "8 or more",
    timeLabel: "Time",
    time: "1 pm to 5 pm",
    free: "The large room is free on Wednesday from one to five. The other rooms are too small.",
    contacts: "Looked up the contact in the customer records",
    companyLabel: "Company",
    company: "Harbour Works",
    departmentLabel: "Department",
    department: "Purchasing",
    found:
      "Your contact in purchasing is Helen Marsh. She is easiest to reach by phone after ten.",
    mail: "Could not send the email to Helen Marsh",
    toLabel: "To",
    to: "Helen Marsh, Harbour Works",
    subjectLabel: "Subject",
    subject: "How long your quote is valid",
    refused:
      "The attachment is larger than 25 MB, so their mail server did not accept it.",
  },
});

function Done() {
  const t = useTexts(texts);
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text={t.contacts}
      tookMs={1400}
      input={[
        [t.companyLabel, t.company],
        [t.departmentLabel, t.department],
      ]}
      output={t.found}
      style={{ width: 560 }}
    />
  );
}

function LineAlone() {
  const t = useTexts(texts);
  return <ToolCall state="done" text={t.looked} tookMs={3200} />;
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text={t.looking}
      since={since}
      input={[
        [t.daysLabel, t.days],
        [t.peopleLabel, t.people],
        [t.timeLabel, t.time],
      ]}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text={t.mail}
      tookMs={5200}
      input={[
        [t.toLabel, t.to],
        [t.subjectLabel, t.subject],
      ]}
      error={t.refused}
      style={{ width: 560 }}
    />
  );
}

function Lookup() {
  const t = useTexts(texts);
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        {t.again}
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={done ? t.looked : t.looking}
        since={since}
        tookMs={done ? 3200 : undefined}
        input={[
          [t.daysLabel, t.days],
          [t.peopleLabel, t.people],
          [t.timeLabel, t.time],
        ]}
        output={done ? t.free : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}

export default function ToolCallDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.done} note={t.doneNote} of={Done} />
      <Example title={t.simple} of={LineAlone} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} note={t.failedNote} of={Failed} />
      <Example title={t.scene} of={Lookup} />
    </Examples>
  );
}
