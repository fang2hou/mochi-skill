import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "タブ", zh: "标签页", en: "Tabs" },
  group: "inputs",
  order: 15,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    basic: "基本",
    basicNote:
      "左右キーで切り替えます。Tab キーで止まるのは全体で一度だけです。",
    switch: "表示の切り替え",
    withDisabled: "無効なタブ",
    scene: "サイドバー",
    sceneNote: "タブが幅いっぱいに広がります。右下の角を引くと幅が変わります。",
    info: "会議の情報",
    list: "確認リスト",
    listText: "導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。",
    digest: "要点",
    digestText: "来月の導入に向けて、見積もりを2案で提出することになりました。",
    talk: "文字起こし",
    talkText:
      "「まずは現場の声を聞かせてください」という一言から始まりました。",
    memo: "メモ",
    memoText: "次回は開発チームにも声をかける。",
    three: "3件の確認事項があります。",
    later: "要点は会議のあとに届きます。",
  },
  zh: {
    sizes: "尺寸",
    basic: "平常",
    basicNote: "左右键切换，整组只占一个 Tab 位。",
    switch: "切换视图",
    withDisabled: "有禁用项",
    scene: "侧栏",
    sceneNote: "标签占满侧栏。拖动右下角可以改变宽度。",
    info: "会议信息",
    list: "确认清单",
    listText: "需要确认三点：上线时间、分工，以及与现有系统的衔接。",
    digest: "要点",
    digestText: "为了下个月上线，决定提交两个报价方案。",
    talk: "逐字记录",
    talkText: "会议从一句“先听听一线的声音”开始。",
    memo: "备忘",
    memoText: "下次也叫上开发团队。",
    three: "有 3 项需要确认。",
    later: "要点会在会后送达。",
  },
  en: {
    sizes: "Sizes",
    basic: "Basic",
    basicNote: "The arrow keys switch; Tab stops only once for the whole row.",
    switch: "Switch the view",
    withDisabled: "With a disabled tab",
    scene: "Side panel",
    sceneNote:
      "The tabs fill the panel. Drag the lower right corner to change its width.",
    info: "About the meeting",
    list: "Checklist",
    listText:
      "Three things to confirm: the launch date, who does what, and how it connects to what exists.",
    digest: "Key points",
    digestText: "We agreed to send two quotes ahead of next month’s launch.",
    talk: "Transcript",
    talkText: "It began with “Let us hear from the people who use it first.”",
    memo: "Notes",
    memoText: "Bring in the developers next time.",
    three: "There are three things to confirm.",
    later: "The key points arrive after the meeting.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label={t.switch}>
        <TabsTab value="list">{t.list}</TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
        <TabsTab value="talk">{t.talk}</TabsTab>
        <TabsTab value="memo">{t.memo}</TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.listText}</TabsPanel>
      <TabsPanel value="digest">{t.digestText}</TabsPanel>
      <TabsPanel value="talk">{t.talkText}</TabsPanel>
      <TabsPanel value="memo">{t.memoText}</TabsPanel>
    </Tabs>
  );
}

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="list">
      <TabsList label={t.switch} size={size}>
        <TabsTab value="list">{t.list}</TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
      </TabsList>
    </Tabs>
  );
}

function Sizes() {
  return (
    <Variants by="size" wide>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </Variants>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label={t.switch} size="compact">
        <TabsTab value="list">{t.list}</TabsTab>
        <TabsTab value="digest">{t.digest}</TabsTab>
        <TabsTab value="talk" disabled>
          {t.talk}
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">{t.three}</TabsPanel>
      <TabsPanel value="digest">{t.later}</TabsPanel>
    </Tabs>
  );
}

function SidePanel() {
  const t = useTexts(texts);
  const [page, setPage] = useState("digest");
  return (
    <div
      style={{
        width: 400,
        minWidth: 320,
        maxWidth: "100%",
        height: 160,
        padding: "var(--space-7)",
        borderRadius: "var(--surface-radius-section)",
        cornerShape: "squircle",
        boxShadow: "inset 0 0 0 1px var(--color-border)",
        overflow: "hidden",
        resize: "horizontal",
      }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label={t.info} fill>
          <TabsTab value="list">{t.list}</TabsTab>
          <TabsTab value="digest">{t.digest}</TabsTab>
          <TabsTab value="talk">{t.talk}</TabsTab>
          <TabsTab value="memo">{t.memo}</TabsTab>
        </TabsList>
        <TabsPanel value="list">{t.listText}</TabsPanel>
        <TabsPanel value="digest">{t.digestText}</TabsPanel>
        <TabsPanel value="talk">{t.talkText}</TabsPanel>
        <TabsPanel value="memo">{t.memoText}</TabsPanel>
      </Tabs>
    </div>
  );
}
export default function TabsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.withDisabled} of={Disabled} />
      <Example title={t.scene} note={t.sceneNote} of={SidePanel} />
    </Examples>
  );
}
