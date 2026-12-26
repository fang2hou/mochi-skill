import { X } from "lucide-react";
import { Chip } from "../../registry/ui/chip";
import { FieldBox } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./chip.css";

const texts = defineTexts({
  ja: ["佐藤", "高橋", "中村", "森"],
  zh: ["晓雯", "陈宇", "思远", "吴磊"],
  en: ["Emma", "Oscar", "Sofia", "James"],
});

export default function ChipScene() {
  const names = useTexts(texts);
  const beat = useBeats(180, 1300);
  return (
    <Scene name="chip" beat={beat} ground="desk">
      <FieldBox size="large" className="pv-guests">
        {names.map((name) => (
          <span key={name} className="pv-guests__one">
            <Chip trailing={<Icon icon={X} size={14} />}>{name}</Chip>
          </span>
        ))}
      </FieldBox>
    </Scene>
  );
}
