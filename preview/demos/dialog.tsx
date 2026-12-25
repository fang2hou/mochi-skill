import {
  Archive,
  CalendarPlus,
  FileText,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Upload,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./dialog.css";

export const meta: DemoMeta = { title: "对话框", group: "浮层", order: 1 };

function Basic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        議事録を共有
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Share2} size={20} />
          </DialogIcon>
          <DialogTitle>議事録を共有しますか？</DialogTitle>
          <DialogDescription>
            参加者の全員に、決定事項と宿題をまとめたメールを送ります。
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>キャンセル</DialogClose>
          <DialogClose
            render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
          >
            共有する
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Draft() {
  const [note, setNote] = useState("");
  return (
    <Dialog onOpenChange={(open) => open && setNote("")}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Pencil} />} />}
      >
        メモを書く
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">会議のメモ</DialogTitle>
          <DialogDescription>
            変換中の Escape は候補を閉じるだけで、この画面は閉じません。
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <label className="pv-overlay-field">
          <span className="pv-overlay-field__label">話したいこと</span>
          <textarea
            className="pv-overlay-input"
            rows={4}
            value={note}
            placeholder="来期の予算と、導入の時期について"
            onChange={(event) => setNote(event.target.value)}
          />
        </label>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>キャンセル</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={note.trim() === ""} />}
          >
            保存する
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <Dialog open={open} onOpenChange={setOpen} locked={running}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Upload} />} />}
      >
        用語集を取り込む
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Upload} size={20} />
          </DialogIcon>
          <DialogTitle>用語集を取り込みます</DialogTitle>
          <DialogDescription>
            {running
              ? "取り込んでいます。終わるまでこのままお待ちください。"
              : "128 件の用語を追加します。同じ名前の用語は上書きされます。"}
          </DialogDescription>
          <DialogCloseButton disabled={running} />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" disabled={running} />}>
            キャンセル
          </DialogClose>
          <Button
            tone="primary"
            disabled={running}
            onClick={() => setRunning(true)}
          >
            取り込む
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const agenda = ["前回の宿題の確認", "見積もりの前提", "導入までの日程"];

function Growing() {
  const [items, setItems] = useState(agenda.slice(0, 1));
  return (
    <Dialog onOpenChange={(open) => open && setItems(agenda.slice(0, 1))}>
      <DialogTrigger render={<Button tone="secondary" />}>
        議題を決める
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>議題</DialogTitle>
          <DialogDescription>
            行が増えても、枠は跳ねずに伸びます。
          </DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <ul className="pv-overlay-list">
          {items.map((item, index) => (
            <li key={item} className="pv-overlay-list__row">
              {item}
              <span className="pv-overlay-list__meta">
                {(index + 1) * 10} 分
              </span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button
            tone="ghost"
            disabled={items.length === 1}
            onClick={() => setItems(items.slice(0, -1))}
          >
            減らす
          </Button>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            disabled={items.length === agenda.length}
            onClick={() => setItems(agenda.slice(0, items.length + 1))}
          >
            議題を追加
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const minutes = [
  "見積もりは、利用者 40 名、契約 1 年を前提に作り直すことになりました。",
  "導入は 4 月の第 2 週から始め、最初の 2 週間は営業部だけで使います。",
  "既存の議事録は、直近 1 年分だけを移します。それより前のものは保管庫に残します。",
  "権限は部門ごとに分け、管理者は各部門に 1 名ずつ置きます。",
  "次回は 3 月 12 日。それまでに、情報システム部の確認を済ませます。",
  "費用の承認は、来週の部長会で諮ります。資料は金曜までに用意します。",
  "研修は 2 回に分け、1 回目は基本の操作、2 回目は検索と共有を扱います。",
  "問い合わせの窓口は、当面は導入を担当する 2 名が受けます。",
];

function Tall() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={FileText} />} />}
      >
        決定事項を読む
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">決定事項</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ScrollArea viewportClassName="pv-overlay-long">
            {[...minutes, ...minutes, ...minutes].map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </ScrollArea>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="primary" />}>閉じる</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Nested() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        次回の予定
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>次回の会議</PopoverTitle>
        <p className="pv-overlay-note">3 月 12 日（木）14:00 から 1 時間</p>
        <Dialog>
          <DialogTrigger render={<Button tone="secondary" size="small" />}>
            詳細を編集
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>次回の会議</DialogTitle>
              <DialogDescription>
                Escape は、いちばん上のものだけを閉じます。
              </DialogDescription>
              <DialogCloseButton />
            </DialogHeader>
            <ul className="pv-overlay-list">
              <li className="pv-overlay-list__row">
                見積もりの確認
                <Menu>
                  <MenuTrigger
                    render={
                      <IconButton label="操作" size="compact">
                        <Icon icon={MoreHorizontal} />
                      </IconButton>
                    }
                  />
                  <MenuContent>
                    <MenuItem>
                      <Icon icon={Pencil} />
                      名前を変える
                    </MenuItem>
                    <MenuItem>
                      <Icon icon={Archive} />
                      次回に回す
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            </ul>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button tone="ghost" />}>
                  取り消す
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>会議を取り消しますか？</DialogTitle>
                    <DialogDescription>
                      参加者に、取り消しの連絡が届きます。
                    </DialogDescription>
                    <DialogCloseButton />
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button tone="ghost" />}>
                      戻る
                    </DialogClose>
                    <DialogClose render={<Button tone="danger" />}>
                      取り消す
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button tone="primary" />}>
                保存する
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PopoverContent>
    </Popover>
  );
}

export default function DialogDemo() {
  return (
    <>
      <DemoSection title="基本" note="图标、标题、说明、关闭、等宽的按钮">
        <DemoRow>
          <Basic />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="输入"
        note="大标题；输入法组字时按 Escape 不会关闭；点击背景不会丢稿"
      >
        <DemoRow>
          <Draft />
        </DemoRow>
      </DemoSection>
      <DemoSection title="锁定" note="locked：执行中 Escape 和关闭按钮都无效">
        <DemoRow>
          <Locked />
        </DemoRow>
      </DemoSection>
      <DemoSection title="内容变化" note="打开时内容增减，高度平滑过渡">
        <DemoRow>
          <Growing />
          <Tall />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title="嵌套"
        note="气泡 → 对话框 → 菜单 / 对话框；Escape 一次只关一层，焦点回到触发处"
      >
        <DemoRow>
          <Nested />
        </DemoRow>
      </DemoSection>
    </>
  );
}
