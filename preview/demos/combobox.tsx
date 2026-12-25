import { Plus, User } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxTrigger,
  ComboboxValue,
} from "../../registry/ui/combobox";
import { Icon } from "../../registry/ui/icon";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./combobox.css";

export const meta: DemoMeta = { title: "组合框", group: "输入", order: 9 };

const cities = [
  "札幌市",
  "仙台市",
  "さいたま市",
  "千葉市",
  "横浜市",
  "川崎市",
  "新潟市",
  "静岡市",
  "名古屋市",
  "京都市",
  "大阪市",
  "神戸市",
  "岡山市",
  "広島市",
  "福岡市",
  "熊本市",
];

interface Person {
  readonly value: string;
  readonly label: string;
  readonly team: string;
}

const people: readonly Person[] = [
  { value: "sato", label: "佐藤 美咲", team: "営業部" },
  { value: "suzuki", label: "鈴木 健一", team: "開発部" },
  { value: "takahashi", label: "高橋 由美", team: "デザイン室" },
  { value: "tanaka", label: "田中 翔太", team: "開発部" },
  { value: "ito", label: "伊藤 さくら", team: "人事部" },
  { value: "watanabe", label: "渡辺 直樹", team: "営業部" },
];

export default function ComboboxDemo() {
  const [members, setMembers] = useState<Person[]>(people.slice(0, 2));
  return (
    <>
      <DemoSection
        title="边输入边找"
        note="输入法变换中的 Enter 只确认文字，不会选中"
      >
        <DemoRow label="空">
          <Combobox items={cities}>
            <ComboboxInput
              className="pv-combobox"
              aria-label="市"
              placeholder="市を入力"
            />
            <ComboboxContent>
              {(city: string) => (
                <ComboboxItem key={city} value={city}>
                  {city}
                </ComboboxItem>
              )}
            </ComboboxContent>
          </Combobox>
        </DemoRow>
        <DemoRow label="已选">
          <Combobox items={cities} defaultValue="横浜市">
            <ComboboxInput className="pv-combobox" aria-label="市" />
            <ComboboxContent>
              {(city: string) => (
                <ComboboxItem key={city} value={city}>
                  {city}
                </ComboboxItem>
              )}
            </ComboboxContent>
          </Combobox>
        </DemoRow>
        <DemoRow label="禁用">
          <Combobox items={cities} defaultValue="京都市" disabled>
            <ComboboxInput className="pv-combobox" aria-label="市" />
            <ComboboxContent>
              {(city: string) => (
                <ComboboxItem key={city} value={city}>
                  {city}
                </ComboboxItem>
              )}
            </ComboboxContent>
          </Combobox>
        </DemoRow>
      </DemoSection>

      <DemoSection title="搜索在浮层里" note="平时是一个选择框">
        <Combobox items={people} defaultValue={people[2]}>
          <ComboboxTrigger className="pv-combobox" aria-label="担当者">
            <ComboboxValue placeholder="担当者を選択" />
          </ComboboxTrigger>
          <ComboboxContent
            search="名前で検索"
            empty="該当するメンバーはいません"
            foot={
              <Button
                tone="plain"
                size="small"
                leading={<Icon icon={Plus} />}
                className="pv-combobox__add"
              >
                メンバーを招待
              </Button>
            }
          >
            {(person: Person) => (
              <ComboboxItem
                key={person.value}
                value={person}
                icon={User}
                description={person.team}
              >
                {person.label}
              </ComboboxItem>
            )}
          </ComboboxContent>
        </Combobox>
      </DemoSection>

      <DemoSection
        title="场景：选择参加者"
        note="Backspace 删除前一个，左右键在标签间移动"
      >
        <div className="pv-combobox-scene">
          <Combobox
            multiple
            items={people}
            value={members}
            onValueChange={setMembers}
          >
            <ComboboxChips<Person>
              aria-label="参加者"
              placeholder="参加者を追加"
            >
              {(chosen) =>
                chosen.map((person) => (
                  <ComboboxChip key={person.value}>{person.label}</ComboboxChip>
                ))
              }
            </ComboboxChips>
            <ComboboxContent>
              {(person: Person) => (
                <ComboboxItem
                  key={person.value}
                  value={person}
                  icon={User}
                  description={person.team}
                >
                  {person.label}
                </ComboboxItem>
              )}
            </ComboboxContent>
          </Combobox>
          <p>{members.length}名に案内を送ります</p>
        </div>
      </DemoSection>
    </>
  );
}
