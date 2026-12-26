import { AtSign, Copy, Eye, EyeOff, Link, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "テキスト入力", zh: "输入框", en: "Input" },
  group: "inputs",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withIcon: "アイコン付き",
    withUnit: "単位付き",
    withButton: "ボタン付き",
    passwordField: "パスワード",
    emailWrong: "tanaka@",
    mail: "name@example.jp",
    number: "会議番号",
    sizesNote:
      "高さは 40、36、32、28 px。角の丸みも高さとともに小さくなります。",
    scene: "議題を続けて追加する",
    sizes: "サイズ",
    meeting: "会議名",
    review: "四半期の振り返り",
    enterName: "会議名を入力",
    invalid: "エラー",
    readOnly: "読み取り専用",
    disabled: "無効",
    email: "メールアドレス",
    room: "会議室",
    room2: "第2会議室",
    budget: "予算",
    tax: "税込",
    password: "パスワード",
    hide: "隠す",
    show: "表示する",
    invite: "招待リンク",
    copy: "コピー",
    sceneNote: "Enter で追加します。変換を確定する Enter では追加されません。",
    lastTime: "前回の宿題の確認",
    nextTerm: "来期の体制について",
    addAgenda: "議題を追加",
    add: "追加",
  },
  zh: {
    basic: "基本用法",
    withIcon: "带图标",
    withUnit: "带单位",
    withButton: "带按钮",
    passwordField: "密码",
    emailWrong: "chen@",
    mail: "name@example.cn",
    number: "会议号",
    sizesNote: "高度依次为 40、36、32、28 px，圆角随高度一起变小。",
    scene: "连续添加议题",
    sizes: "尺寸",
    meeting: "会议名称",
    review: "季度回顾",
    enterName: "输入会议名称",
    invalid: "出错",
    readOnly: "只读",
    disabled: "禁用",
    email: "邮箱地址",
    room: "会议室",
    room2: "第二会议室",
    budget: "预算",
    tax: "含税",
    password: "密码",
    hide: "隐藏",
    show: "显示",
    invite: "邀请链接",
    copy: "复制",
    sceneNote: "按 Enter 添加；输入法上屏时的 Enter 不会触发。",
    lastTime: "确认上次的待办",
    nextTerm: "下一季度的分工",
    addAgenda: "添加议题",
    add: "添加",
  },
  en: {
    basic: "Basic",
    withIcon: "With an icon",
    withUnit: "With a unit",
    withButton: "With a button",
    passwordField: "Password",
    emailWrong: "james@",
    mail: "name@example.com",
    number: "Meeting number",
    sizesNote:
      "40, 36, 32 and 28 px high. The corner gets smaller with the height.",
    scene: "Adding to an agenda",
    sizes: "Sizes",
    meeting: "Meeting name",
    review: "Quarterly review",
    enterName: "Name the meeting",
    invalid: "Invalid",
    readOnly: "Read-only",
    disabled: "Disabled",
    email: "Email address",
    room: "Room",
    room2: "Room 2",
    budget: "Budget",
    tax: "incl. tax",
    password: "Password",
    hide: "Hide",
    show: "Show",
    invite: "Invite link",
    copy: "Copy",
    sceneNote:
      "Enter adds the item. The Enter that confirms an input method does not.",
    lastTime: "Follow-ups from last time",
    nextTerm: "Who does what next quarter",
    addAgenda: "Add an item",
    add: "Add",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Input
      aria-label={t.meeting}
      placeholder={t.enterName}
      style={{ width: 280 }}
    />
  );
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <Input
      type="email"
      aria-label={t.email}
      placeholder={t.mail}
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}

function WithUnit() {
  const t = useTexts(texts);
  return (
    <Input
      inputMode="numeric"
      aria-label={t.budget}
      defaultValue="1,280,000"
      leading="¥"
      trailing={t.tax}
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}

function WithButton() {
  const t = useTexts(texts);
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label={t.invite}
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label={t.copy}
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}

function Password() {
  const t = useTexts(texts);
  const [shown, setShown] = useState(false);
  return (
    <Input
      type={shown ? "text" : "password"}
      aria-label={t.password}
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
      style={{ width: 280 }}
    />
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Input
      aria-invalid
      aria-label={t.email}
      defaultValue={t.emailWrong}
      style={{ width: 280 }}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <Input
      readOnly
      aria-label={t.number}
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Input
      disabled
      aria-label={t.room}
      defaultValue={t.room2}
      style={{ width: 280 }}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Input size="large" aria-label={t.meeting} defaultValue={t.review} />
      <Input size="regular" aria-label={t.meeting} defaultValue={t.review} />
      <Input size="small" aria-label={t.meeting} defaultValue={t.review} />
      <Input size="compact" aria-label={t.meeting} defaultValue={t.review} />
    </Variants>
  );
}

function Agenda() {
  const t = useTexts(texts);
  const [items, setItems] = useState([t.lastTime, t.nextTerm]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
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
  );
}

export default function InputDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.withIcon} of={WithIcon} />
      <Example title={t.withUnit} of={WithUnit} />
      <Example title={t.withButton} of={WithButton} />
      <Example title={t.passwordField} of={Password} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.readOnly} of={ReadOnly} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={Agenda} />
    </Examples>
  );
}
