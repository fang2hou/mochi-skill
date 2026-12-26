import { Copy } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { DrawnCheck } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/code-block.css";
import "./code-block.css";

const texts = defineTexts({
  ja: { copy: "コピー", what: "おやつ", where: "3階" },
  zh: { copy: "复制", what: "下午茶", where: "三楼" },
  en: { copy: "Copy", what: "Tea", where: "Lobby" },
});

export default function CodeBlockScene() {
  const t = useTexts(texts);
  const beat = useBeats(180, 1300);
  return (
    <Scene name="code-block" beat={beat} ground="desk">
      <div className="ui-code-block ui-lined pv-tea">
        <div className="ui-code-block__head">
          <span className="ui-code-block__name">tea.ts</span>
          <IconButton
            label={t.copy}
            tone="plain"
            size="compact"
            tooltip={false}
            data-held={beat === 1 ? "" : undefined}
          >
            {beat === 2 ? <DrawnCheck size={16} /> : <Icon icon={Copy} />}
          </IconButton>
        </div>
        <pre className="ui-code-block__code">
          <code>
            <span>
              <i data-kind="name">remind</i>({"{"}
            </span>
            <span>
              {"  "}text: <i data-kind="string">"{t.what}"</i>,
            </span>
            <span data-marked>
              {"  "}time: <i data-kind="string">"15:30"</i>,
            </span>
            <span>
              {"  "}place: <i data-kind="string">"{t.where}"</i>,
            </span>
            <span>{"})"};</span>
          </code>
        </pre>
      </div>
    </Scene>
  );
}
