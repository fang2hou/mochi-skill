import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { MinutesSince } from "../../registry/ui/minutes-since";
import { StableText } from "../../registry/ui/stable-text";
import { UiTextProvider } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
  uiLanguages,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "経過時間", zh: "计时", en: "Elapsed time" },
  group: "time",
  order: 2,
};

const texts = defineTexts({
  ja: {
    running: "動いている時計",
    runningNote: "数字だけが描き直され、秒が進んでも幅は変わりません。",
    minutes: "過ぎた分数",
    minutesNote: "15 秒ごとに更新します。",
    scene: "録音の時間",
    sceneNote: "止めるとそこで止まり、再開すると続きから進みます。",
    paused: "停止中",
    recording: "録音中",
    resume: "再開する",
    pause: "一時停止",
  },
  zh: {
    running: "正在走的计时",
    runningNote: "只有数字自己重绘，宽度不随秒数变化。",
    minutes: "过去的分钟",
    minutesNote: "每 15 秒更新一次。",
    scene: "录音时长",
    sceneNote: "暂停时停住，继续后接着数。",
    paused: "已暂停",
    recording: "录音中",
    resume: "继续",
    pause: "暂停",
  },
  en: {
    running: "A running clock",
    runningNote:
      "Only the figures are drawn again, and the width holds from second to second.",
    minutes: "Minutes gone by",
    minutesNote: "Brought up to date every 15 seconds.",
    scene: "Time of a recording",
    sceneNote: "It stops when you pause and goes on from there.",
    paused: "Paused",
    recording: "Recording",
    resume: "Resume",
    pause: "Pause",
  },
});

const minuteMs = 60_000;

export default function ElapsedTimeDemo() {
  const t = useTexts(texts);
  const [opened] = useState(Date.now);
  const [since, setSince] = useState(opened - 18 * minuteMs);
  const [pausedAt, setPausedAt] = useState<number>();
  const paused = pausedAt !== undefined;

  const toggle = () => {
    const now = Date.now();
    if (pausedAt === undefined) setPausedAt(now);
    else {
      setSince(since + now - pausedAt);
      setPausedAt(undefined);
    }
  };

  return (
    <>
      <DemoSection
        title={t.running}
        props={["ElapsedTime"]}
        note={t.runningNote}
      >
        <DemoRow>
          <ElapsedTime since={opened} />
          <ElapsedTime since={opened - 75 * minuteMs} />
        </DemoRow>
      </DemoSection>
      <DemoSection
        title={t.minutes}
        props={["MinutesSince"]}
        note={t.minutesNote}
      >
        {uiLanguages.map(([language, name]) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={name} lang={language}>
              <MinutesSince since={opened - 7 * minuteMs} />
              <MinutesSince since={opened - 42 * minuteMs} />
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <DemoRow>
          <Badge tone={paused ? "neutral" : "danger"} size="row">
            {paused ? t.paused : t.recording}{" "}
            <ElapsedTime since={since} until={pausedAt} />
          </Badge>
          <Button
            tone="ghost"
            size="small"
            leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
            onClick={toggle}
          >
            <StableText
              current={paused ? t.resume : t.pause}
              variants={[t.resume, t.pause]}
              align="center"
            />
          </Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}
