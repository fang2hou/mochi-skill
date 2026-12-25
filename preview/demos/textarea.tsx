import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Textarea } from "../../registry/ui/textarea";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./textarea.css";

export const meta: DemoMeta = { title: "多行输入", group: "输入", order: 2 };

const memo = `先方は来月の導入を希望している。
見積もりは2案で提出し、保守の範囲を分けて書く。
次回は開発チームも同席する。`;

const limit = 200;

export default function TextareaDemo() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <>
      <DemoSection title="随内容增高" note="先长到 maxRows，再在里面滚动">
        <DemoRow label="空">
          <Textarea
            className="pv-textarea"
            aria-label="メモ"
            placeholder="気づいたことを書き留める"
          />
        </DemoRow>
        <DemoRow label="一行起">
          <Textarea
            className="pv-textarea"
            aria-label="ひとこと"
            minRows={1}
            maxRows={5}
            defaultValue="一行から始まり、書いた分だけ伸びます。"
          />
        </DemoRow>
        <DemoRow label="超出">
          <Textarea
            className="pv-textarea"
            aria-label="議事メモ"
            maxRows={5}
            defaultValue={`${memo}\n${memo}\n${memo}`}
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title="状态">
        <DemoRow label="出错">
          <Textarea
            className="pv-textarea"
            aria-label="理由"
            aria-invalid
            minRows={2}
            defaultValue="未定"
          />
        </DemoRow>
        <DemoRow label="只读">
          <Textarea
            className="pv-textarea"
            aria-label="前回のメモ"
            readOnly
            minRows={2}
            defaultValue={memo}
          />
        </DemoRow>
        <DemoRow label="禁用">
          <Textarea
            className="pv-textarea"
            aria-label="メモ"
            disabled
            minRows={2}
            defaultValue="会議が終わると書き込めます。"
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景：留言" note="⌘ + Enter 发送">
        <div className="pv-textarea-scene">
          <Textarea
            aria-label="コメント"
            placeholder="コメントを書く"
            minRows={2}
            maxRows={8}
            maxLength={limit}
            value={text}
            onValueChange={setText}
            onSubmit={send}
            foot={
              <>
                <span className="ui-tabular">
                  {text.length} / {limit}
                </span>
                <Button
                  tone="primary"
                  size="small"
                  disabled={text.trim() === ""}
                  onClick={send}
                >
                  送信
                </Button>
              </>
            }
          />
          <p className="pv-textarea-scene__sent" aria-live="polite">
            {sent === undefined ? "まだコメントはありません" : sent}
          </p>
        </div>
      </DemoSection>
    </>
  );
}
