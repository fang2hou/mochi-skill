import { Separator } from "../../registry/ui/separator";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./separator.css";

const texts = defineTexts({
  ja: {
    food: [
      ["鮭の塩焼き定食", "¥880"],
      ["きのこカレー", "¥780"],
    ],
    drink: ["食後のお茶", "無料"],
  },
  zh: {
    food: [
      ["番茄牛腩饭", "¥32"],
      ["菌菇豆腐煲", "¥26"],
    ],
    drink: ["饭后热茶", "免费"],
  },
  en: {
    food: [
      ["Tomato soup", "$6"],
      ["Mushroom pie", "$9"],
    ],
    drink: ["Tea after lunch", "free"],
  },
});

function Dish({ line }: { readonly line: readonly string[] }) {
  return (
    <p>
      <strong>{line[0]}</strong>
      <span className="ui-tabular">{line[1]}</span>
    </p>
  );
}

export default function SeparatorScene() {
  const t = useTexts(texts);
  const beat = useBeats(420);
  return (
    <Scene name="separator" beat={beat}>
      <div className="pv-lunch">
        {t.food.map((line) => (
          <Dish key={line[0]} line={line} />
        ))}
        <Separator />
        <Dish line={t.drink} />
      </div>
    </Scene>
  );
}
