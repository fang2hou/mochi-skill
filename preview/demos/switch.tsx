import { useState } from "react";
import { Choice } from "../../registry/ui/choice";
import { Switch } from "../../registry/ui/switch";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スイッチ", zh: "开关", en: "Switch" },
  group: "inputs",
  order: 12,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    sizeTitle: "サイズ",
    readOnly: "読み取り専用",
    withText: "文を添える",
    sizes: "サイズと状態",
    sizesNote: "押しているあいだ、つまみが先に伸びます。",
    notices: "通知",
    disabled: "無効",
    scene: "会議の設定",
    transcript: "文字起こし",
    transcriptNote: "話した内容をその場で文字にします",
    mail: "要約メール",
    mailNote: "終わったあとに要点をまとめて届けます",
    share: "外部との共有",
    shareNote: "管理者が許可すると使えます",
  },
  zh: {
    basic: "基本用法",
    sizeTitle: "尺寸",
    readOnly: "只读",
    withText: "带文字",
    sizes: "尺寸与状态",
    sizesNote: "按住时滑块先伸长。",
    notices: "通知",
    disabled: "禁用",
    scene: "会议设置",
    transcript: "实时转写",
    transcriptNote: "把说的话当场转成文字",
    mail: "摘要邮件",
    mailNote: "会后把要点整理好发给你",
    share: "对外共享",
    shareNote: "管理员允许后可用",
  },
  en: {
    basic: "Basic",
    sizeTitle: "Sizes",
    readOnly: "Read only",
    withText: "With text",
    sizes: "Sizes and states",
    sizesNote: "While you press, the knob stretches first.",
    notices: "Notifications",
    disabled: "Disabled",
    scene: "Meeting settings",
    transcript: "Live transcript",
    transcriptNote: "Turns speech into text as you talk",
    mail: "Summary by email",
    mailNote: "Sends the key points when the meeting ends",
    share: "Sharing outside",
    shareNote: "Available once an admin allows it",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [on, setOn] = useState(true);
  return <Switch label={t.notices} checked={on} onCheckedChange={setOn} />;
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Switch label={t.notices} size="regular" defaultChecked />
      <Switch label={t.notices} size="small" defaultChecked />
    </Variants>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label={t.notices} disabled />
      <Switch label={t.notices} disabled defaultChecked />
    </div>
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return <Switch label={t.notices} readOnly defaultChecked />;
}

function WithText() {
  const t = useTexts(texts);
  return (
    <Choice control={<Switch />} description={t.mailNote}>
      {t.mail}
    </Choice>
  );
}

function MeetingSettings() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <Choice
        controlAtEnd
        control={<Switch defaultChecked />}
        description={t.transcriptNote}
      >
        {t.transcript}
      </Choice>
      <Choice controlAtEnd control={<Switch />} description={t.mailNote}>
        {t.mail}
      </Choice>
      <Choice
        controlAtEnd
        control={<Switch disabled />}
        description={t.shareNote}
      >
        {t.share}
      </Choice>
    </div>
  );
}

export default function SwitchDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizeTitle} note={t.sizesNote} of={Sizes} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.withText} of={WithText} />
      <Example title={t.scene} of={MeetingSettings} />
    </Examples>
  );
}
