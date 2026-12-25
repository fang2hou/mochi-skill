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
import { type DemoMeta, DemoSection } from "../src/demo";
import "./page-header.css";

export const meta: DemoMeta = { title: "页面标题栏", group: "布局", order: 11 };

function Actions() {
  return (
    <PageHeaderActions>
      <IconButton label="ヘルプ" tone="ghost">
        <Icon icon={CircleQuestionMark} size={20} />
      </IconButton>
      <IconButton label="設定" tone="ghost" tooltipAlign="end">
        <Icon icon={Settings} size={20} />
      </IconButton>
    </PageHeaderActions>
  );
}

export default function PageHeaderDemo() {
  const [title, setTitle] = useState("導入に向けた打ち合わせ");
  const [empty, setEmpty] = useState("");
  return (
    <>
      <DemoSection title="位置" note="左边是标题，中间是导航，右边是固定按钮">
        <div className="pv-header-frame">
          <PageHeader>
            <PageTitle icon={BookOpen} title="ナレッジ" />
            <PageHeaderNav aria-label="画面の切り替え">
              <Button tone="quiet" size="small">
                すべて
              </Button>
            </PageHeaderNav>
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
      <DemoSection
        title="就地改名"
        note="点标题或铅笔；Enter 保存，Esc 取消，输入法确认时不会提交"
      >
        <div className="pv-header-frame">
          <PageHeader>
            <PageTitle
              icon={FileText}
              title={title}
              status={<Badge tone="accent">準備中</Badge>}
              maxLength={100}
              onRename={setTitle}
            />
            <Actions />
          </PageHeader>
          <PageHeader>
            <PageTitle
              icon={FileText}
              title={empty}
              placeholder="名称未設定"
              onRename={setEmpty}
            />
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
      <DemoSection title="加载与窄屏" note="标题先截断，徽章始终完整">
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
              title="来期の採用計画と研修の進め方についての相談"
              status={<Badge tone="warning">要確認</Badge>}
            />
            <Actions />
          </PageHeader>
        </div>
      </DemoSection>
    </>
  );
}
