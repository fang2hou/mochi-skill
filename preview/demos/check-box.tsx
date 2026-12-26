import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チェックボックス", zh: "复选框", en: "Checkbox" },
  group: "inputs",
  order: 10,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    checked: "選択済み",
    mixed: "一部を選択",
    withDescription: "説明を添える",
    disabledText: "無効な項目",
    statesNote: "チェックは線を描くように現れ、外すと薄れて消えます。",
    invalid: "エラー",
    disabled: "無効",
    choose: "選択する",
    all: "すべて選択",
    agree: "同意する",
    withText: "文字と一緒に",
    withTextNote: "文字をクリックしても切り替わります。",
    before: "会議の前に知らせる",
    beforeNote: "開始の10分前に、メールとアプリの両方へ届きます",
    others: "参加者にも知らせる",
    keep: "録音を保存する",
    scene: "書き出す内容",
    sceneNote: "先頭の行がすべてをまとめて表します。",
    contents: "書き出す内容",
    points: "要点",
    page1: "1ページ",
    decisions: "決定事項と宿題",
    page2: "2ページ",
    transcript: "文字起こし",
    page24: "24ページ",
  },
  zh: {
    basic: "基本用法",
    checked: "已选中",
    mixed: "部分选中",
    withDescription: "带说明",
    disabledText: "禁用的选项",
    statesNote: "勾是一笔画出来的，取消时淡出。",
    invalid: "出错",
    disabled: "禁用",
    choose: "选择",
    all: "全选",
    agree: "同意",
    withText: "带文字",
    withTextNote: "点文字也有效。",
    before: "会议开始前提醒我",
    beforeNote: "开始前 10 分钟，通过邮件和应用提醒",
    others: "也提醒参会者",
    keep: "保存录音",
    scene: "导出内容",
    sceneNote: "第一行代表全部。",
    contents: "导出的内容",
    points: "要点",
    page1: "1 页",
    decisions: "决定与待办",
    page2: "2 页",
    transcript: "逐字记录",
    page24: "24 页",
  },
  en: {
    basic: "Basic",
    checked: "Checked",
    mixed: "Indeterminate",
    withDescription: "With a description",
    disabledText: "A disabled choice",
    statesNote: "The check is drawn, and fades when you clear it.",
    invalid: "Invalid",
    disabled: "Disabled",
    choose: "Select",
    all: "Select all",
    agree: "Agree",
    withText: "With text",
    withTextNote: "The text works as well as the box.",
    before: "Remind me before the meeting",
    beforeNote: "Ten minutes ahead, by email and in the app",
    others: "Remind everyone invited",
    keep: "Keep the recording",
    scene: "What to export",
    sceneNote: "The first row stands for all of them.",
    contents: "What to export",
    points: "Key points",
    page1: "1 page",
    decisions: "Decisions and follow-ups",
    page2: "2 pages",
    transcript: "Transcript",
    page24: "24 pages",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <CheckBox label={t.choose} />;
}

function Checked() {
  const t = useTexts(texts);
  return <CheckBox label={t.choose} defaultChecked />;
}

function Indeterminate() {
  const t = useTexts(texts);
  return <CheckBox label={t.all} indeterminate />;
}

function Invalid() {
  const t = useTexts(texts);
  return <CheckBox label={t.agree} data-invalid="" />;
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <CheckBox label={t.choose} disabled />
      <CheckBox label={t.choose} disabled defaultChecked />
      <CheckBox label={t.all} disabled indeterminate />
    </div>
  );
}

function WithText() {
  const t = useTexts(texts);
  return <Choice control={<CheckBox defaultChecked />}>{t.before}</Choice>;
}

function WithDescription() {
  const t = useTexts(texts);
  return (
    <Choice control={<CheckBox />} description={t.beforeNote}>
      {t.others}
    </Choice>
  );
}

function DisabledWithText() {
  const t = useTexts(texts);
  return <Choice control={<CheckBox disabled />}>{t.keep}</Choice>;
}

function ExportContents() {
  const t = useTexts(texts);
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckBoxGroup
      aria-label={t.contents}
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <Choice control={<CheckBox parent />}>
        <strong>{t.all}</strong>
      </Choice>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <Choice
          control={<CheckBox name="summary" value="summary" />}
          description={t.page1}
        >
          {t.points}
        </Choice>
        <Choice
          control={<CheckBox name="decisions" value="decisions" />}
          description={t.page2}
        >
          {t.decisions}
        </Choice>
        <Choice
          control={<CheckBox name="transcript" value="transcript" />}
          description={t.page24}
        >
          {t.transcript}
        </Choice>
      </div>
    </CheckBoxGroup>
  );
}

export default function CheckBoxDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.statesNote} of={Basic} />
      <Example title={t.checked} of={Checked} />
      <Example title={t.mixed} of={Indeterminate} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.withText} note={t.withTextNote} of={WithText} />
      <Example title={t.withDescription} of={WithDescription} />
      <Example title={t.disabledText} of={DisabledWithText} />
      <Example title={t.scene} note={t.sceneNote} of={ExportContents} />
    </Examples>
  );
}
