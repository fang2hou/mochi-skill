import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import { type DemoMeta, DemoRow, DemoSection } from "../src/demo";
import "./badge.css";

export const meta: DemoMeta = { title: "徽标", group: "展示", order: 1 };

const tones: readonly (readonly [BadgeTone, string])[] = [
  ["neutral", "下書き"],
  ["accent", "選択中"],
  ["success", "完了"],
  ["warning", "要確認"],
  ["danger", "期限切れ"],
  ["danger-strong", "失敗"],
  ["ai", "AI提案"],
];

const tasks: readonly (readonly [string, BadgeTone, string])[] = [
  ["見積書の金額を再確認する", "warning", "要確認"],
  ["次回の打ち合わせ日を決める", "success", "完了"],
  ["導入スケジュールを共有する", "danger", "2日超過"],
];

export default function BadgeDemo() {
  return (
    <>
      <DemoSection title="色调" note="tone，实色填充的状态标签">
        {(["regular", "row"] as const).map((size) => (
          <DemoRow key={size} label={size === "row" ? "row · 24" : "20"}>
            {tones.map(([tone, label]) => (
              <Badge key={tone} tone={tone} size={size}>
                {label}
              </Badge>
            ))}
          </DemoRow>
        ))}
      </DemoSection>
      <DemoSection title="带图标" note="图标一侧的内边距收窄，视觉上左右相等">
        <DemoRow>
          <Badge
            tone="success"
            size="row"
            leading={<Icon icon={Check} size={14} />}
          >
            保存済み
          </Badge>
          <Badge
            tone="warning"
            size="row"
            leading={<Icon icon={TriangleAlert} size={14} />}
          >
            残り3件
          </Badge>
          <Badge
            tone="danger"
            size="row"
            leading={<Icon icon={Mic} size={14} />}
          >
            録音中
          </Badge>
        </DemoRow>
      </DemoSection>
      <DemoSection title="场景" note="列表行尾的状态">
        <ul className="pv-badge-list">
          {tasks.map(([title, tone, label]) => (
            <li key={title}>
              <span>{title}</span>
              <Badge tone={tone}>{label}</Badge>
            </li>
          ))}
        </ul>
      </DemoSection>
    </>
  );
}
