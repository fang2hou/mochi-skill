import { ShimmerText } from "../../registry/ui/shimmer-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene } from "../src/scene";
import "./shimmer-text.css";

const texts = defineTexts({
  ja: { work: "翻訳中" },
  zh: { work: "翻译中" },
  en: { work: "Translating" },
});

export default function ShimmerTextScene() {
  const t = useTexts(texts);
  return (
    <Scene name="shimmer-text" ground="sunken">
      <ShimmerText>{t.work}</ShimmerText>
    </Scene>
  );
}
