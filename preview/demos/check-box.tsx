import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./check-box.css";

export const meta: DemoMeta = {
  title: { ja: "チェックボックス", zh: "复选框", en: "Checkbox" },
  group: "inputs",
  order: 10,
};

const texts = defineTexts({
  ja: {
    states: "状態",
    statesNote: "チェックは線を描くように現れ、外すと薄れて消えます。",
    plainState: "通常",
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
    states: "状态",
    statesNote: "勾是一笔画出来的，取消时淡出。",
    plainState: "平常",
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
    states: "States",
    statesNote: "The check is drawn, and fades when you clear it.",
    plainState: "Normal",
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

export default function CheckBoxDemo() {
  const t = useTexts(texts);
  const parts = [
    { id: "summary", name: t.points, note: t.page1 },
    { id: "decisions", name: t.decisions, note: t.page2 },
    { id: "transcript", name: t.transcript, note: t.page24 },
  ];
  const ids = parts.map(({ id }) => id);
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <>
      <DemoSection title={t.states} note={t.statesNote}>
        <DemoRow label={t.plainState}>
          <CheckBox label={t.choose} />
          <CheckBox label={t.choose} defaultChecked />
          <CheckBox label={t.all} indeterminate />
        </DemoRow>
        <DemoRow label={t.invalid}>
          <CheckBox label={t.agree} data-invalid="" />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <CheckBox label={t.choose} disabled />
          <CheckBox label={t.choose} disabled defaultChecked />
          <CheckBox label={t.all} disabled indeterminate />
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.withText} note={t.withTextNote}>
        <Choice control={<CheckBox defaultChecked />}>{t.before}</Choice>
        <Choice control={<CheckBox />} description={t.beforeNote}>
          {t.others}
        </Choice>
        <Choice control={<CheckBox disabled />}>{t.keep}</Choice>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <CheckBoxGroup
          className="pv-check-box-scene"
          aria-label={t.contents}
          value={chosen}
          onValueChange={setChosen}
          allValues={ids}
        >
          <Choice control={<CheckBox parent />}>
            <strong>{t.all}</strong>
          </Choice>
          {parts.map(({ id, name, note }) => (
            <Choice
              key={id}
              className="pv-check-box-scene__part"
              control={<CheckBox name={id} value={id} />}
              description={note}
            >
              {name}
            </Choice>
          ))}
        </CheckBoxGroup>
      </DemoSection>
    </>
  );
}
