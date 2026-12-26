import { FilePen, FilePlus } from "lucide-react";
import { ChangingText } from "../../registry/ui/changing-text";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/file-changes.css";
import "./file-changes.css";

const texts = defineTexts({
  ja: { edited: "料金表.csv", added: "お知らせ.md" },
  zh: { edited: "价目表.csv", added: "通知.md" },
  en: { edited: "prices.csv", added: "notice.md" },
});

export default function FileChangesScene() {
  const t = useTexts(texts);
  const beat = useBeats(450, 450, 900);
  return (
    <Scene name="file-changes" beat={beat} ground="sunken">
      <div className="ui-file-changes ui-lined pv-changes">
        <div>
          <Icon icon={FilePen} size={20} />
          <strong>{t.edited}</strong>
          <span className="ui-file-changes__lines ui-tabular">
            <span data-lines="added">+12</span>
            <span data-lines="removed">−4</span>
          </span>
        </div>
        <div>
          <Icon icon={FilePlus} size={20} />
          <strong>{t.added}</strong>
          <span className="ui-file-changes__lines ui-tabular">
            <span data-lines="added">
              <ChangingText text={["+38", "+9", "+21", "+38"][beat] ?? ""} />
            </span>
          </span>
        </div>
      </div>
    </Scene>
  );
}
