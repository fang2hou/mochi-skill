import type { VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { FloatingPanel } from "../../registry/ui/floating-panel";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./dialog.css";
import "./floating-panel.css";

export const meta: DemoMeta = {
  title: { ja: "フローティングパネル", zh: "浮动面板", en: "Floating panel" },
  group: "overlays",
  order: 4,
};

const texts = defineTexts({
  ja: {
    app: "アプリ側で開く",
    appNote:
      "開くかどうかと位置はアプリが決めます。Escape で閉じると、フォーカスは元のボタンに戻ります。",
    draft: "書きかけを守る",
    draftNote: "外側をクリックしても閉じず、入力した内容は失われません。",
    menu: "メニューから開く",
    menuNote: "フォーカスはボタンに戻らず、パネルの中へ移ります。",
    text: "文字の位置に開く",
    textNote: "文字を選ぶと、選んだ範囲の上に現れます。",
    remove: "会議を削除",
    removeTitle: "この会議を削除しますか？",
    which: "3月の定例会議",
    cancel: "キャンセル",
    removeIt: "削除する",
    saveTemplate: "ひな形として保存",
    templateName: "ひな形の名前",
    weekly: "週次の定例",
    giveUp: "やめる",
    save: "保存する",
    actions: "操作",
    addComment: "コメントを付ける",
    comment: "コメント",
    commentText: "メニューから開いても、フォーカスはこの面に移ります。",
    passage:
      "見積もりは、利用者40名、契約1年を前提に作り直すことになりました。導入は4月の第2週から始め、最初の2週間は営業部だけで使います。文字を選ぶと、その位置に道具が出ます。",
    chosen: "選んだ文字",
    bold: "太字",
    marker: "マーカー",
  },
  zh: {
    app: "由应用控制",
    appNote:
      "是否打开、停在哪里都由应用决定。按 Escape 关闭后，焦点回到原来的按钮。",
    draft: "保留草稿",
    draftNote: "点击外面不会关闭，输入的内容不会丢。",
    menu: "从菜单打开",
    menuNote: "焦点进入面板，而不是回到按钮。",
    text: "文字位置",
    textNote: "选中文字，面板出现在选区上方。",
    remove: "删除会议",
    removeTitle: "要删除这次会议吗？",
    which: "3 月例会",
    cancel: "取消",
    removeIt: "删除",
    saveTemplate: "存为模板",
    templateName: "模板名称",
    weekly: "每周例会",
    giveUp: "放弃",
    save: "保存",
    actions: "操作",
    addComment: "添加评论",
    comment: "评论",
    commentText: "从菜单打开时，焦点也会移到这个面板。",
    passage:
      "报价按 40 名用户、合同一年重新制作。4 月第二周开始上线，头两周只在销售部使用。选中文字，工具就会出现在那里。",
    chosen: "选中的文字",
    bold: "粗体",
    marker: "荧光笔",
  },
  en: {
    app: "Opened by the app",
    appNote:
      "The app decides when it opens and where. Escape closes it and hands the focus back.",
    draft: "Keeping a draft",
    draftNote:
      "A click outside does not close it, so nothing you typed is lost.",
    menu: "Opened from a menu",
    menuNote: "The focus goes into the panel, not back to the button.",
    text: "At a piece of text",
    textNote: "Select some text and the panel appears above it.",
    remove: "Delete meeting",
    removeTitle: "Delete this meeting?",
    which: "The March meeting",
    cancel: "Cancel",
    removeIt: "Delete",
    saveTemplate: "Save as template",
    templateName: "Name of the template",
    weekly: "Weekly meeting",
    giveUp: "Never mind",
    save: "Save",
    actions: "Actions",
    addComment: "Add a comment",
    comment: "Comment",
    commentText: "Opened from a menu, it still takes the focus.",
    passage:
      "The quote will be redone for 40 users and a one-year contract. We go live in the second week of April; for the first two weeks only Sales will use it. Select some text and the tools appear there.",
    chosen: "Selected text",
    bold: "Bold",
    marker: "Highlight",
  },
});

function Confirm() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {t.remove}
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.removeTitle}
        className="pv-floating-panel"
      >
        <strong>{t.removeTitle}</strong>
        <span className="pv-overlay-note">{t.which}</span>
        <div className="pv-floating-panel__actions">
          <Button
            tone="ghost"
            size="small"
            autoFocus
            onClick={() => setOpen(false)}
          >
            {t.cancel}
          </Button>
          <Button tone="danger" size="small" onClick={() => setOpen(false)}>
            {t.removeIt}
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

function Draft() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {t.saveTemplate}
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.saveTemplate}
        placement="top-start"
        holdsDraft
        className="pv-floating-panel"
      >
        <label className="pv-overlay-field">
          <span className="pv-overlay-field__label">{t.templateName}</span>
          <input
            className="pv-overlay-input"
            value={name}
            placeholder={t.weekly}
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className="pv-floating-panel__actions">
          <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
            {t.giveUp}
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={name.trim() === ""}
            onClick={() => setOpen(false)}
          >
            {t.save}
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

function FromMenu() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          {t.actions}
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            {t.addComment}
          </MenuItem>
        </MenuContent>
      </Menu>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label={t.comment}
        takesFocus
        className="pv-floating-panel"
      >
        <strong>{t.comment}</strong>
        <span className="pv-overlay-note">{t.commentText}</span>
      </FloatingPanel>
    </>
  );
}

function AtText() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        className="pv-floating-text"
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
      >
        {t.passage}
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label={t.chosen}
        placement="top"
        gap={8}
      >
        <div className="pv-floating-tools">
          <IconButton
            label={t.bold}
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label={t.marker}
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton
            label={t.comment}
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={MessageSquare} />
          </IconButton>
        </div>
      </FloatingPanel>
    </>
  );
}

export default function FloatingPanelDemo() {
  const t = useTexts(texts);

  return (
    <>
      <DemoSection title={t.app} props={["open", "anchor"]} note={t.appNote}>
        <DemoRow>
          <Confirm />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.draft} props={["holdsDraft"]} note={t.draftNote}>
        <DemoRow>
          <Draft />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.menu} props={["takesFocus"]} note={t.menuNote}>
        <DemoRow>
          <FromMenu />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.text} note={t.textNote}>
        <DemoRow>
          <AtText />
        </DemoRow>
      </DemoSection>
    </>
  );
}
