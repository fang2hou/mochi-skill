import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { Toggle } from "../../registry/ui/toggle";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./toggle.css";

const texts = defineTexts({
  ja: "ピン留め",
  zh: "置顶",
  en: "Pin",
});

export default function ToggleScene() {
  const label = useTexts(texts);
  const beat = useBeats(160, 800, 160);
  return (
    <Scene name="toggle" beat={beat}>
      <Toggle
        pressed={beat < 2}
        leading={<Icon icon={Pin} />}
        pressedIcon={<Icon icon={PinFilled} />}
      >
        {label}
      </Toggle>
    </Scene>
  );
}
