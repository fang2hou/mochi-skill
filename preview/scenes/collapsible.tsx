import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./collapsible.css";

const texts = defineTexts({
  ja: {
    first: "先日はお越しいただき、\nありがとうございました。",
    more: "続きを読む",
    rest: "おみやげのお菓子は、\nその日のうちになくなりました。",
    last: "またお会いできる日を楽しみに。",
  },
  zh: {
    first: "上次您远道而来，\n我们都很高兴。",
    more: "展开全文",
    rest: "您带来的点心，\n当天下午就被抢光了。",
    last: "盼着下次再见。",
  },
  en: {
    first: "Thank you for coming\nall this way last week.",
    more: "Read on",
    rest: "The biscuits you brought\nwere gone by the afternoon.",
    last: "We hope to see you soon.",
  },
});

export default function CollapsibleScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="collapsible" beat={beat} ground="desk">
      <div className="pv-thanks">
        <p>{t.first}</p>
        <Collapsible open={beat === 1}>
          <CollapsibleTrigger>{t.more}</CollapsibleTrigger>
          <CollapsiblePanel>
            <p>{t.rest}</p>
          </CollapsiblePanel>
        </Collapsible>
        <p>{t.last}</p>
      </div>
    </Scene>
  );
}
