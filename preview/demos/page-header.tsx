import { BookOpen, CircleQuestionMark, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../registry/ui/page-header";
import { type DemoMeta, DemoSection, defineTexts, useTexts } from "../src/demo";
import "./page-header.css";

export const meta: DemoMeta = {
  title: { ja: "ページヘッダー", zh: "页面标题栏", en: "Page header" },
  group: "layout",
  order: 11,
};

const texts = defineTexts({
  ja: {
    places: "決まった位置",
    placesNote: "左に題名、中央に行き先、右にいつものボタンを置きます。",
    rename: "その場で改名",
    renameNote:
      "題名か鉛筆を押すと編集できます。Enter で保存し、Esc で取り消します。",
    narrow: "読み込み中と狭い画面",
    narrowNote: "先に題名が省略され、バッジはいつも全体が見えます。",
    help: "ヘルプ",
    settings: "設定",
    title: "導入に向けた打ち合わせ",
    knowledge: "ナレッジ",
    switch: "画面の切り替え",
    all: "すべて",
    preparing: "準備中",
    untitled: "名称未設定",
    long: "来期の採用計画と研修の進め方についての相談",
    check: "要確認",
  },
  zh: {
    places: "位置",
    placesNote: "左边是标题，中间是导航，右边是固定按钮。",
    rename: "就地改名",
    renameNote: "点标题或铅笔即可编辑，按 Enter 保存，按 Esc 取消。",
    narrow: "加载与窄屏",
    narrowNote: "标题先截断，徽章始终完整。",
    help: "帮助",
    settings: "设置",
    title: "上线准备会",
    knowledge: "知识库",
    switch: "切换页面",
    all: "全部",
    preparing: "准备中",
    untitled: "未命名",
    long: "关于下一季度招聘计划与培训安排的讨论",
    check: "待确认",
  },
  en: {
    places: "Fixed places",
    placesNote:
      "The title on the left, where to go in the middle, the usual buttons on the right.",
    rename: "Renaming in place",
    renameNote:
      "Press the title or the pencil to edit. Enter saves, Esc cancels.",
    narrow: "Loading and narrow",
    narrowNote: "The title is cut first; the badge always stays whole.",
    help: "Help",
    settings: "Settings",
    title: "Planning the launch",
    knowledge: "Knowledge",
    switch: "Switch the page",
    all: "All",
    preparing: "Preparing",
    untitled: "Untitled",
    long: "Talking through next quarter’s hiring and training plans",
    check: "To check",
  },
});

function Actions() {
  const t = useTexts(texts);

  return (
    <PageHeaderActions>
      <IconButton label={t.help} tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label={t.settings} tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

export default function PageHeaderDemo() {
  const t = useTexts(texts);

  const [title, setTitle] = useState(t.title);
  const [empty, setEmpty] = useState("");
  return (
    <>
      <DemoSection title={t.places} note={t.placesNote}>
        <div className="pv-header-frame">
          <PageHeader>
            <PageTitle icon={BookOpen} title={t.knowledge} />
            <PageHeaderNav aria-label={t.switch}>
              <Button tone="quiet" size="small">
                {t.all}
              </Button>
            </PageHeaderNav>
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
      <DemoSection title={t.rename} props={["onRename"]} note={t.renameNote}>
        <div className="pv-header-frame">
          <PageHeader>
            <PageTitle
              icon={FileText}
              title={title}
              status={<Badge tone="accent">{t.preparing}</Badge>}
              maxLength={100}
              onRename={setTitle}
            />
            <Actions />
          </PageHeader>
          <PageHeader>
            <PageTitle
              icon={FileText}
              title={empty}
              placeholder={t.untitled}
              onRename={setEmpty}
            />
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
      <DemoSection title={t.narrow} note={t.narrowNote}>
        <div className="pv-header-frame">
          <PageHeader>
            <PageTitle icon={FileText} title={undefined} />
            <Actions />
          </PageHeader>
        </div>
        <div className="pv-header-frame pv-header-frame--narrow">
          <PageHeader>
            <PageTitle
              icon={FileText}
              title={t.long}
              status={<Badge tone="warning">{t.check}</Badge>}
            />
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
    </>
  );
}
