import { Link, ListFilter, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "../../registry/ui/drawer";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuChoices,
  MenuContent,
  MenuTrigger,
} from "../../registry/ui/menu";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./drawer.css";

export const meta: DemoMeta = { title: "抽屉", group: "浮层", order: 10 };

const sides: readonly (readonly [DrawerSide, string])[] = [
  ["right", "右から"],
  ["left", "左から"],
  ["bottom", "下から"],
  ["top", "上から"],
];

type Period = "week" | "month" | "all";

const periods: readonly { readonly value: Period; readonly label: string }[] = [
  { value: "week", label: "この1週間" },
  { value: "month", label: "この1か月" },
  { value: "all", label: "すべての期間" },
];

const members = ["佐藤", "鈴木", "高橋", "田中"] as const;

function FilterDrawer() {
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>("month");
  const [chosen, setChosen] = useState<readonly string[]>(["佐藤"]);
  const toggle = (name: string) =>
    setChosen((now) =>
      now.includes(name) ? now.filter((each) => each !== name) : [...now, name],
    );
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        絞り込み
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>絞り込み</DrawerTitle>
          <DrawerDescription>
            一覧に表示する会議を期間と参加者で絞り込みます。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody className="pv-drawer-fields">
          <div className="pv-drawer-field">
            <span className="ui-label">期間</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuChoices
                  label="期間"
                  value={period}
                  options={periods}
                  onChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div className="pv-drawer-field">
            <span className="ui-label">参加者</span>
            <div className="pv-drawer-members">
              {members.map((name) => (
                <Button
                  key={name}
                  tone={chosen.includes(name) ? "primary" : "secondary"}
                  size="small"
                  aria-pressed={chosen.includes(name)}
                  onClick={() => toggle(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            リセット
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            適用する
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export default function DrawerDemo() {
  return (
    <>
      <DemoSection title="方向" note="side · 可以拖回边缘关闭">
        <DemoRow>
          {sides.map(([side, label]) => (
            <Drawer key={side} side={side}>
              <DrawerTrigger render={<Button tone="secondary" />}>
                {label}
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>通知</DrawerTitle>
                  <DrawerDescription>
                    新しい通知はありません。届いたらここに表示されます。
                  </DrawerDescription>
                  <DrawerClose />
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose render={<Button tone="ghost" />}>
                    閉じる
                  </DrawerClose>
                  <Button tone="primary">設定を開く</Button>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          ))}
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="场景"
        note="侧边筛选面板，里面还有菜单；底部的分享面板"
      >
        <DemoRow>
          <FilterDrawer />
          <Drawer side="bottom">
            <DrawerTrigger
              render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
            >
              共有
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>議事録を共有</DrawerTitle>
                <DrawerDescription>
                  リンクを知っている参加者だけが閲覧できます。
                </DrawerDescription>
                <DrawerClose />
              </DrawerHeader>
              <DrawerFooter>
                <DrawerClose render={<Button tone="ghost" />}>
                  キャンセル
                </DrawerClose>
                <Button tone="primary" leading={<Icon icon={Link} />}>
                  リンクをコピー
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </DemoRow>
      </DemoSection>
    </>
  );
}
