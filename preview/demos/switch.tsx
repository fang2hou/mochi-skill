import { Choice } from "../../registry/ui/choice";
import { Switch } from "../../registry/ui/switch";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./switch.css";

export const meta: DemoMeta = {
  title: { ja: "スイッチ", zh: "开关", en: "Switch" },
  group: "inputs",
  order: 12,
};

const texts = defineTexts({
  ja: {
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

export default function SwitchDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.sizes} note={t.sizesNote}>
        <DemoRow name="regular">
          <Switch label={t.notices} />
          <Switch label={t.notices} defaultChecked />
        </DemoRow>
        <DemoRow name="small">
          <Switch label={t.notices} size="small" />
          <Switch label={t.notices} size="small" defaultChecked />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <Switch label={t.notices} disabled />
          <Switch label={t.notices} disabled defaultChecked />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene}>
        <div className="pv-switch-scene">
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
      </DemoSection>
    </>
  );
}
