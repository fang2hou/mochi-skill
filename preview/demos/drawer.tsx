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
  type DrawerSize,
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
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ドロワー", zh: "抽屉", en: "Drawer" },
  group: "overlays",
  order: 10,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    filtering: "絞り込み",
    sharing: "下から共有",
    sides: "出てくる向き",
    sidesNote: "縁に向かって引き戻すと閉じます。",
    right: "右から",
    left: "左から",
    bottom: "下から",
    top: "上から",
    sizes: "幅",
    sizesNote: "large は、フォームや表を含む詳細のための幅です。",
    regular: "標準",
    large: "広め",
    notices: "通知",
    noNotices: "新しい通知はありません。届いたらここに表示されます。",
    close: "閉じる",
    openSettings: "設定を開く",
    scene: "絞り込みと共有",
    sceneNote: "横からは項目の多い画面を、下からは短い操作を出します。",
    filter: "絞り込み",
    filterText: "一覧に表示する会議を期間と参加者で絞り込みます。",
    period: "期間",
    week: "この1週間",
    month: "この1か月",
    all: "すべての期間",
    guests: "参加者",
    sato: "佐藤",
    suzuki: "鈴木",
    takahashi: "高橋",
    tanaka: "田中",
    reset: "リセット",
    apply: "適用する",
    share: "共有",
    shareMinutes: "議事録を共有",
    shareText: "リンクを知っている参加者だけが閲覧できます。",
    cancel: "キャンセル",
    copyLink: "リンクをコピー",
  },
  zh: {
    basic: "基本用法",
    filtering: "筛选",
    sharing: "从底部分享",
    sides: "方向",
    sidesNote: "拖回边缘即可关闭。",
    right: "从右侧",
    left: "从左侧",
    bottom: "从底部",
    top: "从顶部",
    sizes: "宽度",
    sizesNote: "带表单或表格的详情用 large。",
    regular: "标准",
    large: "宽",
    notices: "通知",
    noNotices: "没有新通知。收到后会显示在这里。",
    close: "关闭",
    openSettings: "打开设置",
    scene: "筛选与分享",
    sceneNote: "内容多的从侧边打开，简短的操作从底部打开。",
    filter: "筛选",
    filterText: "按时间范围和参会人筛选列表中的会议。",
    period: "时间范围",
    week: "最近一周",
    month: "最近一个月",
    all: "全部时间",
    guests: "参会人",
    sato: "林晓雯",
    suzuki: "陈宇",
    takahashi: "赵一帆",
    tanaka: "王思远",
    reset: "重置",
    apply: "应用",
    share: "分享",
    shareMinutes: "分享会议纪要",
    shareText: "只有拿到链接的参会人才能查看。",
    cancel: "取消",
    copyLink: "复制链接",
  },
  en: {
    basic: "Basic",
    filtering: "Filtering",
    sharing: "Sharing from below",
    sides: "Side",
    sidesNote: "Drag it back to its edge to close it.",
    right: "From the right",
    left: "From the left",
    bottom: "From the bottom",
    top: "From the top",
    sizes: "Width",
    sizesNote: "Large is for a record with its form or a table.",
    regular: "Regular",
    large: "Large",
    notices: "Notifications",
    noNotices: "Nothing new. Notifications will show up here.",
    close: "Close",
    openSettings: "Open settings",
    scene: "Filtering and sharing",
    sceneNote:
      "From the side for a longer form, from the bottom for a short action.",
    filter: "Filter",
    filterText: "Choose which meetings to list, by period and guest.",
    period: "Period",
    week: "Past week",
    month: "Past month",
    all: "All time",
    guests: "Guests",
    sato: "Maya",
    suzuki: "Owen",
    takahashi: "Ines",
    tanaka: "Theo",
    reset: "Reset",
    apply: "Apply",
    share: "Share",
    shareMinutes: "Share the minutes",
    shareText: "Only guests with the link can read them.",
    cancel: "Cancel",
    copyLink: "Copy link",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {t.notices}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.notices}</DrawerTitle>
          <DrawerDescription>{t.noNotices}</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>{t.close}</DrawerClose>
          <Button tone="primary">{t.openSettings}</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  const t = useTexts(texts);
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.notices}</DrawerTitle>
          <DrawerDescription>{t.noNotices}</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>{t.close}</DrawerClose>
          <Button tone="primary">{t.openSettings}</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Sides() {
  const t = useTexts(texts);
  return (
    <Variants by="side">
      <Notices side="right" label={t.right} />
      <Notices side="left" label={t.left} />
      <Notices side="bottom" label={t.bottom} />
      <Notices side="top" label={t.top} />
    </Variants>
  );
}

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  const t = useTexts(texts);
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>{t.notices}</DrawerTitle>
          <DrawerDescription>{t.noNotices}</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>{t.close}</DrawerClose>
          <Button tone="primary">{t.openSettings}</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Sized size="regular" label={t.regular} />
      <Sized size="large" label={t.large} />
    </Variants>
  );
}

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

function Filtering() {
  const t = useTexts(texts);
  const periods = [
    { value: "week", label: t.week },
    { value: "month", label: t.month },
    { value: "all", label: t.all },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>([t.sato]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        {t.filter}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.filter}</DrawerTitle>
          <DrawerDescription>{t.filterText}</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">{t.period}</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuChoices
                  label={t.period}
                  value={period}
                  options={periods}
                  onChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">{t.guests}</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name={t.sato} chosen={chosen} onChange={setChosen} />
              <Guest name={t.suzuki} chosen={chosen} onChange={setChosen} />
              <Guest name={t.takahashi} chosen={chosen} onChange={setChosen} />
              <Guest name={t.tanaka} chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            {t.reset}
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            {t.apply}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Sharing() {
  const t = useTexts(texts);
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        {t.share}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t.shareMinutes}</DrawerTitle>
          <DrawerDescription>{t.shareText}</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>{t.cancel}</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            {t.copyLink}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export default function DrawerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sides} note={t.sidesNote} of={Sides} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.filtering} note={t.sceneNote} of={Filtering} />
      <Example title={t.sharing} of={Sharing} />
    </Examples>
  );
}
