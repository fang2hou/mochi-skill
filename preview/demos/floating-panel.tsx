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
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./dialog.css";
import "./floating-panel.css";

export const meta: DemoMeta = { title: "浮动面板", group: "浮层", order: 4 };

function Confirm() {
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
        会議を削除
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="この会議を削除しますか？"
        className="pv-floating-panel"
      >
        <strong>この会議を削除しますか？</strong>
        <span className="pv-overlay-note">3 月の定例会議</span>
        <div className="pv-floating-panel__actions">
          <Button
            tone="ghost"
            size="small"
            autoFocus
            onClick={() => setOpen(false)}
          >
            キャンセル
          </Button>
          <Button tone="danger" size="small" onClick={() => setOpen(false)}>
            削除する
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

function Draft() {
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
        ひな形として保存
      </Button>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="ひな形として保存"
        placement="top-start"
        holdsDraft
        className="pv-floating-panel"
      >
        <label className="pv-overlay-field">
          <span className="pv-overlay-field__label">ひな形の名前</span>
          <input
            className="pv-overlay-input"
            value={name}
            placeholder="週次の定例"
            autoFocus
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className="pv-floating-panel__actions">
          <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
            やめる
          </Button>
          <Button
            tone="primary"
            size="small"
            disabled={name.trim() === ""}
            onClick={() => setOpen(false)}
          >
            保存する
          </Button>
        </div>
      </FloatingPanel>
    </>
  );
}

function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            コメントを付ける
          </MenuItem>
        </MenuContent>
      </Menu>
      <FloatingPanel
        open={open}
        anchor={trigger}
        onClose={() => setOpen(false)}
        label="コメント"
        takesFocus
        className="pv-floating-panel"
      >
        <strong>コメント</strong>
        <span className="pv-overlay-note">
          メニューから開いても、フォーカスはこの面に移ります。
        </span>
      </FloatingPanel>
    </>
  );
}

function AtText() {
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
        見積もりは、利用者 40 名、契約 1
        年を前提に作り直すことになりました。導入は 4 月の第 2 週から始め、最初の
        2 週間は営業部だけで使います。文字を選ぶと、その位置に道具が出ます。
      </p>
      <FloatingPanel
        open={open}
        anchor={anchor}
        onClose={() => setOpen(false)}
        label="選んだ文字"
        placement="top"
        gap={8}
      >
        <div className="pv-floating-tools">
          <IconButton label="太字" size="small" onClick={() => setOpen(false)}>
            <Icon icon={Bold} />
          </IconButton>
          <IconButton
            label="マーカー"
            size="small"
            onClick={() => setOpen(false)}
          >
            <Icon icon={Highlighter} />
          </IconButton>
          <IconButton
            label="コメント"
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
  return (
    <>
      <DemoSection
        title="由应用控制"
        note="没有自己的触发器：open 和锚点由应用给出；Escape 关闭并把焦点还给锚点"
      >
        <DemoRow>
          <Confirm />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="保留草稿"
        note="holdsDraft：点击外面不会关闭，输入的内容不会丢"
      >
        <DemoRow>
          <Draft />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="从菜单打开"
        note="takesFocus：焦点进入面板，而不是回到按钮"
      >
        <DemoRow>
          <FromMenu />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="文字位置"
        note="锚点是虚拟元素：选中文字，面板出现在选区上方"
      >
        <DemoRow>
          <AtText />
        </DemoRow>
      </DemoSection>
    </>
  );
}
