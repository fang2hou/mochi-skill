import { WifiOff } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Notice } from "../../registry/ui/notice";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "お知らせ", zh: "提示栏", en: "Notice" },
  group: "layout",
  order: 12,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    titled: "見出し付き",
    ownIcon: "アイコンを替える",
    noIcon: "アイコンなし",
    narrow: "幅が狭いとき",
    again: "もう一度表示",
    tones: "色調",
    tonesNote: "色調に合わせて、アイコンと読み上げ方も変わります。",
    readOnly2: "この文書は閲覧のみできます",
    prices: "明日から新しい料金プランが適用されます",
    drafted: "下書きを作成しました。内容をご確認ください",
    allSaved: "すべての変更を保存しました",
    notSaved: "別の画面で更新されたため、この内容は保存されていません",
    payment: "お支払いを確認できませんでした",
    withActions: "操作付き",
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
    basic: "基本用法",
    titled: "带标题",
    ownIcon: "更换图标",
    noIcon: "不带图标",
    narrow: "宽度较窄时",
    again: "再显示一次",
    tones: "色调",
    tonesNote: "图标与朗读方式随色调而定。",
    readOnly2: "此文档仅供查看",
    prices: "新的价格方案从明天起生效",
    drafted: "草稿已生成，请确认内容",
    allSaved: "所有更改都已保存",
    notSaved: "文档已在别处更新，这里的内容尚未保存",
    payment: "未能确认付款",
    withActions: "带操作",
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
    basic: "Basic",
    titled: "With a title",
    ownIcon: "Another icon",
    noIcon: "Without an icon",
    narrow: "In less room",
    again: "Show it again",
    tones: "Tones",
    tonesNote: "The icon and the way it is read aloud follow the tone.",
    readOnly2: "You can only read this document",
    prices: "New prices apply from tomorrow",
    drafted: "A draft is ready. Please look it over",
    allSaved: "All changes saved",
    notSaved: "It was changed elsewhere, so this version is not saved",
    payment: "We could not confirm your payment",
    withActions: "With actions",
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

function Basic() {
  const t = useTexts(texts);
  return <Notice style={{ width: 640 }}>{t.readOnly2}</Notice>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Notice tone="neutral">{t.readOnly2}</Notice>
      <Notice tone="accent">{t.prices}</Notice>
      <Notice tone="ai">{t.drafted}</Notice>
      <Notice tone="success">{t.allSaved}</Notice>
      <Notice tone="warning">{t.notSaved}</Notice>
      <Notice tone="danger">{t.payment}</Notice>
    </Variants>
  );
}

function WithTitle() {
  const t = useTexts(texts);
  return (
    <Notice tone="warning" title={t.offline} style={{ width: 640 }}>
      {t.offlineText}
    </Notice>
  );
}

function OwnIcon() {
  const t = useTexts(texts);
  return (
    <Notice tone="warning" icon={WifiOff} style={{ width: 640 }}>
      {t.offlineText}
    </Notice>
  );
}

function NoIcon() {
  const t = useTexts(texts);
  return (
    <Notice tone="accent" icon={null} style={{ width: 640 }}>
      {t.prices}
    </Notice>
  );
}

function WithActions() {
  const t = useTexts(texts);
  return (
    <Notice
      tone="warning"
      title={t.offline}
      icon={WifiOff}
      style={{ width: 640 }}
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
  );
}

function Narrow() {
  const t = useTexts(texts);
  return (
    <Notice
      tone="warning"
      title={t.offline}
      icon={WifiOff}
      style={{ width: 340 }}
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
  );
}

function Conflict() {
  const t = useTexts(texts);
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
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
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          {t.again}
        </Button>
      )}
    </Card>
  );
}

export default function NoticeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example title={t.titled} of={WithTitle} />
      <Example title={t.ownIcon} of={OwnIcon} />
      <Example title={t.noIcon} of={NoIcon} />
      <Example title={t.withActions} of={WithActions} />
      <Example title={t.narrow} note={t.withActionsNote} of={Narrow} />
      <Example title={t.scene} ground="desk" of={Conflict} />
    </Examples>
  );
}
