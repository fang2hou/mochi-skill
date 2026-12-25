import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { StableText } from "../../registry/ui/stable-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "幅の変わらない文字", zh: "定宽文字", en: "Stable text" },
  group: "display",
  order: 3,
};

const texts = defineTexts({
  ja: {
    align: "そろえ方",
    alignNote:
      "幅はいつもいちばん長い文字に合わせてあります。押すと切り替わります。",
    body: "本文",
    heading: "見出し",
    numbered: "番号付きリスト",
    quote: "引用",
    scene: "録音の操作",
    sceneNote: "文字が変わっても、隣のボタンは動きません。",
    pause: "一時停止",
    resume: "録音を再開する",
    end: "会議を終了",
  },
  zh: {
    align: "对齐",
    alignNote: "宽度始终等于最长的那一项。点击切换。",
    body: "正文",
    heading: "标题",
    numbered: "编号列表",
    quote: "引用",
    scene: "录音操作",
    sceneNote: "文字变化时，旁边的按钮不移动。",
    pause: "暂停",
    resume: "继续录音",
    end: "结束会议",
  },
  en: {
    align: "Alignment",
    alignNote:
      "The width is always that of the longest text. Press to change it.",
    body: "Body",
    heading: "Heading",
    numbered: "Numbered list",
    quote: "Quote",
    scene: "Recording controls",
    sceneNote: "When the text changes, the button beside it stays put.",
    pause: "Pause",
    resume: "Resume recording",
    end: "End meeting",
  },
});

export default function StableTextDemo() {
  const t = useTexts(texts);
  const views = [t.body, t.heading, t.numbered, t.quote] as const;
  const [view, setView] = useState(0);
  const [running, setRunning] = useState(false);
  const current = views[view % views.length] ?? views[0];
  return (
    <>
      <DemoSection title={t.align} props={["align"]} note={t.alignNote}>
        {(["start", "center", "end"] as const).map((align) => (
          <DemoRow key={align} name={align}>
            <Button tone="ghost" onClick={() => setView(view + 1)}>
              <StableText current={current} variants={views} align={align} />
            </Button>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <DemoRow>
          <Button
            tone="primary"
            leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
            onClick={() => setRunning(!running)}
          >
            <StableText
              current={running ? t.pause : t.resume}
              variants={[t.pause, t.resume]}
              align="center"
            />
          </Button>
          <Button tone="ghost">{t.end}</Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}
