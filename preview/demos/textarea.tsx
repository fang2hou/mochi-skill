import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Textarea } from "../../registry/ui/textarea";
import {
  DemoRow,
  DemoSection,
  type DemoMeta,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./textarea.css";

export const meta: DemoMeta = {
  title: { ja: "複数行テキスト", zh: "多行输入", en: "Textarea" },
  group: "inputs",
  order: 2,
};

const texts = defineTexts({
  ja: {
    memo: "先方は来月の導入を希望している。\n見積もりは2案で提出し、保守の範囲を分けて書く。\n次回は開発チームも同席する。",
    grows: "内容に合わせて伸びる",
    growsNote: "上限の行数まで伸び、そこから先は中でスクロールします。",
    empty: "空",
    fromOne: "1行から",
    over: "上限を超えた文",
    note: "メモ",
    notePlaceholder: "気づいたことを書き留める",
    short: "ひとこと",
    oneLine: "一行から始まり、書いた分だけ伸びます。",
    minutes: "議事メモ",
    states: "状態",
    invalid: "エラー",
    reason: "理由",
    undecided: "未定",
    readOnly: "読み取り専用",
    lastNotes: "前回のメモ",
    disabled: "無効",
    locked: "会議が終わると書き込めます。",
    scene: "コメントを残す",
    sceneNote: "⌘ と Enter で送信します。",
    comment: "コメント",
    write: "コメントを書く",
    send: "送信",
    none: "まだコメントはありません",
    left: (count: number) => `残り${count}字`,
  },
  zh: {
    memo: "对方希望下个月上线。\n报价给两个方案，维护范围单独写清楚。\n下次开发团队也一起参加。",
    grows: "随内容增高",
    growsNote: "先长到上限行数，再在里面滚动。",
    empty: "空",
    fromOne: "从一行起",
    over: "超出上限",
    note: "备忘",
    notePlaceholder: "随手记下想到的事",
    short: "一句话",
    oneLine: "从一行开始，写多少就长多少。",
    minutes: "会议记录",
    states: "状态",
    invalid: "出错",
    reason: "理由",
    undecided: "待定",
    readOnly: "只读",
    lastNotes: "上次的记录",
    disabled: "禁用",
    locked: "会议结束后可以填写。",
    scene: "留言",
    sceneNote: "按 ⌘ 与 Enter 发送。",
    comment: "评论",
    write: "写评论",
    send: "发送",
    none: "还没有评论",
    left: (count: number) => `还可以输入 ${count} 字`,
  },
  en: {
    memo: "They would like to go live next month.\nSend two quotes and list maintenance separately.\nThe developers join us next time.",
    grows: "Grows with the text",
    growsNote: "It grows to the last row allowed, then scrolls inside.",
    empty: "Empty",
    fromOne: "From one row",
    over: "Past the limit",
    note: "Notes",
    notePlaceholder: "Write down what you notice",
    short: "Short message",
    oneLine: "Starts at one row and grows as you write.",
    minutes: "Meeting notes",
    states: "States",
    invalid: "Invalid",
    reason: "Reason",
    undecided: "Not decided",
    readOnly: "Read-only",
    lastNotes: "Notes from last time",
    disabled: "Disabled",
    locked: "You can write here once the meeting is over.",
    scene: "Leaving a comment",
    sceneNote: "⌘ and Enter send it.",
    comment: "Comment",
    write: "Write a comment",
    send: "Send",
    none: "No comments yet",
    left: (count: number) => `${count} left`,
  },
});

const limit = 200;

export default function TextareaDemo() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <>
      <DemoSection
        title={t.grows}
        props={["minRows", "maxRows"]}
        note={t.growsNote}
      >
        <DemoRow label={t.empty}>
          <Textarea
            className="pv-textarea"
            aria-label={t.note}
            placeholder={t.notePlaceholder}
          />
        </DemoRow>
        <DemoRow label={t.fromOne}>
          <Textarea
            className="pv-textarea"
            aria-label={t.short}
            minRows={1}
            maxRows={5}
            defaultValue={t.oneLine}
          />
        </DemoRow>
        <DemoRow label={t.over}>
          <Textarea
            className="pv-textarea"
            aria-label={t.minutes}
            maxRows={5}
            defaultValue={[t.memo, t.memo, t.memo].join("\n")}
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.states}>
        <DemoRow label={t.invalid}>
          <Textarea
            className="pv-textarea"
            aria-label={t.reason}
            aria-invalid
            minRows={2}
            defaultValue={t.undecided}
          />
        </DemoRow>
        <DemoRow label={t.readOnly}>
          <Textarea
            className="pv-textarea"
            aria-label={t.lastNotes}
            readOnly
            minRows={2}
            defaultValue={t.memo}
          />
        </DemoRow>
        <DemoRow label={t.disabled}>
          <Textarea
            className="pv-textarea"
            aria-label={t.note}
            disabled
            minRows={2}
            defaultValue={t.locked}
          />
        </DemoRow>
      </DemoSection>

      <DemoSection title={t.scene} note={t.sceneNote}>
        <div className="pv-textarea-scene">
          <Textarea
            aria-label={t.comment}
            placeholder={t.write}
            minRows={2}
            maxRows={8}
            maxLength={limit}
            value={text}
            onValueChange={setText}
            onSubmit={send}
            foot={
              <>
                <span className="ui-tabular">
                  {t.left(limit - text.length)}
                </span>
                <Button
                  tone="primary"
                  size="small"
                  disabled={text.trim() === ""}
                  onClick={send}
                >
                  {t.send}
                </Button>
              </>
            }
          />
          <p className="pv-textarea-scene__sent" aria-live="polite">
            {sent === undefined ? t.none : sent}
          </p>
        </div>
      </DemoSection>
    </>
  );
}
