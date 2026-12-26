import { Avatar } from "../../registry/ui/avatar";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./avatar.css";

// Six, two on either side of the face, and six.
const texts = defineTexts({
  ja: "佐藤 高橋 中村 渡辺 小林 加藤 吉田 山本 森 清水 井上 木村 斎藤 岡田 藤田 石川",
  zh: "晓雯 陈宇 思远 吴磊 嘉欣 子涵 雨桐 建国 文静 志强 海燕 俊杰 若琳 天佑 丽华 一鸣",
  en: "MR OC ID SW JT AK LP NB EF HV RG TS CD YM BW PL",
});

function Face() {
  return (
    <svg className="pv-face" viewBox="0 0 48 48" aria-hidden>
      <path className="pv-face__shirt" d="M8 50c0-10 7-15 16-15s16 5 16 15z" />
      <path className="pv-face__skin" d="M20 28h8v8a4 4 0 0 1-8 0z" />
      <g className="pv-face__head">
        <path
          className="pv-face__hair"
          d="M12 24C10 12 17 7 24 7s15 5 12 18c1 6-1 8-3 9H15c-2-1-4-4-3-10z"
        />
        <ellipse className="pv-face__skin" cx="24" cy="22" rx="8.5" ry="10" />
        <path
          className="pv-face__hair"
          d="M14 21c1-8 5-10 10-10s9 3 10 10c-6 0-10-2-12-6-1 4-4 6-8 6z"
        />
        <path className="pv-face__smile" d="M21 27q3 2.5 6 0" />
      </g>
    </svg>
  );
}

function Row({ names }: { readonly names: readonly string[] }) {
  return names.map((name) => (
    <Avatar key={name} size="large">
      {name}
    </Avatar>
  ));
}

export default function AvatarScene() {
  const names = useTexts(texts).split(" ");
  const beat = useBeats(620);
  return (
    <Scene name="avatar" beat={beat}>
      <div className="pv-team">
        <div>
          <Row names={names.slice(0, 6)} />
        </div>
        <div>
          <Row names={names.slice(6, 8)} />
          <Avatar size="large" tone="accent" className="pv-team__one">
            <Face />
          </Avatar>
          <Row names={names.slice(8, 10)} />
        </div>
        <div>
          <Row names={names.slice(10)} />
        </div>
      </div>
    </Scene>
  );
}
