import { useState } from "react";
import { SelectMenu } from "../../registry/ui/select-menu";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./select-menu.css";

export const meta: DemoMeta = {
  title: "数据选择框",
  group: "输入",
  order: 8,
};

const rooms = [
  { value: "north", label: "北館 3階 会議室" },
  { value: "south", label: "南館 1階 応接室" },
  { value: "online", label: "オンライン" },
] as const;

const plans = [
  {
    value: "light",
    label: "ライト",
    cells: ["¥980", "10 GB", "3名"],
  },
  {
    value: "standard",
    label: "スタンダード",
    tag: "既定",
    cells: ["¥2,400", "100 GB", "20名"],
  },
  {
    value: "team",
    label: "チーム",
    cells: ["¥7,800", "500 GB", "100名"],
  },
  {
    value: "enterprise",
    label: "エンタープライズ",
    cells: ["¥24,000", "2 TB", "無制限"],
  },
] as const;

const columns = { unit: "1か月あたり", names: ["料金", "容量", "人数"] };

export default function SelectMenuDemo() {
  const [room, setRoom] = useState<(typeof rooms)[number]["value"]>("north");
  const [plan, setPlan] = useState<(typeof plans)[number]["value"]>("standard");
  const [empty, setEmpty] = useState<(typeof rooms)[number]["value"]>();
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <>
      <DemoSection title="一组数据">
        <DemoRow label="已选">
          <SelectMenu
            label="場所"
            className="pv-select-menu"
            value={room}
            options={rooms}
            onValueChange={setRoom}
          />
        </DemoRow>
        <DemoRow label="未选">
          <SelectMenu
            label="場所"
            className="pv-select-menu"
            placeholder="場所を選択"
            value={empty}
            options={rooms}
            onValueChange={setEmpty}
          />
        </DemoRow>
        <DemoRow label="没有选项">
          <SelectMenu
            label="場所"
            className="pv-select-menu"
            placeholder="使える場所がありません"
            value={undefined}
            options={[]}
            onValueChange={() => undefined}
          />
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景：带列的表格" note="选之前就能比较每一行的数字">
        <div className="pv-select-menu-plan">
          <span>
            <strong>契約プラン</strong>
            <span>次回の請求 {chosen?.cells[0]}</span>
          </span>
          <SelectMenu
            label="契約プラン"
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
