import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { ChangingText } from "../../registry/ui/changing-text";
import { Icon } from "../../registry/ui/icon";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "変わる文字", zh: "变化的文字", en: "Changing text" },
  group: "motion",
  order: 3,
};

interface ChangingTexts {
  readonly figures: string;
  readonly figuresNote: string;
  readonly more: string;
  readonly less: string;
  readonly going: (count: number) => string;
  readonly price: string;
  readonly priceOf: (count: number) => string;
  readonly words: string;
  readonly wordsNote: string;
  readonly next: string;
  readonly states: readonly string[];
  readonly line: string;
  readonly lineNote: string;
  readonly tool: string;
}

const texts = defineTexts<ChangingTexts>({
  ja: {
    figures: "数字",
    figuresNote:
      "同じ文字はそのまま残り、変わった数字だけが入れ替わります。増えると下から、減ると上から現れます。続けて押しても途切れません。",
    more: "増やす",
    less: "減らす",
    going: (count) => `${count}人が参加`,
    price: "合計",
    priceOf: (count) => `${(count * 1280).toLocaleString("ja")}円`,
    words: "言葉",
    wordsNote: "長さが変わると、後ろの文字とボタンが滑らかについてきます。",
    next: "次へ",
    states: [
      "3月12日までに返信",
      "4月5日までに返信",
      "返信を受け取りました",
      "返信は不要です",
    ],
    line: "コマンド",
    lineNote: "共通する部分は動かないか、新しい位置へ滑ります。",
    tool: "ツール",
  },
  zh: {
    figures: "数字",
    figuresNote:
      "相同的字保持不动，只有变化的数字交替。增加时从下方出现，减少时从上方出现。连续点击也不会中断。",
    more: "增加",
    less: "减少",
    going: (count) => `${count} 人参加`,
    price: "合计",
    priceOf: (count) => `${(count * 68).toLocaleString("zh")} 元`,
    words: "文字",
    wordsNote: "长度变化时，后面的字和按钮会平滑地跟上。",
    next: "下一个",
    states: [
      "请在 3 月 12 日前回复",
      "请在 4 月 5 日前回复",
      "已收到回复",
      "无需回复",
    ],
    line: "命令",
    lineNote: "相同的部分留在原处，或滑到新的位置。",
    tool: "工具",
  },
  en: {
    figures: "Figures",
    figuresNote:
      "The letters both have stay, and only the digits that differ pass each other: from below when the figure grows, from above when it falls. Pressed again on the way, it goes on from what is seen.",
    more: "More",
    less: "Less",
    going: (count) => `${count} are coming`,
    price: "Total",
    priceOf: (count) => `$${(count * 24).toLocaleString("en")}`,
    words: "Words",
    wordsNote:
      "When the length changes, the letters after it and the button glide along.",
    next: "Next",
    states: [
      "Reply by March 12",
      "Reply by April 5",
      "Reply received",
      "No reply needed",
    ],
    line: "A command",
    lineNote: "What both share stays in place or slides to the new one.",
    tool: "Tool",
  },
});

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-xl)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

function Figures() {
  const t = useTexts(texts);
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label={t.less}
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label={t.more}
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <ChangingText style={figure} text={t.going(count)} />
      </div>
      <div style={row}>
        <span>{t.price}</span>
        <ChangingText style={figure} text={t.priceOf(count)} />
      </div>
    </div>
  );
}

function Words() {
  const t = useTexts(texts);
  const replies = t.states;
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <ChangingText text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        {t.next}
      </Button>
    </div>
  );
}

function Command() {
  const t = useTexts(texts);
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label={t.tool}
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <ChangingText render={<code />} text={commands[tool]} />
    </div>
  );
}

export default function ChangingTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.figures} note={t.figuresNote} of={Figures} />
      <Example title={t.words} note={t.wordsNote} of={Words} />
      <Example title={t.line} note={t.lineNote} of={Command} />
    </Examples>
  );
}
