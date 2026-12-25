import { Button } from "../../registry/ui/button";
import { Separator } from "../../registry/ui/separator";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./separator.css";

export const meta: DemoMeta = { title: "分隔线", group: "展示", order: 9 };

export default function SeparatorDemo() {
  return (
    <>
      <DemoSection title="方向" note="orientation">
        <Separator />
        <div className="pv-separator-row">
          <span>12件</span>
          <Separator orientation="vertical" />
          <span>更新 14:32</span>
          <Separator orientation="vertical" />
          <span>高橋 健</span>
        </div>
      </DemoSection>
      <DemoSection title="带文字" note="children">
        <Separator>12月7日</Separator>
      </DemoSection>
      <DemoSection title="场景" note="两种登录方式之间">
        <div className="pv-separator-scene">
          <Button tone="primary">メールアドレスでログイン</Button>
          <Separator>または</Separator>
          <Button tone="ghost">社内アカウントでログイン</Button>
        </div>
      </DemoSection>
    </>
  );
}
