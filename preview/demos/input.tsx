import { AtSign, Copy, Eye, EyeOff, Link, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import type { FieldSize } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./input.css";

export const meta: DemoMeta = { title: "输入框", group: "输入", order: 1 };

const sizes: readonly (readonly [FieldSize, string])[] = [
  ["large", "40"],
  ["regular", "36"],
  ["small", "32"],
  ["compact", "28"],
];

export default function InputDemo() {
  const [shown, setShown] = useState(false);
  const [agenda, setAgenda] = useState<readonly string[]>([
    "前回の宿題の確認",
    "来期の体制について",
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
      <DemoSection
        title="尺寸"
        note="圆角随高度：40 → 14，36 与 32 → 10，28 → 8"
      >
        {sizes.map(([size, height]) => (
          <DemoRow key={size} label={`${size} · ${height}px`}>
            <Input
              size={size}
              className="pv-input-field"
              aria-label="会議名"
              defaultValue="四半期の振り返り"
            />
            <Input
              size={size}
              className="pv-input-field"
              aria-label="会議名"
              placeholder="会議名を入力"
            />
          </DemoRow>
        ))}
      </DemoSection>

      <DemoSection title="状态">
        <DemoRow label="出错">
          <Input
            className="pv-input-field"
            aria-label="メールアドレス"
            aria-invalid
            defaultValue="tanaka@"
          />
        </DemoRow>
        <DemoRow label="只读">
          <Input
            className="pv-input-field"
            aria-label="会議番号"
            readOnly
            defaultValue="4821-7703"
          />
        </DemoRow>
        <DemoRow label="禁用">
          <Input
            className="pv-input-field"
            aria-label="会議室"
            disabled
            defaultValue="第2会議室"
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title="前后内容" note="图标、单位、按钮">
        <DemoRow label="图标">
          <Input
            className="pv-input-field"
            aria-label="メールアドレス"
            type="email"
            leading={<Icon icon={AtSign} />}
            placeholder="name@example.jp"
          />
        </DemoRow>
        <DemoRow label="单位">
          <Input
            className="pv-input-field"
            inputClassName="ui-tabular"
            aria-label="予算"
            inputMode="numeric"
            leading="¥"
            trailing="税込"
            defaultValue="1,280,000"
          />
        </DemoRow>
        <DemoRow label="按钮">
          <Input
            className="pv-input-field"
            aria-label="パスワード"
            type={shown ? "text" : "password"}
            defaultValue="asagao-2048"
            trailing={
              <IconButton
                label={shown ? "隠す" : "表示する"}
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
            aria-label="招待リンク"
            readOnly
            leading={<Icon icon={Link} />}
            defaultValue="https://meet.example.jp/r/4821-7703"
            trailing={
              <IconButton label="コピー" tone="plain" size="small">
                <Icon icon={Copy} />
              </IconButton>
            }
          />
        </DemoRow>
      </DemoSection>

      <DemoSection
        title="场景：连续添加"
        note="按 Enter 添加；输入法确认变换的 Enter 不会添加"
      >
        <div className="pv-input-scene">
          <ul className="pv-input-scene__list">
            {agenda.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Input
            aria-label="議題を追加"
            placeholder="議題を追加"
            value={text}
            onValueChange={setText}
            onEnter={add}
            trailing={
              <IconButton
                label="追加"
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
