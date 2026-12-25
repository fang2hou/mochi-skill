import { ChevronDown, Pin } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { CheckBox } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import {
  Surface,
  type SurfaceRadius,
  type SurfaceTone,
} from "../../registry/ui/surface";
import { Switch } from "../../registry/ui/switch";
import { Toggle } from "../../registry/ui/toggle";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./surface.css";

export const meta: DemoMeta = {
  title: { ja: "サーフェス", zh: "表面", en: "Surface" },
  group: "layout",
  order: 1,
};

const texts = defineTexts({
  ja: {
    tones: "色調",
    tonesNote: "中のスクロール領域の端も、同じ色に溶け込みます。",
    outline: "枠線",
    radius: "角の丸み",
    side: "一部だけ明るさを変える",
    sideNote:
      "クラスを付けた要素の中だけが切り替わり、そこから開くメニューも同じ明るさになります。",
    party: "年末の餅つき",
    joined: "参加",
    people: ["鈴木 健", "田中 葵", "高橋 蓮"],
    you: "あなた",
    answer: "参加の返事",
    yes: "行く",
    maybe: "未定",
    no: "行けない",
    note: "幹事への伝言",
    bring: "エプロンを持っていく",
    remind: "前日に知らせる",
    rice: "食べる個数",
    pin: "固定",
    send: "返事を送る",
    more: "その他",
    calendar: "予定表に追加",
    copy: "招待リンクをコピー",
    leave: "招待を断る",
  },
  zh: {
    tones: "色调",
    tonesNote: "里面的滚动区域，边缘也会淡入同一个颜色。",
    outline: "描边",
    radius: "圆角",
    side: "只切换一部分的明暗",
    sideNote: "只有带类名的元素内部会切换，从中打开的菜单也保持同样的明暗。",
    party: "年终捣年糕",
    joined: "参加",
    people: ["林 晓雯", "陈 志远", "周 子涵"],
    you: "你",
    answer: "是否参加",
    yes: "参加",
    maybe: "待定",
    no: "不参加",
    note: "给组织者留言",
    bring: "自带围裙",
    remind: "提前一天提醒",
    rice: "想吃几个",
    pin: "置顶",
    send: "提交回复",
    more: "更多",
    calendar: "加入日历",
    copy: "复制邀请链接",
    leave: "谢绝邀请",
  },
  en: {
    tones: "Tones",
    tonesNote: "A scroll area inside fades into the same colour.",
    outline: "Outline",
    radius: "Corners",
    side: "Switch one part only",
    sideNote:
      "Only the element with the class changes, and a menu opened from it keeps the same side.",
    party: "Year-end mochi making",
    joined: "Going",
    people: ["Emma Clark", "Noah Reed", "Mia Stone"],
    you: "You",
    answer: "Your answer",
    yes: "Going",
    maybe: "Maybe",
    no: "Can’t go",
    note: "A note to the host",
    bring: "Bring an apron",
    remind: "Remind me the day before",
    rice: "How many to eat",
    pin: "Pin",
    send: "Send reply",
    more: "More",
    calendar: "Add to calendar",
    copy: "Copy the invitation link",
    leave: "Decline the invitation",
  },
});

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];
const radii: readonly SurfaceRadius[] = [
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
];

function Invitation() {
  const t = useTexts(texts);
  const [answer, setAnswer] = useState("yes");
  return (
    <>
      <div className="pv-surface-side__row">
        <h4>{t.party}</h4>
        <Badge tone="accent">{t.joined}</Badge>
      </div>
      <AvatarGroup>
        {t.people.map((name) => (
          <Avatar key={name} name={name} size="small" />
        ))}
        <Avatar name={t.you} size="small" tone="accent">
          {t.you}
        </Avatar>
      </AvatarGroup>
      <SegmentedControl
        label={t.answer}
        fill
        options={[
          { value: "yes", label: t.yes },
          { value: "maybe", label: t.maybe },
          { value: "no", label: t.no },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label={t.note} placeholder={t.note} />
      <Slider label={t.rice} defaultValue={6} max={10} />
      <Choice control={<CheckBox defaultChecked />}>{t.bring}</Choice>
      <Choice control={<Switch defaultChecked />} controlAtEnd>
        {t.remind}
      </Choice>
      <div className="pv-surface-side__row">
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
        >
          {t.pin}
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                {t.more}
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>{t.calendar}</MenuItem>
            <MenuItem>{t.copy}</MenuItem>
            <MenuItem tone="danger">{t.leave}</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">{t.send}</Button>
      </div>
    </>
  );
}

export default function SurfaceDemo() {
  const t = useTexts(texts);

  return (
    <>
      <DemoSection title={t.tones} props={["tone"]} note={t.tonesNote}>
        <div className="pv-surface-grid">
          {tones.map((tone) => (
            <Surface
              key={tone}
              tone={tone}
              radius="control"
              className="pv-surface-tile"
            >
              {tone}
            </Surface>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.side} props={["dark", "light"]} note={t.sideNote}>
        <div className="pv-surface-sides">
          <div className="light pv-surface-side">
            <Surface tone="surface" className="pv-surface-side__card">
              <Invitation />
            </Surface>
          </div>
          <div className="dark pv-surface-side">
            <Surface tone="accent" className="pv-surface-side__card">
              <Invitation />
            </Surface>
          </div>
        </div>
      </DemoSection>
      <DemoSection title={t.outline} props={["outlined"]}>
        <div className="pv-surface-grid">
          {tones.map((tone) => (
            <Surface
              key={tone}
              tone={tone}
              radius="control"
              outlined
              className="pv-surface-tile"
            >
              {tone}
            </Surface>
          ))}
        </div>
      </DemoSection>
      <DemoSection title={t.radius} props={["radius"]}>
        <div className="pv-surface-grid">
          {radii.map((radius) => (
            <Surface
              key={radius}
              radius={radius}
              outlined
              className="pv-surface-tile pv-surface-tile--tall"
            >
              {radius}
            </Surface>
          ))}
        </div>
      </DemoSection>
    </>
  );
}
