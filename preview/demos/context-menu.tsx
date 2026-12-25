import {
  Copy,
  FileText,
  FolderInput,
  Link,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../../registry/ui/context-menu";
import { Icon } from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./context-menu.css";

export const meta: DemoMeta = { title: "右键菜单", group: "浮层", order: 7 };

const files = [
  "キックオフの議事録",
  "来期の計画メモ",
  "お客様インタビューのまとめ",
] as const;

function FileRow({ title }: { readonly title: string }) {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger className="pv-context-menu-row" render={<li />}>
        <Icon icon={FileText} size={20} />
        <span className="pv-context-menu-row__title">{title}</span>
        {pinned && <Icon icon={Pin} />}
      </ContextMenuTrigger>
      <ContextMenuContent label={`${title}の操作`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          名前を変更
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          複製
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            移動
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>会議</ContextMenuItem>
            <ContextMenuItem>企画</ContextMenuItem>
            <ContextMenuItem>調査</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          上部に固定
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          削除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default function ContextMenuDemo() {
  return (
    <>
      <DemoSection title="区域" note="右键，或在触屏上长按">
        <DemoRow>
          <ContextMenu>
            <ContextMenuTrigger className="pv-context-menu-area">
              ここを右クリック
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>
                <Icon icon={Copy} />
                コピー
                <ContextMenuShortcut>⌘C</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Icon icon={Link} />
                リンクをコピー
              </ContextMenuItem>
              <ContextMenuItem disabled>
                <Icon icon={Pencil} />
                編集
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景" note="列表的每一行都有自己的菜单">
        <ul className="pv-context-menu-list">
          {files.map((title) => (
            <FileRow key={title} title={title} />
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
