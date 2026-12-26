import { Scene } from "../src/scene";
import "../../registry/ui/voice-level.css";
import "./voice-level.css";

const lines = 61;
const step = 12;
const high = 96;

// Loudest in the middle and never even, like a voice that goes on.
const loudness = Array.from({ length: lines }, (_, index) => {
  const away = Math.abs(index - (lines - 1) / 2) / (lines / 2);
  const own = 0.62 + 0.38 * Math.sin(index * 2.4) * Math.cos(index * 0.9);
  return own * (1 - 0.7 * away ** 1.4);
});

export default function VoiceLevelScene() {
  return (
    <Scene name="voice-level" ground="gold">
      <span className="ui-voice-level">
        <svg
          className="ui-voice-level__lines"
          width={lines * step}
          height={high}
        >
          {loudness.map((share, index) => (
            <line
              key={index}
              x1={(index + 0.5) * step}
              x2={(index + 0.5) * step}
              y1={4}
              y2={high - 4}
              style={{
                scale: `1 ${share.toFixed(3)}`,
                animationDelay: `${Math.abs(index - (lines - 1) / 2) * 150 - 9000}ms`,
              }}
            />
          ))}
        </svg>
      </span>
    </Scene>
  );
}
