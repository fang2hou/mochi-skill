import { VoiceFace } from "../../registry/ui/voice-face";
import { Scene } from "../src/scene";
import "./voice-face.css";

export default function VoiceFaceScene() {
  return (
    <Scene name="voice-face" ground="desk">
      <VoiceFace state="speaking" />
    </Scene>
  );
}
