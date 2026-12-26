import { SearchXDuotone } from "lucide-extended-react";
import { FileText, Plus } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { EmptyState } from "../../registry/ui/empty-state";
import { Icon } from "../../registry/ui/icon";
import { Spinner } from "../../registry/ui/spinner";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "空の状態", zh: "空状态", en: "Empty state" },
  group: "layout",
  order: 14,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    forms: "アイコンと見出しだけ",
    titleOnly: "見出しだけ",
    loading: "検索中",
    searching: "文書を検索しています",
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
    basic: "基本用法",
    forms: "只有图标和标题",
    titleOnly: "只有标题",
    loading: "搜索中",
    searching: "正在搜索文档",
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
    basic: "Basic",
    forms: "Icon and title",
    titleOnly: "Title alone",
    loading: "While it searches",
    searching: "Searching the documents",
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

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 420 }}>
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
  );
}

function IconAndTitle() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.results}</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title={t.noMatch} />
    </Card>
  );
}

function TitleOnly() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title={t.nothing} />
    </Card>
  );
}

function Searching() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title={t.searching} />
    </Card>
  );
}

export default function EmptyStateDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} ground="desk" of={Basic} />
      <Example title={t.forms} ground="desk" of={IconAndTitle} />
      <Example title={t.titleOnly} ground="desk" of={TitleOnly} />
      <Example title={t.loading} ground="desk" of={Searching} />
    </Examples>
  );
}
