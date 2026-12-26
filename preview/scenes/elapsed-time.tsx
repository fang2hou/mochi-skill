import { Coffee } from "lucide-react";
import { useState } from "react";
import { ElapsedTime } from "../../registry/ui/elapsed-time";
import { still } from "../../registry/ui/glide";
import { defineTexts, useTexts } from "../src/language";
import { Scene } from "../src/scene";
import "./elapsed-time.css";

const texts = defineTexts({
  ja: "コーヒーを淹れています",
  zh: "咖啡正在冲泡",
  en: "Coffee is brewing",
});

const brewedMs = 167_000;

export default function ElapsedTimeScene() {
  const t = useTexts(texts);
  const [now] = useState(Date.now);
  return (
    <Scene name="elapsed-time" ground="gold">
      <div className="pv-brewing">
        <ElapsedTime since={now - brewedMs} until={still() ? now : undefined} />
        <p>
          <Coffee size={24} />
          <span>{t}</span>
        </p>
      </div>
    </Scene>
  );
}
