import { Play } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { MinutesSince } from "../../registry/ui/minutes-since";
import { StableText } from "../../registry/ui/stable-text";
import { type UiLanguage, UiTextProvider } from "../../registry/ui/ui-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";

export const meta: DemoMeta = { title: "计时", group: "时间", order: 2 };

const languages: readonly UiLanguage[] = ["ja", "zh", "en"];
const minuteMs = 60_000;

export default function ElapsedTimeDemo() {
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
        title="ElapsedTime"
        note="只有数字自己重绘，宽度不随秒数变化"
      >
        <DemoRow>
          <ElapsedTime since={opened} />
          <ElapsedTime since={opened - 75 * minuteMs} />
        </DemoRow>
      </DemoSection>
      <DemoSection title="MinutesSince" note="每 15 秒更新一次">
        {languages.map((language) => (
          <UiTextProvider key={language} language={language}>
            <DemoRow label={language}>
              <MinutesSince since={opened - 7 * minuteMs} />
              <MinutesSince since={opened - 42 * minuteMs} />
            </DemoRow>
          </UiTextProvider>
        ))}
      </DemoSection>
      <DemoSection title="场景" note="暂停时停住，继续后接着数">
        <DemoRow>
          <Badge tone={paused ? "neutral" : "danger"} size="row">
            {paused ? "停止中 " : "録音中 "}
            <ElapsedTime since={since} until={pausedAt} />
          </Badge>
          <Button
            tone="ghost"
            size="small"
            leading={paused ? <Icon icon={Play} /> : <PauseGlyph size={16} />}
            onClick={toggle}
          >
            <StableText
              current={paused ? "再開する" : "一時停止"}
              variants={["再開する", "一時停止"]}
              align="center"
            />
          </Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}
