import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./suggestion.css";

const texts = defineTexts({
  ja: ["もっと短くして", "英語にして", "メールにして"],
  zh: ["再短一点", "翻译成英文", "改成邮件的格式"],
  en: ["Make it shorter", "Say it in French", "Make it an email"],
});

export default function SuggestionScene() {
  const ways = useTexts(texts);
  const beat = useBeats(420, 420, 420);
  const at = [1, 0, 1, 2][beat];
  return (
    <Scene name="suggestion" beat={beat} ground="sunken">
      <SuggestionList className="pv-ways">
        {ways.map((way, index) => (
          <Suggestion key={way} data-lifted={index === at || undefined}>
            {way}
          </Suggestion>
        ))}
      </SuggestionList>
    </Scene>
  );
}
