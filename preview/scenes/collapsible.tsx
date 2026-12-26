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
    first: "先日はありがとう\nございました。",
    more: "続きを読む",
    rest: "お菓子はその日に\nなくなりました。",
    last: "またお会いできる日を楽しみに。",
  },
  zh: {
    first: "谢谢您上次\n远道而来。",
    more: "展开全文",
    rest: "点心当天下午\n就被抢光了。",
    last: "盼着下次再见。",
  },
  en: {
    first: "Thank you for\ncoming by.",
    more: "Read on",
    rest: "The biscuits\nare all gone.",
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
