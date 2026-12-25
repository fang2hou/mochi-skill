import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { EmptyState } from "../../registry/ui/empty-state";
import { Icon } from "../../registry/ui/icon";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./desk.css";
import "./empty-state.css";

export const meta: DemoMeta = {
  title: { ja: "空の状態", zh: "空状态", en: "Empty state" },
  group: "layout",
  order: 14,
};

const texts = defineTexts({
  ja: {
    forms: "必要なものだけを使う",
    formsNote: "アイコン、見出し、説明、操作は、どれも省けます。",
    documents: "文書",
    none: "文書はまだありません",
    noneText:
      "書いた文書はここに並びます。ファイルから取り込むこともできます。",
    importIt: "取り込む",
    create: "新規作成",
    results: "検索結果",
    noMatch: "「見積もり」に一致する文書はありません",
    nothing: "該当なし",
  },
  zh: {
    forms: "按需要取用",
    formsNote: "图标、标题、说明、操作都可以省略。",
    documents: "文档",
    none: "还没有文档",
    noneText: "写好的文档会列在这里，也可以从文件导入。",
    importIt: "导入",
    create: "新建",
    results: "搜索结果",
    noMatch: "没有与“报价”匹配的文档",
    nothing: "没有结果",
  },
  en: {
    forms: "Only what is needed",
    formsNote: "Icon, title, description and actions can each be left out.",
    documents: "Documents",
    none: "No documents yet",
    noneText: "What you write appears here. You can also import a file.",
    importIt: "Import",
    create: "New document",
    results: "Results",
    noMatch: "No document matches “quote”",
    nothing: "Nothing found",
  },
});

export default function EmptyStateDemo() {
  const t = useTexts(texts);

  return (
    <DemoSection
      title={t.forms}
      props={["icon", "title", "description", "actions"]}
      note={t.formsNote}
    >
      <div className="pv-desk">
        <div className="pv-empty-state">
          <Card>
            <CardHeader>
              <CardTitle>{t.documents}</CardTitle>
            </CardHeader>
            <EmptyState
              icon={FileText}
              title={t.none}
              description={t.noneText}
              actions={
                <>
                  <Button tone="ghost">{t.importIt}</Button>
                  <Button tone="primary" leading={<Icon icon={Plus} />}>
                    {t.create}
                  </Button>
                </>
              }
            />
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.results}</CardTitle>
            </CardHeader>
            <EmptyState icon={SearchX} title={t.noMatch} />
          </Card>
          <Card>
            <EmptyState title={t.nothing} />
          </Card>
        </div>
      </div>
    </DemoSection>
  );
}
