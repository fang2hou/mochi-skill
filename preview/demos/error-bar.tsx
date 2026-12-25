import { Button } from "../../registry/ui/button";
import { ErrorBar } from "../../registry/ui/error-bar";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./error-bar.css";

export const meta: DemoMeta = { title: "错误条", group: "展示", order: 11 };

const messages: readonly (readonly [UiLanguage, string])[] = [
  ["ja", "使用量を読み込めませんでした"],
  ["zh", "未能读取用量"],
  ["en", "The usage could not be loaded"],
];

export default function ErrorBarDemo() {
  return (
    <>
      <DemoSection
        title="三种语言"
        note="标签文字随界面语言，也可用 badge 替换"
      >
        {messages.map(([language, message]) => (
          <UiTextProvider key={language} language={language}>
            <ErrorBar>{message}</ErrorBar>
          </UiTextProvider>
        ))}
        <ErrorBar badge="オフライン">
          接続が戻るまで、変更はこの端末に保存されます
        </ErrorBar>
      </DemoSection>
      <DemoSection title="场景" note="说明发生了什么，并给出下一步">
        <div className="pv-error-bar-scene">
          <ErrorBar
            action={
              <Button tone="ghost" size="small">
                再試行
              </Button>
            }
          >
            議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。
          </ErrorBar>
        </div>
      </DemoSection>
    </>
  );
}
