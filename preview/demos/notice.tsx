import { WifiOff } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Notice, type NoticeTone } from "../../registry/ui/notice";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./desk.css";
import "./notice.css";

export const meta: DemoMeta = { title: "提示栏", group: "布局", order: 12 };

const notices: readonly (readonly [NoticeTone, string])[] = [
  ["neutral", "この文書は閲覧のみできます"],
  ["accent", "明日から新しい料金プランが適用されます"],
  ["ai", "下書きを作成しました。内容をご確認ください"],
  ["success", "すべての変更を保存しました"],
  ["warning", "別の画面で更新されたため、この内容は保存されていません"],
  ["danger", "お支払いを確認できませんでした"],
];

export default function NoticeDemo() {
  const [conflict, setConflict] = useState(true);
  return (
    <>
      <DemoSection title="色调" note="tone 决定默认图标与朗读方式">
        <div className="pv-notice-stack">
          {notices.map(([tone, text]) => (
            <Notice key={tone} tone={tone}>
              {text}
            </Notice>
          ))}
        </div>
      </DemoSection>
      <DemoSection title="标题与操作" note="放不下时按钮移到文字下面">
        {[640, 340].map((width) => (
          <DemoRow key={width} label={`${width}px`}>
            <Notice
              tone="warning"
              title="オフラインです"
              icon={WifiOff}
              style={{ width }}
              actions={
                <>
                  <Button tone="ghost" size="compact">
                    閉じる
                  </Button>
                  <Button tone="ghost" size="compact">
                    再接続
                  </Button>
                </>
              }
            >
              接続が戻ると、変更を自動で保存します。
            </Notice>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景">
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 720px)" }}>
            <CardHeader>
              <CardTitle>議事録</CardTitle>
            </CardHeader>
            {conflict && (
              <Notice
                tone="warning"
                actions={
                  <>
                    <Button
                      tone="ghost"
                      size="compact"
                      onClick={() => setConflict(false)}
                    >
                      最新に切り替え
                    </Button>
                    <Button
                      tone="ghost"
                      size="compact"
                      onClick={() => setConflict(false)}
                    >
                      この内容で上書き
                    </Button>
                  </>
                }
              >
                別の画面で更新されました
              </Notice>
            )}
            公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。
          </Card>
        </div>
      </DemoSection>
    </>
  );
}
