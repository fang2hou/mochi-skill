import { Choice } from "../../registry/ui/choice";
import { Switch } from "../../registry/ui/switch";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./switch.css";

export const meta: DemoMeta = { title: "开关", group: "输入", order: 12 };

export default function SwitchDemo() {
  return (
    <>
      <DemoSection title="尺寸与状态" note="按住时滑块先伸长">
        <DemoRow label="regular">
          <Switch label="通知" />
          <Switch label="通知" defaultChecked />
        </DemoRow>
        <DemoRow label="small">
          <Switch label="通知" size="small" />
          <Switch label="通知" size="small" defaultChecked />
        </DemoRow>
        <DemoRow label="禁用">
          <Switch label="通知" disabled />
          <Switch label="通知" disabled defaultChecked />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景：设置">
        <div className="pv-switch-scene">
          <Choice
            controlAtEnd
            control={<Switch defaultChecked />}
            description="話した内容をその場で文字にします"
          >
            文字起こし
          </Choice>
          <Choice
            controlAtEnd
            control={<Switch />}
            description="終わったあとに要点をまとめて届けます"
          >
            要約メール
          </Choice>
          <Choice
            controlAtEnd
            control={<Switch disabled />}
            description="管理者が許可すると使えます"
          >
            外部との共有
          </Choice>
        </div>
      </DemoSection>
    </>
  );
}
