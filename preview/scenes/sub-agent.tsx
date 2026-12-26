import { AgentIcon } from "../../registry/ui/agent-icons";
import { SubAgent } from "../../registry/ui/sub-agent";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./sub-agent.css";

const texts = defineTexts({
  ja: ["宿を探す", "切符を取る"],
  zh: ["找酒店", "订车票"],
  en: ["Book hotel", "Get tickets"],
});

export default function SubAgentScene() {
  const jobs = useTexts(texts);
  const beat = useBeats(420, 1100);
  return (
    <Scene name="sub-agent" beat={beat} ground="sunken">
      <div className="pv-sent-out">
        <AgentIcon size={84} strokeWidth={1.75} />
        <svg viewBox="0 0 44 112" aria-hidden>
          <path
            d="M2 56C26 56 18 28 42 28M2 56C26 56 18 84 42 84"
            pathLength={1}
          />
        </svg>
        <div>
          {jobs.map((job) => (
            <SubAgent key={job} name={job} text="" state="done" />
          ))}
        </div>
      </div>
    </Scene>
  );
}
