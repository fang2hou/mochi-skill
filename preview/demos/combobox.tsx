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
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンボボックス", zh: "组合框", en: "Combobox" },
  group: "inputs",
  order: 9,
};

const texts = defineTexts({
  ja: {
    cities: [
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
    ],
    typing: "入力しながら探す",
    typingNote: "変換を確定する Enter では選択されません。",
    chosen: "選択済み",
    disabled: "無効",
    city: "市",
    enterCity: "市を入力",
    inside: "開いてから探す",
    insideNote: "閉じているあいだは選択欄に見えます。",
    owner: "担当者",
    chooseOwner: "担当者を選択",
    byName: "名前で検索",
    none: "該当するメンバーはいません",
    invite: "メンバーを招待",
    scene: "参加者を選ぶ",
    sceneNote: "Backspace で直前の人を外し、左右キーで人の間を移動します。",
    guests: "参加者",
    addGuest: "参加者を追加",
    sendTo: (count: number) => `${count}名に案内を送ります`,
    sato: "佐藤 美咲",
    suzuki: "鈴木 健一",
    takahashi: "高橋 由美",
    tanaka: "田中 翔太",
    ito: "伊藤 さくら",
    watanabe: "渡辺 直樹",
    sales: "営業部",
    dev: "開発部",
    design: "デザイン室",
    hr: "人事部",
  },
  zh: {
    cities: [
      "北京市",
      "上海市",
      "天津市",
      "重庆市",
      "杭州市",
      "南京市",
      "苏州市",
      "成都市",
      "武汉市",
      "西安市",
      "广州市",
      "深圳市",
      "厦门市",
      "青岛市",
      "长沙市",
      "昆明市",
    ],
    typing: "边输入边找",
    typingNote: "输入法上屏时的 Enter 只确认文字，不会选中。",
    chosen: "已选",
    disabled: "禁用",
    city: "城市",
    enterCity: "输入城市",
    inside: "搜索在浮层里",
    insideNote: "平时是一个选择框。",
    owner: "负责人",
    chooseOwner: "选择负责人",
    byName: "按姓名搜索",
    none: "没有符合的成员",
    invite: "邀请成员",
    scene: "选择参会人",
    sceneNote: "Backspace 删除前一个，左右键在标签间移动。",
    guests: "参会人",
    addGuest: "添加参会人",
    sendTo: (count: number) => `将向 ${count} 人发送通知`,
    sato: "林 晓雯",
    suzuki: "陈 宇",
    takahashi: "赵 一帆",
    tanaka: "王 思远",
    ito: "周 可欣",
    watanabe: "吴 磊",
    sales: "销售部",
    dev: "研发部",
    design: "设计部",
    hr: "人事部",
  },
  en: {
    cities: [
      "Boston",
      "Chicago",
      "Dallas",
      "Denver",
      "Edinburgh",
      "Glasgow",
      "Leeds",
      "Liverpool",
      "London",
      "Manchester",
      "New York",
      "Oxford",
      "Portland",
      "San Diego",
      "Seattle",
      "Toronto",
    ],
    typing: "Search while typing",
    typingNote: "The Enter that confirms an input method never picks an item.",
    chosen: "Chosen",
    disabled: "Disabled",
    city: "City",
    enterCity: "Enter a city",
    inside: "Search inside the popup",
    insideNote: "Closed, it looks like a select.",
    owner: "Owner",
    chooseOwner: "Choose an owner",
    byName: "Search by name",
    none: "No such member",
    invite: "Invite a member",
    scene: "Choosing guests",
    sceneNote:
      "Backspace removes the last one, and the arrow keys move between them.",
    guests: "Guests",
    addGuest: "Add a guest",
    sendTo: (count: number) => `${count} people will be invited`,
    sato: "Maya Reed",
    suzuki: "Owen Clarke",
    takahashi: "Ines Duarte",
    tanaka: "Theo Lang",
    ito: "Ruth Okoye",
    watanabe: "Sam Weber",
    sales: "Sales",
    dev: "Engineering",
    design: "Design",
    hr: "People",
  },
});

type Person = {
  readonly value: string;
  readonly label: string;
  readonly team: string;
};

function Basic() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities}>
      <ComboboxInput
        placeholder={t.enterCity}
        aria-label={t.city}
        style={{ width: 260 }}
      />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function Chosen() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities} defaultValue={t.cities[4]}>
      <ComboboxInput aria-label={t.city} style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Combobox items={t.cities} defaultValue={t.cities[9]} disabled>
      <ComboboxInput aria-label={t.city} style={{ width: 260 }} />
      <ComboboxContent>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxContent>
    </Combobox>
  );
}

function Owner() {
  const t = useTexts(texts);
  const people: readonly Person[] = [
    { value: "sato", label: t.sato, team: t.sales },
    { value: "suzuki", label: t.suzuki, team: t.dev },
    { value: "takahashi", label: t.takahashi, team: t.design },
    { value: "tanaka", label: t.tanaka, team: t.dev },
    { value: "ito", label: t.ito, team: t.hr },
    { value: "watanabe", label: t.watanabe, team: t.sales },
  ];
  return (
    <Combobox items={people} defaultValue={people[2]}>
      <ComboboxTrigger aria-label={t.owner} style={{ width: 260 }}>
        <ComboboxValue placeholder={t.chooseOwner} />
      </ComboboxTrigger>
      <ComboboxContent
        search={t.byName}
        empty={t.none}
        foot={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Plus} />}
            style={{ width: "100%" }}
          >
            {t.invite}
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
  );
}

function Guests() {
  const t = useTexts(texts);
  const people: readonly Person[] = [
    { value: "sato", label: t.sato, team: t.sales },
    { value: "suzuki", label: t.suzuki, team: t.dev },
    { value: "takahashi", label: t.takahashi, team: t.design },
    { value: "tanaka", label: t.tanaka, team: t.dev },
    { value: "ito", label: t.ito, team: t.hr },
    { value: "watanabe", label: t.watanabe, team: t.sales },
  ];
  const [guests, setGuests] = useState<Person[]>(people.slice(0, 2));
  return (
    <div style={{ width: 440 }}>
      <Combobox
        multiple
        items={people}
        value={guests}
        onValueChange={setGuests}
      >
        <ComboboxChips<Person> aria-label={t.guests} placeholder={t.addGuest}>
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
      <p
        style={{
          margin: "var(--space-4) var(--space-6) 0",
          color: "var(--color-text-2)",
          fontSize: "var(--text-sm)",
        }}
      >
        {t.sendTo(guests.length)}
      </p>
    </div>
  );
}

export default function ComboboxDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.typing} note={t.typingNote} of={Basic} />
      <Example title={t.chosen} of={Chosen} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.inside} note={t.insideNote} of={Owner} />
      <Example title={t.scene} note={t.sceneNote} of={Guests} />
    </Examples>
  );
}
