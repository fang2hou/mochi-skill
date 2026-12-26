import { Button } from "../../registry/ui/button";
import { Separator } from "../../registry/ui/separator";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "区切り線", zh: "分隔线", en: "Separator" },
  group: "display",
  order: 9,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    vertical: "縦の線",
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
    basic: "基本用法",
    vertical: "竖线",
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
    basic: "Basic",
    vertical: "Vertical",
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

function Basic() {
  return <Separator style={{ width: 360 }} />;
}

function Vertical() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-sm)",
      }}
    >
      <span>{t.twelve}</span>
      <Separator orientation="vertical" />
      <span>{t.updated}</span>
      <Separator orientation="vertical" />
      <span>{t.name}</span>
    </div>
  );
}

function WithText() {
  const t = useTexts(texts);
  return <Separator style={{ width: 360 }}>{t.day}</Separator>;
}

function SigningIn() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">{t.email}</Button>
      <Separator>{t.or}</Separator>
      <Button tone="ghost">{t.company}</Button>
    </div>
  );
}

export default function SeparatorDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.vertical} of={Vertical} />
      <Example title={t.withText} of={WithText} />
      <Example title={t.scene} note={t.sceneNote} of={SigningIn} />
    </Examples>
  );
}
