import {
  ArrowRight,
  Check,
  Copy,
  Download,
  MoreHorizontal,
  Pencil,
  Plus,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import {
  Button,
  IconButton,
  type ButtonSize,
  type ButtonTone,
  type IconButtonTone,
} from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  DemoCompare,
  DemoDo,
  DemoDont,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./button.css";

export const meta: DemoMeta = {
  title: { ja: "ボタン", zh: "按钮", en: "Button" },
  group: "basics",
  order: 1,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    disabled: "無効",
    sizes: "サイズ",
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
    sizesNote: "角の丸みは高さだけで決まり、色調や幅では変わりません。",
    start: "会議を開始",
    addItem: "項目を追加",
    next: "次へ進む",
    settings: "設定",
    iconButtons: "アイコンボタン",
    iconButtonsNote: "ポインターを重ねるか、フォーカスすると名前が出ます。",
    pressed: "オンとオフ",
    pin: "ピン留め",
    copy: "コピー",
    edit: "編集",
    scene: "議事録の書き出し",
    sceneNote: "並ぶボタンは同じ幅にし、主な操作は一つに絞ります。",
    exportMinutes: "議事録を書き出す",
    close: "閉じる",
    sceneText:
      "決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。",
    more: "その他",
    polish: "要約を整える",
    exportIt: "書き出す",
    compare: "主な操作は一つ",
    compareDo: "いちばんしてほしいことが、ひと目でわかります。",
    compareDont: "どちらも濃いと、読んで比べるまで選べません。",
  },
  zh: {
    tones: "色调",
    disabled: "禁用",
    sizes: "尺寸",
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
    sizesNote: "圆角只由高度决定，与色调、宽度无关。",
    start: "开始会议",
    addItem: "添加一项",
    next: "下一步",
    settings: "设置",
    iconButtons: "图标按钮",
    iconButtonsNote: "悬停或聚焦时显示名称。",
    pressed: "按下状态",
    pin: "置顶",
    copy: "复制",
    edit: "编辑",
    scene: "导出会议纪要",
    sceneNote: "同级按钮等宽，主操作只有一个。",
    exportMinutes: "导出会议纪要",
    close: "关闭",
    sceneText: "把决定与待办整理成会议纪要，存为可以分享给参会者的格式。",
    more: "更多",
    polish: "润色摘要",
    exportIt: "导出",
    compare: "主操作只有一个",
    compareDo: "一眼就知道该点哪一个。",
    compareDont: "两个都很重，得逐个读完才能选。",
  },
  en: {
    tones: "Tones",
    disabled: "Disabled",
    sizes: "Sizes",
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
    sizesNote:
      "The corner follows the height alone, whatever the tone or width.",
    start: "Start meeting",
    addItem: "Add item",
    next: "Continue",
    settings: "Settings",
    iconButtons: "Icon buttons",
    iconButtonsNote: "The name appears on hover and on focus.",
    pressed: "Pressed",
    pin: "Pin",
    copy: "Copy",
    edit: "Edit",
    scene: "Exporting the minutes",
    sceneNote:
      "Buttons side by side share one width, and only one of them leads.",
    exportMinutes: "Export the minutes",
    close: "Close",
    sceneText:
      "Saves the decisions and follow-ups in a format you can share with everyone who attended.",
    more: "More",
    polish: "Refine summary",
    exportIt: "Export",
    compare: "One button leads",
    compareDo: "You can tell at a glance what to press.",
    compareDont: "When both are heavy, you have to read them to choose.",
  },
});

const sizes: readonly (readonly [ButtonSize, string])[] = [
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
  ["tiny", "24"],
];

const iconTones: readonly IconButtonTone[] = [
  "quiet",
  "plain",
  "ghost",
  "secondary",
  "danger",
  "success",
];

const iconSizeBySize = {
  regular: 20,
  small: 16,
  compact: 16,
  tiny: 14,
} as const;

export default function ButtonDemo() {
  const t = useTexts(texts);
  const tones: readonly (readonly [ButtonTone, string])[] = [
    ["primary", t.saveIt],
    ["secondary", t.backToDraft],
    ["ghost", t.cancelIt],
    ["quiet", t.details],
    ["plain", t.later],
    ["surface", t.sort],
    ["danger", t.remove],
    ["danger-soft", t.revoke],
    ["danger-tint", t.leave],
    ["warning", t.overwrite],
    ["warning-soft", t.review],
    ["ai", t.summary],
  ];
  const [pinned, setPinned] = useState(true);
  return (
    <>
      <DemoSection title={t.tones} props={["tone"]}>
        <DemoRow>
          {tones.map(([tone, label]) => (
            <Button key={tone} tone={tone}>
              {label}
            </Button>
          ))}
        </DemoRow>
        <DemoRow label={t.disabled}>
          {tones.slice(0, 4).map(([tone, label]) => (
            <Button key={tone} tone={tone} disabled>
              {label}
            </Button>
          ))}
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.sizes} note={t.sizesNote}>
        {sizes.map(([size, height]) => (
          <DemoRow key={size} name={size} measure={`${height}px`}>
            <Button tone="primary" size={size}>
              {t.start}
            </Button>
            <Button
              tone="ghost"
              size={size}
              leading={<Icon icon={Plus} size={size === "tiny" ? 14 : 16} />}
            >
              {t.addItem}
            </Button>
            <Button
              tone="secondary"
              size={size}
              trailing={
                <Icon icon={ArrowRight} size={size === "tiny" ? 14 : 16} />
              }
            >
              {t.next}
            </Button>
            <IconButton label={t.settings} size={size}>
              <Icon icon={Settings} size={iconSizeBySize[size]} />
            </IconButton>
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection title={t.iconButtons} note={t.iconButtonsNote}>
        <DemoRow label={t.tones}>
          {iconTones.map((tone) => (
            <IconButton key={tone} label={t.edit} tone={tone}>
              <Icon icon={tone === "danger" ? Trash2 : Pencil} size={20} />
            </IconButton>
          ))}
        </DemoRow>
        <DemoRow label={t.pressed}>
          <IconButton
            label={t.pin}
            tone="ghost"
            aria-pressed={pinned}
            onClick={() => setPinned((value) => !value)}
          >
            <Icon icon={Check} size={20} />
          </IconButton>
          <IconButton
            label={t.pin}
            tone="secondary"
            aria-pressed={pinned}
            onClick={() => setPinned((value) => !value)}
          >
            <Icon icon={Check} size={20} />
          </IconButton>
          <IconButton label={t.copy} disabled>
            <Icon icon={Copy} size={20} />
          </IconButton>
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-button-scene">
          <header className="pv-button-scene__head">
            <strong>{t.exportMinutes}</strong>
            <IconButton label={t.close} tone="plain" size="small">
              <Icon icon={X} size={16} />
            </IconButton>
          </header>
          <p className="pv-button-scene__text">{t.sceneText}</p>
          <footer className="pv-button-scene__actions">
            <IconButton label={t.more} tone="ghost">
              <Icon icon={MoreHorizontal} size={20} />
            </IconButton>
            <Button
              tone="ai"
              leading={<Icon icon={Sparkles} size={16} />}
              className="pv-button-scene__grow"
            >
              {t.polish}
            </Button>
            <Button
              tone="primary"
              leading={<Icon icon={Download} size={16} />}
              className="pv-button-scene__grow"
            >
              {t.exportIt}
            </Button>
          </footer>
        </div>
      </DemoSection>
      <DemoSection title={t.compare}>
        <DemoCompare>
          <DemoDo note={t.compareDo}>
            <div className="pv-button-choice">
              <Button tone="ghost">{t.cancelIt}</Button>
              <Button tone="primary">{t.saveIt}</Button>
            </div>
          </DemoDo>
          <DemoDont note={t.compareDont}>
            <div className="pv-button-choice">
              <Button tone="primary">{t.cancelIt}</Button>
              <Button tone="primary">{t.saveIt}</Button>
            </div>
          </DemoDont>
        </DemoCompare>
      </DemoSection>
    </>
  );
}
