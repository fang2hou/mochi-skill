import { useState } from "react";
import { CheckBox, CheckBoxGroup } from "../../registry/ui/check-box";
import { Choice } from "../../registry/ui/choice";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./check-box.css";

export const meta: DemoMeta = { title: "复选框", group: "输入", order: 10 };

const parts = [
  { id: "summary", name: "要点", note: "1ページ" },
  { id: "decisions", name: "決定事項と宿題", note: "2ページ" },
  { id: "transcript", name: "文字起こし", note: "24ページ" },
];
const ids = parts.map(({ id }) => id);

export default function CheckBoxDemo() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <>
      <DemoSection title="状态" note="勾是画出来的，离开时淡出">
        <DemoRow label="平常">
          <CheckBox label="選択する" />
          <CheckBox label="選択する" defaultChecked />
          <CheckBox label="すべて選択" indeterminate />
        </DemoRow>
        <DemoRow label="出错">
          <CheckBox label="同意する" data-invalid="" />
        </DemoRow>
        <DemoRow label="禁用">
          <CheckBox label="選択する" disabled />
          <CheckBox label="選択する" disabled defaultChecked />
          <CheckBox label="すべて選択" disabled indeterminate />
        </DemoRow>
      </DemoSection>

      <DemoSection title="带文字" note="点文字也有效">
        <Choice control={<CheckBox defaultChecked />}>
          会議の前に知らせる
        </Choice>
        <Choice
          control={<CheckBox />}
          description="開始の10分前に、メールとアプリの両方へ届きます"
        >
          参加者にも知らせる
        </Choice>
        <Choice control={<CheckBox disabled />}>録音を保存する</Choice>
      </DemoSection>

      <DemoSection title="场景：导出内容" note="第一行代表全部">
        <CheckBoxGroup
          className="pv-check-box-scene"
          aria-label="書き出す内容"
          value={chosen}
          onValueChange={setChosen}
          allValues={ids}
        >
          <Choice control={<CheckBox parent />}>
            <strong>すべて選択</strong>
          </Choice>
          {parts.map(({ id, name, note }) => (
            <Choice
              key={id}
              className="pv-check-box-scene__part"
              control={<CheckBox name={id} value={id} />}
              description={note}
            >
              {name}
            </Choice>
          ))}
        </CheckBoxGroup>
      </DemoSection>
    </>
  );
}
