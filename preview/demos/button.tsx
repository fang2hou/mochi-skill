import {
  ArrowRight,
  Download,
  MoreHorizontal,
  Pencil,
  Pin,
  Plus,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { Button, IconButton } from "../../registry/ui/button";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ボタン", zh: "按钮", en: "Button" },
  group: "basics",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    tones: "色調",
    tonesNote:
      "画面の主な操作は primary を一つだけ。ほかは静かな色調から選びます。",
    onColour: "色の付いた地の上",
    onColourNote: "白い面として浮かせたいときは surface を使います。",
    withIcon: "アイコン付き",
    iconOnly: "アイコンだけのボタン",
    iconOnlyNote:
      "名前は label に書きます。ポインターを重ねるか、フォーカスすると表示されます。",
    iconTones: "アイコンボタンの色調",
    link: "リンクにする",
    linkNote: "別のページへ移るときは、見た目はそのままで a 要素にします。",
    pressed: "オンとオフ",
    disabled: "無効",
    loading: "読み込み中",
    loadingNote:
      "処理中も完了も、ボタンの中で伝えます。幅は変わりません。押して確かめてください。",
    sizes: "サイズ",
    sizesNote: "高さは 36、32、28、24 px。角の丸みは高さだけで決まります。",
    iconSizes: "アイコンボタンのサイズ",
    saveIt: "保存する",
    backToDraft: "下書きに戻す",
    cancelIt: "キャンセル",
    details: "詳細を見る",
    later: "あとで",
    sort: "並べ替え",
    remove: "削除する",
    revoke: "取り消す",
    leave: "退出する",
    overwrite: "上書きする",
    review: "確認する",
    summary: "要約を作成",
    start: "会議を開始",
    addItem: "項目を追加",
    next: "次へ進む",
    guide: "使い方を読む",
    settings: "設定",
    pin: "ピン留め",
    edit: "編集",
    scene: "ダイアログの操作",
    sceneNote: "並ぶボタンは同じ幅にし、主な操作は一つに絞ります。",
    exportMinutes: "議事録を書き出す",
    close: "閉じる",
    sceneText:
      "決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。",
    more: "その他",
    polish: "要約を整える",
    exportIt: "書き出す",
    advice: "使い分け",
    adviceDo: "いちばんしてほしいことが、ひと目でわかります。",
    adviceDont: "どちらも濃いと、読んで比べるまで選べません。",
  },
  zh: {
    basic: "基本用法",
    tones: "色调",
    tonesNote: "一个界面只放一个 primary，其余的操作用安静的色调。",
    onColour: "放在有底色的地方",
    onColourNote: "想让按钮像一块白色表面，就用 surface。",
    withIcon: "带图标",
    iconOnly: "纯图标按钮",
    iconOnlyNote: "名称写在 label 里，悬停或聚焦时显示。",
    iconTones: "图标按钮的色调",
    link: "用作链接",
    linkNote: "跳转到别的页面时换成 a 元素，外观不变。",
    pressed: "开与关",
    disabled: "禁用",
    loading: "加载中",
    loadingNote: "处理中和已完成都在按钮里显示，宽度不变。点一下试试。",
    sizes: "尺寸",
    sizesNote: "高度依次为 36、32、28、24 px，圆角只由高度决定。",
    iconSizes: "图标按钮的尺寸",
    saveIt: "保存",
    backToDraft: "退回草稿",
    cancelIt: "取消",
    details: "查看详情",
    later: "以后再说",
    sort: "排序",
    remove: "删除",
    revoke: "撤销",
    leave: "退出",
    overwrite: "覆盖",
    review: "去确认",
    summary: "生成摘要",
    start: "开始会议",
    addItem: "添加一项",
    next: "下一步",
    guide: "阅读使用说明",
    settings: "设置",
    pin: "置顶",
    edit: "编辑",
    scene: "对话框里的操作",
    sceneNote: "同级按钮等宽，主操作只有一个。",
    exportMinutes: "导出会议纪要",
    close: "关闭",
    sceneText: "把决定与待办整理成会议纪要，存为可以分享给参会者的格式。",
    more: "更多",
    polish: "润色摘要",
    exportIt: "导出",
    advice: "怎样取舍",
    adviceDo: "一眼就知道该点哪一个。",
    adviceDont: "两个都很重，得逐个读完才能选。",
  },
  en: {
    basic: "Basic",
    tones: "Tones",
    tonesNote:
      "Keep primary for the one action that leads, and choose a quieter tone for the rest.",
    onColour: "On a coloured ground",
    onColourNote:
      "Where the button should be a white surface itself, use surface.",
    withIcon: "With an icon",
    iconOnly: "Icon only",
    iconOnlyNote: "Its name goes into label and appears on hover and on focus.",
    iconTones: "Tones of icon buttons",
    link: "As a link",
    linkNote:
      "Where a press leads to another page, make it an a element. It looks the same.",
    pressed: "On and off",
    disabled: "Disabled",
    loading: "Loading",
    loadingNote:
      "Work and success both show inside the button, and its width stays. Press it to see.",
    sizes: "Sizes",
    sizesNote:
      "36, 32, 28 and 24 px high. The corner follows the height alone.",
    iconSizes: "Sizes of icon buttons",
    saveIt: "Save",
    backToDraft: "Back to draft",
    cancelIt: "Cancel",
    details: "See details",
    later: "Later",
    sort: "Sort",
    remove: "Delete",
    revoke: "Revoke",
    leave: "Leave",
    overwrite: "Overwrite",
    review: "Review",
    summary: "Write a summary",
    start: "Start meeting",
    addItem: "Add item",
    next: "Continue",
    guide: "Read the guide",
    settings: "Settings",
    pin: "Pin",
    edit: "Edit",
    scene: "Actions of a dialog",
    sceneNote:
      "Buttons side by side share one width, and only one of them leads.",
    exportMinutes: "Export the minutes",
    close: "Close",
    sceneText:
      "Saves the decisions and follow-ups in a format you can share with everyone who attended.",
    more: "More",
    polish: "Refine summary",
    exportIt: "Export",
    advice: "Which one leads",
    adviceDo: "You can tell at a glance what to press.",
    adviceDont: "When both are heavy, you have to read them to choose.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Button tone="primary">{t.saveIt}</Button>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Button tone="primary">{t.saveIt}</Button>
      <Button tone="secondary">{t.backToDraft}</Button>
      <Button tone="ghost">{t.cancelIt}</Button>
      <Button tone="quiet">{t.details}</Button>
      <Button tone="plain">{t.later}</Button>
      <Button tone="danger">{t.remove}</Button>
      <Button tone="danger-soft">{t.revoke}</Button>
      <Button tone="danger-tint">{t.leave}</Button>
      <Button tone="warning">{t.overwrite}</Button>
      <Button tone="warning-soft">{t.review}</Button>
      <Button tone="ai">{t.summary}</Button>
    </Variants>
  );
}

function OnColour() {
  const t = useTexts(texts);
  return <Button tone="surface">{t.sort}</Button>;
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Icon icon={Plus} />}>
        {t.addItem}
      </Button>
      <Button tone="secondary" trailing={<Icon icon={ArrowRight} />}>
        {t.next}
      </Button>
    </div>
  );
}

function IconOnly() {
  const t = useTexts(texts);
  return (
    <IconButton label={t.settings}>
      <Icon icon={Settings} size={20} />
    </IconButton>
  );
}

function IconTones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <IconButton label={t.edit} tone="primary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="secondary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="ghost">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="quiet">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="plain">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.remove} tone="danger">
        <Icon icon={Trash2} size={20} />
      </IconButton>
    </Variants>
  );
}

function AsLink() {
  const t = useTexts(texts);
  return (
    <Button
      tone="secondary"
      nativeButton={false}
      render={<a href="https://base-ui.com" />}
    >
      {t.guide}
    </Button>
  );
}

function Pressed() {
  const t = useTexts(texts);
  const [pinned, setPinned] = useState(true);
  return (
    <IconButton
      label={t.pin}
      tone="ghost"
      aria-pressed={pinned}
      onClick={() => setPinned(!pinned)}
    >
      <Icon icon={Pin} size={20} />
    </IconButton>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Button tone="primary" disabled>
      {t.saveIt}
    </Button>
  );
}

function Loading() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1500));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(save)}
    >
      {t.saveIt}
    </FeedbackButton>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Button tone="primary" size="regular">
        {t.start}
      </Button>
      <Button tone="primary" size="small">
        {t.start}
      </Button>
      <Button tone="primary" size="compact">
        {t.start}
      </Button>
      <Button tone="primary" size="tiny">
        {t.start}
      </Button>
    </Variants>
  );
}

function IconSizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <IconButton label={t.settings} size="regular">
        <Icon icon={Settings} size={20} />
      </IconButton>
      <IconButton label={t.settings} size="small">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label={t.settings} size="compact">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label={t.settings} size="tiny">
        <Icon icon={Settings} size={14} />
      </IconButton>
    </Variants>
  );
}

function DialogActions() {
  const t = useTexts(texts);
  return (
    <section style={{ display: "grid", gap: "var(--space-6)", width: 360 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong>{t.exportMinutes}</strong>
        <IconButton label={t.close} tone="plain" size="small">
          <Icon icon={X} size={16} />
        </IconButton>
      </header>
      <p style={{ margin: 0 }}>{t.sceneText}</p>
      <footer style={{ display: "flex", gap: "var(--space-4)" }}>
        <IconButton label={t.more} tone="ghost">
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
        <Button
          tone="ai"
          leading={<Icon icon={AgentIcon} />}
          style={{ flex: 1 }}
        >
          {t.polish}
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={Download} />}
          style={{ flex: 1 }}
        >
          {t.exportIt}
        </Button>
      </footer>
    </section>
  );
}

const pair = {
  display: "grid",
  gridAutoFlow: "column",
  gridAutoColumns: "1fr",
  gap: "var(--space-4)",
} as const;

export default function ButtonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example
        title={t.onColour}
        note={t.onColourNote}
        ground="desk"
        of={OnColour}
      />
      <Example title={t.withIcon} of={WithIcon} />
      <Example title={t.iconOnly} note={t.iconOnlyNote} of={IconOnly} />
      <Example title={t.iconTones} of={IconTones} />
      <Example title={t.link} note={t.linkNote} of={AsLink} />
      <Example title={t.pressed} of={Pressed} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.loading} note={t.loadingNote} of={Loading} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.iconSizes} of={IconSizes} />
      <Example title={t.scene} note={t.sceneNote} of={DialogActions} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <div style={pair}>
            <Button tone="ghost">{t.cancelIt}</Button>
            <Button tone="primary">{t.saveIt}</Button>
          </div>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <div style={pair}>
            <Button tone="primary">{t.cancelIt}</Button>
            <Button tone="primary">{t.saveIt}</Button>
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
