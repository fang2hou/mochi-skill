import { Button } from "../../registry/ui/button";
import { Separator } from "../../registry/ui/separator";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./separator.css";

export const meta: DemoMeta = {
  title: { ja: "区切り線", zh: "分隔线", en: "Separator" },
  group: "display",
  order: 9,
};

const texts = defineTexts({
  ja: {
    direction: "向き",
    withText: "文字入り",
    twelve: "12件",
    updated: "14:32に更新",
    name: "高橋 健",
    day: "12月7日",
    scene: "ログイン画面",
    sceneNote: "二つのログイン方法のあいだに置きます。",
    email: "メールアドレスでログイン",
    or: "または",
    company: "社内アカウントでログイン",
  },
  zh: {
    direction: "方向",
    withText: "带文字",
    twelve: "12 项",
    updated: "14:32 更新",
    name: "陈 宇",
    day: "12月7日",
    scene: "登录界面",
    sceneNote: "放在两种登录方式之间。",
    email: "用邮箱登录",
    or: "或",
    company: "用公司账号登录",
  },
  en: {
    direction: "Direction",
    withText: "With text",
    twelve: "12 items",
    updated: "Updated 14:32",
    name: "Owen Clarke",
    day: "7 December",
    scene: "Signing in",
    sceneNote: "Between two ways to sign in.",
    email: "Sign in with email",
    or: "or",
    company: "Sign in with a work account",
  },
});

export default function SeparatorDemo() {
  const t = useTexts(texts);
  return (
    <>
      <DemoSection title={t.direction} props={["orientation"]}>
        <Separator />
        <div className="pv-separator-row">
          <span>{t.twelve}</span>
          <Separator orientation="vertical" />
          <span>{t.updated}</span>
          <Separator orientation="vertical" />
          <span>{t.name}</span>
        </div>
      </DemoSection>
      <DemoSection title={t.withText} props={["children"]}>
        <Separator>{t.day}</Separator>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-separator-scene">
          <Button tone="primary">{t.email}</Button>
          <Separator>{t.or}</Separator>
          <Button tone="ghost">{t.company}</Button>
        </div>
      </DemoSection>
    </>
  );
}
