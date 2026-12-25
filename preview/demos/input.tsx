import { AtSign, Copy, Eye, EyeOff, Link, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import type { FieldSize } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./input.css";

export const meta: DemoMeta = {
  title: { ja: "テキスト入力", zh: "输入框", en: "Input" },
  group: "inputs",
  order: 1,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "角の丸みは高さとともに小さくなります。",
    meeting: "会議名",
    review: "四半期の振り返り",
    enterName: "会議名を入力",
    states: "状態",
    invalid: "エラー",
    readOnly: "読み取り専用",
    disabled: "無効",
    email: "メールアドレス",
    number: "会議番号",
    room: "会議室",
    room2: "第2会議室",
    around: "前後に置くもの",
    icon: "アイコン",
    unit: "単位",
    button: "ボタン",
    budget: "予算",
    tax: "税込",
    password: "パスワード",
    hide: "隠す",
    show: "表示する",
    invite: "招待リンク",
    copy: "コピー",
    scene: "議題の追加",
    sceneNote: "Enter で追加します。変換を確定する Enter では追加されません。",
    lastTime: "前回の宿題の確認",
    nextTerm: "来期の体制について",
    addAgenda: "議題を追加",
    add: "追加",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "圆角随高度一起变小。",
    meeting: "会议名称",
    review: "季度回顾",
    enterName: "输入会议名称",
    states: "状态",
    invalid: "出错",
    readOnly: "只读",
    disabled: "禁用",
    email: "邮箱地址",
    number: "会议号",
    room: "会议室",
    room2: "第二会议室",
    around: "前后内容",
    icon: "图标",
    unit: "单位",
    button: "按钮",
    budget: "预算",
    tax: "含税",
    password: "密码",
    hide: "隐藏",
    show: "显示",
    invite: "邀请链接",
    copy: "复制",
    scene: "连续添加议题",
    sceneNote: "按 Enter 添加；输入法上屏时的 Enter 不会触发。",
    lastTime: "确认上次的待办",
    nextTerm: "下一季度的分工",
    addAgenda: "添加议题",
    add: "添加",
  },
  en: {
    sizes: "Sizes",
    sizesNote: "The corner gets smaller with the height.",
    meeting: "Meeting name",
    review: "Quarterly review",
    enterName: "Name the meeting",
    states: "States",
    invalid: "Invalid",
    readOnly: "Read-only",
    disabled: "Disabled",
    email: "Email address",
    number: "Meeting number",
    room: "Room",
    room2: "Room 2",
    around: "Before and after",
    icon: "Icon",
    unit: "Unit",
    button: "Button",
    budget: "Budget",
    tax: "incl. tax",
    password: "Password",
    hide: "Hide",
    show: "Show",
    invite: "Invite link",
    copy: "Copy",
    scene: "Adding to an agenda",
    sceneNote:
      "Enter adds the item. The Enter that confirms an input method does not.",
    lastTime: "Follow-ups from last time",
    nextTerm: "Who does what next quarter",
    addAgenda: "Add an item",
    add: "Add",
  },
});

const sizes: readonly (readonly [FieldSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
];

export default function InputDemo() {
  const t = useTexts(texts);
  const [shown, setShown] = useState(false);
  const [agenda, setAgenda] = useState<readonly string[]>([
    t.lastTime,
    t.nextTerm,
  ]);
  const [text, setText] = useState("");
  const add = () => {
    const next = text.trim();
    if (next === "") return;
    setAgenda([...agenda, next]);
    setText("");
  };
  return (
    <>
      <DemoSection title={t.sizes} note={t.sizesNote}>
        {sizes.map(([size, height]) => (
          <DemoRow key={size} name={size} measure={`${height}px`}>
            <Input
              size={size}
              className="pv-input-field"
              aria-label={t.meeting}
              defaultValue={t.review}
            />
            <Input
              size={size}
              className="pv-input-field"
              aria-label={t.meeting}
              placeholder={t.enterName}
            />
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection title={t.states}>
        <DemoRow label={t.invalid}>
          <Input
            className="pv-input-field"
            aria-label={t.email}
            aria-invalid
            defaultValue="tanaka@"
          />
        </DemoRow>
        <DemoRow label={t.readOnly}>
          <Input
            className="pv-input-field"
            aria-label={t.number}
            readOnly
            defaultValue="4821-7703"
          />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <Input
            className="pv-input-field"
            aria-label={t.room}
            disabled
            defaultValue={t.room2}
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.around} props={["leading", "trailing"]}>
        <DemoRow label={t.icon}>
          <Input
            className="pv-input-field"
            aria-label={t.email}
            type="email"
            leading={<Icon icon={AtSign} />}
            placeholder="name@example.jp"
          />
        </DemoRow>
        <DemoRow label={t.unit}>
          <Input
            className="pv-input-field"
            inputClassName="ui-tabular"
            aria-label={t.budget}
            inputMode="numeric"
            leading="¥"
            trailing={t.tax}
            defaultValue="1,280,000"
          />
        </DemoRow>
        <DemoRow label={t.button}>
          <Input
            className="pv-input-field"
            aria-label={t.password}
            type={shown ? "text" : "password"}
            defaultValue="asagao-2048"
            trailing={
              <IconButton
                label={shown ? t.hide : t.show}
                tone="plain"
                size="compact"
                onClick={() => setShown(!shown)}
              >
                <Icon icon={shown ? EyeOff : Eye} />
              </IconButton>
            }
          />
          <Input
            size="large"
            className="pv-input-link"
            aria-label={t.invite}
            readOnly
            leading={<Icon icon={Link} />}
            defaultValue="https://meet.example.jp/r/4821-7703"
            trailing={
              <IconButton label={t.copy} tone="plain" size="small">
                <Icon icon={Copy} />
              </IconButton>
            }
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-input-scene">
          <ul className="pv-input-scene__list">
            {agenda.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Input
            aria-label={t.addAgenda}
            placeholder={t.addAgenda}
            value={text}
            onValueChange={setText}
            onEnter={add}
            trailing={
              <IconButton
                label={t.add}
                tone="plain"
                size="compact"
                disabled={text.trim() === ""}
                onClick={add}
              >
                <Icon icon={Plus} />
              </IconButton>
            }
          />
        </div>
      </DemoSection>
    </>
  );
}
