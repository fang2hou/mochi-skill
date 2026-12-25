import { useState } from "react";
import { SelectMenu } from "../../registry/ui/select-menu";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./select-menu.css";

export const meta: DemoMeta = {
  title: { ja: "表形式のセレクト", zh: "数据选择框", en: "Select menu" },
  group: "inputs",
  order: 8,
};

const texts = defineTexts({
  ja: {
    one: "一つの項目を選ぶ",
    chosenRow: "選択済み",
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
    one: "选择一项",
    chosenRow: "已选",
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
    one: "Choosing one",
    chosenRow: "Chosen",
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

export default function SelectMenuDemo() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ] as const;
  const plans = [
    {
      value: "light",
      label: t.light,
      cells: ["¥980", "10 GB", t.p3],
    },
    {
      value: "standard",
      label: t.standard,
      tag: t.usual,
      cells: ["¥2,400", "100 GB", t.p20],
    },
    {
      value: "team",
      label: t.team,
      cells: ["¥7,800", "500 GB", t.p100],
    },
    {
      value: "enterprise",
      label: t.enterprise,
      cells: ["¥24,000", "2 TB", t.unlimited],
    },
  ] as const;
  const columns = { unit: t.perMonth, names: [t.price, t.storage, t.people] };
  const [room, setRoom] = useState<(typeof rooms)[number]["value"]>("north");
  const [plan, setPlan] = useState<(typeof plans)[number]["value"]>("standard");
  const [empty, setEmpty] = useState<(typeof rooms)[number]["value"]>();
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <>
      <DemoSection title={t.one}>
        <DemoRow label={t.chosenRow}>
          <SelectMenu
            label={t.place}
            className="pv-select-menu"
            value={room}
            options={rooms}
            onValueChange={setRoom}
          />
        </DemoRow>
        <DemoRow label={t.notChosen}>
          <SelectMenu
            label={t.place}
            className="pv-select-menu"
            placeholder={t.choosePlace}
            value={empty}
            options={rooms}
            onValueChange={setEmpty}
          />
        </DemoRow>
        <DemoRow label={t.noOptions}>
          <SelectMenu
            label={t.place}
            className="pv-select-menu"
            placeholder={t.noPlace}
            value={undefined}
            options={[]}
            onValueChange={() => undefined}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-select-menu-plan">
          <span>
            <strong>{t.plan}</strong>
            <span>
              {t.nextBill} {chosen?.cells[0]}
            </span>
          </span>
          <SelectMenu
            label={t.plan}
            className="pv-select-menu"
            align="end"
            value={plan}
            options={plans}
            columns={columns}
            onValueChange={setPlan}
          />
        </div>
      </DemoSection>
    </>
  );
}
