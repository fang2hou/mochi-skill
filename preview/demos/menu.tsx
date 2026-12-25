import {
  Archive,
  Copy,
  FileDown,
  FileText,
  FolderInput,
  Link,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuChoices,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./menu.css";

export const meta: DemoMeta = { title: "菜单", group: "浮层", order: 6 };

type Order = "updated" | "created" | "title";

const orders: readonly { readonly value: Order; readonly label: string }[] = [
  { value: "updated", label: "更新が新しい順" },
  { value: "created", label: "作成が新しい順" },
  { value: "title", label: "タイトル順" },
];

const notes = [
  { title: "週次定例の議事録", updated: "今日 14:20" },
  { title: "新機能の要件メモ", updated: "昨日" },
  { title: "採用面談の振り返り", updated: "12月18日" },
] as const;

function RowMenu({ title }: { readonly title: string }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label={`${title}の操作`} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={`${title}の操作`}>
        <MenuItem>
          <Icon icon={Pencil} />
          名前を変更
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          複製
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FolderInput} />
            移動
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>会議</MenuItem>
            <MenuItem>企画</MenuItem>
            <MenuItem>採用</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          削除
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export default function MenuDemo() {
  const [order, setOrder] = useState<Order>("updated");
  const [density, setDensity] = useState("regular");
  const [showOwner, setShowOwner] = useState(true);
  const [showUpdated, setShowUpdated] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <DemoSection title="操作项" note="MenuItem · tone · disabled">
        <DemoRow label="按钮触发">
          <Menu>
            <MenuTrigger
              render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
            >
              新規作成
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={FileText} />
                空のノート
              </MenuItem>
              <MenuItem>
                <Icon icon={FileDown} />
                ファイルから読み込む
              </MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>操作</MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={Pencil} />
                編集
                <MenuShortcut>⌘E</MenuShortcut>
              </MenuItem>
              <MenuItem>
                <Icon icon={Copy} />
                複製
                <MenuShortcut>⌘D</MenuShortcut>
              </MenuItem>
              <MenuItem disabled>
                <Icon icon={Archive} />
                アーカイブ
              </MenuItem>
              <MenuSeparator />
              <MenuItem tone="danger">
                <Icon icon={Trash2} />
                削除
                <MenuShortcut>⌫</MenuShortcut>
              </MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
        <DemoRow label="图标触发">
          <Menu>
            <MenuTrigger
              render={
                <IconButton label="その他の操作">
                  <Icon icon={MoreHorizontal} size={20} />
                </IconButton>
              }
            />
            <MenuContent label="その他の操作">
              <MenuItem>
                <Icon icon={Share2} />
                共有
              </MenuItem>
              <MenuItem>
                <Icon icon={Link} />
                リンクをコピー
              </MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="选择"
        note="MenuChoices · MenuRadioItem · MenuCheckboxItem"
      >
        <DemoRow label="单选">
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              並び順
            </MenuTrigger>
            <MenuContent align="start">
              <MenuChoices
                label="並び順"
                value={order}
                options={orders}
                onChange={setOrder}
              />
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>表示</MenuTrigger>
            <MenuContent align="start">
              <MenuRadioGroup value={density} onValueChange={setDensity}>
                <MenuLabel>行の高さ</MenuLabel>
                <MenuRadioItem value="compact">コンパクト</MenuRadioItem>
                <MenuRadioItem value="regular">標準</MenuRadioItem>
                <MenuRadioItem value="relaxed">ゆったり</MenuRadioItem>
              </MenuRadioGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuLabel>表示する項目</MenuLabel>
                <MenuCheckboxItem
                  checked={showOwner}
                  onCheckedChange={setShowOwner}
                >
                  担当者
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={showUpdated}
                  onCheckedChange={setShowUpdated}
                >
                  更新日時
                </MenuCheckboxItem>
              </MenuGroup>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection title="子菜单与受控" note="MenuSub · open">
        <DemoRow label="子菜单">
          <Menu>
            <MenuTrigger render={<Button tone="secondary" />}>
              書き出す
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem>
                <Icon icon={Link} />
                リンクをコピー
              </MenuItem>
              <MenuSub>
                <MenuSubTrigger>
                  <Icon icon={FileDown} />
                  ファイルとして保存
                </MenuSubTrigger>
                <MenuSubContent>
                  <MenuItem>Markdown</MenuItem>
                  <MenuItem>PDF</MenuItem>
                  <MenuItem>Word</MenuItem>
                </MenuSubContent>
              </MenuSub>
            </MenuContent>
          </Menu>
        </DemoRow>
        <DemoRow label="受控">
          <Menu open={open} onOpenChange={setOpen}>
            <MenuTrigger render={<Button tone="ghost" />}>
              {open ? "開いています" : "閉じています"}
            </MenuTrigger>
            <MenuContent align="start">
              <MenuItem onClick={() => setOpen(false)}>閉じる</MenuItem>
            </MenuContent>
          </Menu>
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景" note="列表行的操作菜单">
        <ul className="pv-menu-list">
          {notes.map((note) => (
            <li key={note.title} className="pv-menu-list__row">
              <Icon icon={FileText} size={20} />
              <span className="pv-menu-list__title">{note.title}</span>
              <span className="pv-menu-list__time">{note.updated}</span>
              <RowMenu title={note.title} />
            </li>
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
