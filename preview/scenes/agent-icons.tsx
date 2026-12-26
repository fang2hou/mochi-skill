import { AgentIcon, SubAgentIcon } from "../../registry/ui/agent-icons";
import { Scene, useBeats } from "../src/scene";
import "./agent-icons.css";

export default function AgentIconsScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="agent-icons" beat={beat} ground="gold">
      <div className="pv-two-of-them">
        <AgentIcon size={148} strokeWidth={1.5} />
        <SubAgentIcon size={76} strokeWidth={1.9} />
      </div>
    </Scene>
  );
}
