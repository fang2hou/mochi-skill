import { WifiOff } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Notice, type NoticeTone } from "../../registry/ui/notice";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./desk.css";
import "./notice.css";

export const meta: DemoMeta = {
  title: { ja: "お知らせ", zh: "提示栏", en: "Notice" },
  group: "layout",
  order: 12,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    tonesNote: "色調に合わせて、アイコンと読み上げ方も変わります。",
    readOnly2: "この文書は閲覧のみできます",
    prices: "明日から新しい料金プランが適用されます",
    drafted: "下書きを作成しました。内容をご確認ください",
    allSaved: "すべての変更を保存しました",
    notSaved: "別の画面で更新されたため、この内容は保存されていません",
    payment: "お支払いを確認できませんでした",
    withActions: "見出しと操作",
    withActionsNote: "収まらないとき、ボタンは文の下に移ります。",
    offline: "オフラインです",
    offlineText: "接続が戻ると、変更を自動で保存します。",
    close: "閉じる",
    reconnect: "再接続",
    scene: "文書の食い違い",
    minutes: "議事録",
    latest: "最新に切り替え",
    keep: "この内容で上書き",
    elsewhere: "別の画面で更新されました",
    agreed: "公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。",
  },
  zh: {
    tones: "色调",
    tonesNote: "图标与朗读方式随色调而定。",
    readOnly2: "此文档仅供查看",
    prices: "新的价格方案从明天起生效",
    drafted: "草稿已生成，请确认内容",
    allSaved: "所有更改都已保存",
    notSaved: "文档已在别处更新，这里的内容尚未保存",
    payment: "未能确认付款",
    withActions: "标题与操作",
    withActionsNote: "放不下时，按钮移到文字下面。",
    offline: "当前离线",
    offlineText: "恢复连接后，更改会自动保存。",
    close: "关闭",
    reconnect: "重新连接",
    scene: "内容冲突",
    minutes: "会议纪要",
    latest: "切换到最新版本",
    keep: "用这份内容覆盖",
    elsewhere: "已在别处更新",
    agreed: "双方同意于 3 月 10 日发布，并在 2 月内举办两场说明会。",
  },
  en: {
    tones: "Tones",
    tonesNote: "The icon and the way it is read aloud follow the tone.",
    readOnly2: "You can only read this document",
    prices: "New prices apply from tomorrow",
    drafted: "A draft is ready. Please look it over",
    allSaved: "All changes saved",
    notSaved: "It was changed elsewhere, so this version is not saved",
    payment: "We could not confirm your payment",
    withActions: "Title and actions",
    withActionsNote: "When there is no room, the buttons go below the text.",
    offline: "You are offline",
    offlineText: "Your changes are saved as soon as you are back.",
    close: "Close",
    reconnect: "Reconnect",
    scene: "Two versions of a document",
    minutes: "Minutes",
    latest: "Take the latest",
    keep: "Keep this one",
    elsewhere: "Changed in another window",
    agreed:
      "We agreed to launch on 10 March and to hold two briefings in February.",
  },
});

export default function NoticeDemo() {
  const t = useTexts(texts);
  const notices: readonly (readonly [NoticeTone, string])[] = [
    ["neutral", t.readOnly2],
    ["accent", t.prices],
    ["ai", t.drafted],
    ["success", t.allSaved],
    ["warning", t.notSaved],
    ["danger", t.payment],
  ];
  const [conflict, setConflict] = useState(true);
  return (
    <>
      <DemoSection title={t.tones} props={["tone"]} note={t.tonesNote}>
        <div className="pv-notice-stack">
          {notices.map(([tone, text]) => (
            <Notice key={tone} tone={tone}>
              {text}
            </Notice>
          ))}
        </div>
      </DemoSection>
      <DemoSection
        title={t.withActions}
        props={["title", "actions"]}
        note={t.withActionsNote}
      >
        {[640, 340].map((width) => (
          <DemoRow key={width} measure={`${width}px`}>
            <Notice
              tone="warning"
              title={t.offline}
              icon={WifiOff}
              style={{ width }}
              actions={
                <>
                  <Button tone="ghost" size="compact">
                    {t.close}
                  </Button>
                  <Button tone="ghost" size="compact">
                    {t.reconnect}
                  </Button>
                </>
              }
            >
              {t.offlineText}
            </Notice>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene}>
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 720px)" }}>
            <CardHeader>
              <CardTitle>{t.minutes}</CardTitle>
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
                      {t.latest}
                    </Button>
                    <Button
                      tone="ghost"
                      size="compact"
                      onClick={() => setConflict(false)}
                    >
                      {t.keep}
                    </Button>
                  </>
                }
              >
                {t.elsewhere}
              </Notice>
            )}
            {t.agreed}
          </Card>
        </div>
      </DemoSection>
    </>
  );
}
