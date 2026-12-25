import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { StableText } from "../../registry/ui/stable-text";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";

export const meta: DemoMeta = { title: "定宽文字", group: "展示", order: 3 };

const views = ["本文", "見出し", "番号付きリスト", "引用"] as const;

export default function StableTextDemo() {
  const [view, setView] = useState(0);
  const [running, setRunning] = useState(false);
  const current = views[view % views.length] ?? views[0];
  return (
    <>
      <DemoSection title="对齐" note="宽度始终等于最长的那个文字，点击切换">
        {(["start", "center", "end"] as const).map((align) => (
          <DemoRow key={align} label={align}>
            <Button tone="ghost" onClick={() => setView(view + 1)}>
              <StableText current={current} variants={views} align={align} />
            </Button>
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="场景" note="文字变化时，旁边的按钮不移动">
        <DemoRow>
          <Button
            tone="primary"
            leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
            onClick={() => setRunning(!running)}
          >
            <StableText
              current={running ? "一時停止" : "録音を再開する"}
              variants={["一時停止", "録音を再開する"]}
              align="center"
            />
          </Button>
          <Button tone="ghost">会議を終了</Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}
