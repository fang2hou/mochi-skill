import { Avatar } from "../../registry/ui/avatar";
import { Skeleton } from "../../registry/ui/skeleton";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./skeleton.css";

const texts = defineTexts({
  ja: {
    mark: "森",
    name: "森 葵",
    first: "金曜の会議は",
    second: "15時からです。",
  },
  zh: {
    mark: "林",
    name: "林晓雯",
    first: "周五的会",
    second: "改到下午三点了。",
  },
  en: {
    mark: "EF",
    name: "Emma Field",
    first: "Friday’s meeting",
    second: "is now at 3.",
  },
});

export default function SkeletonScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="skeleton" beat={beat}>
      <div className="pv-arriving">
        <div className="pv-arriving__shape">
          <Skeleton width={48} height={48} radius="button" />
          <div>
            <Skeleton width={72} height={12} line={24} />
            <Skeleton width={112} height={14} line={30} />
            <Skeleton width={148} height={14} line={30} />
          </div>
        </div>
        <div className="pv-arriving__message">
          <Avatar size="large" tone="accent">
            {t.mark}
          </Avatar>
          <div>
            <strong>{t.name}</strong>
            <p>
              {t.first}
              <br />
              {t.second}
            </p>
          </div>
        </div>
      </div>
    </Scene>
  );
}
