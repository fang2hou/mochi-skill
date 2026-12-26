import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/preview-card.css";
import "../../registry/ui/source.css";
import "./source.css";

const texts = defineTexts({
  ja: {
    said: "忘年会は12月18日",
    title: "忘年会の案内",
    place: "社内掲示板",
    quote: "「18日（金）19時、駅前にて」",
  },
  zh: {
    said: "年会定在 1 月 16 日",
    title: "年会通知",
    place: "公司公告栏",
    quote: "“周六下午两点，三楼礼堂。”",
  },
  en: {
    said: "Party on 18 June",
    title: "Summer party",
    place: "Notice board",
    quote: "“Friday the 18th, 7 pm, on the roof.”",
  },
});

export default function SourceScene() {
  const t = useTexts(texts);
  const beat = useBeats(520, 700);
  return (
    <Scene name="source" beat={beat}>
      <p className="pv-stated">
        {t.said}
        <span
          className="ui-source-mark ui-tabular"
          data-popup-open={beat === 1 ? undefined : ""}
        >
          1
        </span>
      </p>
      <div className="ui-preview-card pv-origin">
        <div>
          <strong className="ui-preview-card__title">{t.title}</strong>
          <span className="ui-preview-card__detail">{t.place}</span>
        </div>
        <span className="ui-preview-card__text">{t.quote}</span>
      </div>
    </Scene>
  );
}
