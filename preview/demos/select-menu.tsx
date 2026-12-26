import { useState } from "react";
import { SelectMenu } from "../../registry/ui/select-menu";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "表形式のセレクト", zh: "数据选择框", en: "Select menu" },
  group: "inputs",
  order: 8,
};

const texts = defineTexts({
  ja: {
    one: "基本",
    disabled: "無効",
    sizes: "サイズ",
    notChosen: "未選択",
    noOptions: "選択肢なし",
    place: "場所",
    choosePlace: "場所を選択",
    noPlace: "使える場所がありません",
    north: "北館 3階 会議室",
    south: "南館 1階 応接室",
    online: "オンライン",
    scene: "プランの比較",
    sceneNote: "選ぶ前に、各行の数字を見比べられます。",
    light: "ライト",
    standard: "スタンダード",
    usual: "既定",
    team: "チーム",
    enterprise: "エンタープライズ",
    p3: "3名",
    p20: "20名",
    p100: "100名",
    unlimited: "無制限",
    perMonth: "1か月あたり",
    price: "料金",
    storage: "容量",
    people: "人数",
    plan: "契約プラン",
    nextBill: "次回の請求",
  },
  zh: {
    one: "基本用法",
    disabled: "禁用",
    sizes: "尺寸",
    notChosen: "未选",
    noOptions: "没有选项",
    place: "地点",
    choosePlace: "选择地点",
    noPlace: "没有可用的地点",
    north: "北楼 3 层会议室",
    south: "南楼 1 层接待室",
    online: "线上",
    scene: "比较套餐",
    sceneNote: "选之前就能比较每一行的数字。",
    light: "轻量版",
    standard: "标准版",
    usual: "默认",
    team: "团队版",
    enterprise: "企业版",
    p3: "3 人",
    p20: "20 人",
    p100: "100 人",
    unlimited: "不限",
    perMonth: "每月",
    price: "价格",
    storage: "容量",
    people: "人数",
    plan: "套餐",
    nextBill: "下次账单",
  },
  en: {
    one: "Basic",
    disabled: "Disabled",
    sizes: "Sizes",
    notChosen: "Not chosen",
    noOptions: "No options",
    place: "Place",
    choosePlace: "Choose a place",
    noPlace: "No place available",
    north: "North wing, floor 3",
    south: "South wing, floor 1",
    online: "Online",
    scene: "Comparing plans",
    sceneNote: "You can compare the figures before you choose.",
    light: "Light",
    standard: "Standard",
    usual: "Default",
    team: "Team",
    enterprise: "Enterprise",
    p3: "3",
    p20: "20",
    p100: "100",
    unlimited: "Unlimited",
    perMonth: "Per month",
    price: "Price",
    storage: "Storage",
    people: "People",
    plan: "Plan",
    nextBill: "Next bill",
  },
});

function Basic() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label={t.place}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function Placeholder() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label={t.place}
        placeholder={t.choosePlace}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function NoOptions() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label={t.place}
        placeholder={t.noPlace}
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SelectMenu
        label={t.place}
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <Variants by="size" wide>
      <SelectMenu
        size="large"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="regular"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="small"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SelectMenu
        size="compact"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </Variants>
  );
}

function Plans() {
  const t = useTexts(texts);
  const plans = [
    { value: "light", label: t.light, cells: ["¥980", "10 GB", t.p3] },
    {
      value: "standard",
      label: t.standard,
      tag: t.usual,
      cells: ["¥2,400", "100 GB", t.p20],
    },
    { value: "team", label: t.team, cells: ["¥7,800", "500 GB", t.p100] },
    {
      value: "enterprise",
      label: t.enterprise,
      cells: ["¥24,000", "2 TB", t.unlimited],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>{t.plan}</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-sm)" }}
        >
          {t.nextBill} {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <SelectMenu
          label={t.plan}
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: t.perMonth, names: [t.price, t.storage, t.people] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}

export default function SelectMenuDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.one} of={Basic} />
      <Example title={t.notChosen} of={Placeholder} />
      <Example title={t.noOptions} of={NoOptions} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={Plans} />
    </Examples>
  );
}
