import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./page-header.css";

const texts = defineTexts({
  ja: { title: "新人研修", draft: "下書き", open: "公開中", publish: "公開" },
  zh: { title: "新人培训", draft: "草稿", open: "已发布", publish: "发布" },
  en: { title: "Goals", draft: "Draft", open: "Shared", publish: "Share" },
});

export default function PageHeaderScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1100);
  return (
    <Scene name="page-header" beat={beat} ground="desk">
      <div className="pv-course">
        <PageHeader>
          <PageTitle
            title={t.title}
            status={
              <Badge tone={beat === 2 ? "success" : "neutral"}>
                {beat === 2 ? t.open : t.draft}
              </Badge>
            }
          />
          <PageHeaderActions>
            <Button tone="primary" data-held={beat === 1 ? "" : undefined}>
              {t.publish}
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <div className="pv-course__page">
          <i />
          <i />
        </div>
      </div>
    </Scene>
  );
}
