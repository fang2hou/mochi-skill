import { FileText, Image, ReceiptText } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { SearchField } from "../../registry/ui/search-field";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./search-field.css";

const texts = defineTexts({
  ja: {
    word: "名刺",
    files: ["名刺デザイン", "名刺用の写真", "名刺の領収書"],
  },
  zh: { word: "名片", files: ["名片设计稿", "名片照片", "名片发票"] },
  en: {
    word: "Logo",
    files: ["Logo sketch", "Logo white", "Logo invoice"],
  },
});

const icons = [FileText, Image, ReceiptText] as const;

export default function SearchFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1100);
  return (
    <Scene name="search-field" beat={beat} ground="sunken">
      <div className="pv-search">
        <SearchField value={beat === 2 ? "" : t.word} />
        <ul>
          {icons.map((icon, index) => (
            <li key={index}>
              <Icon icon={icon} />
              {t.files[index]}
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}
