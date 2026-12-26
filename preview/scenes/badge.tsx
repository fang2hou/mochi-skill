import { Badge } from "../../registry/ui/badge";
import { ChangingText } from "../../registry/ui/changing-text";
import { Scene, useBeats } from "../src/scene";
import "./badge.css";

export default function BadgeScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="badge" beat={beat} ground="gold">
      <div className="pv-post">
        <svg viewBox="0 0 148 100" aria-hidden>
          <rect width="148" height="100" rx="14" />
          <path d="M6 10 64 56q10 8 20 0L142 10" />
        </svg>
        <Badge tone="danger-strong">
          <ChangingText text={beat === 1 ? "4" : "3"} />
        </Badge>
      </div>
    </Scene>
  );
}
