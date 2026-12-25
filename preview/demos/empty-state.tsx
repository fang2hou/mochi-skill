import { FileText, Plus, SearchX } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { EmptyState } from "../../registry/ui/empty-state";
import { Icon } from "../../registry/ui/icon";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";
import "./empty-state.css";

export const meta: DemoMeta = { title: "空状态", group: "布局", order: 14 };

export default function EmptyStateDemo() {
  return (
    <DemoSection title="空状态" note="图标、标题、说明、操作，按需要取用">
      <div className="pv-desk">
        <div className="pv-empty-state">
          <Card>
            <CardHeader>
              <CardTitle>文書</CardTitle>
            </CardHeader>
            <EmptyState
              icon={FileText}
              title="文書はまだありません"
              description="書いた文書はここに並びます。ファイルから取り込むこともできます。"
              actions={
                <>
                  <Button tone="ghost">取り込む</Button>
                  <Button tone="primary" leading={<Icon icon={Plus} />}>
                    新規作成
                  </Button>
                </>
              }
            />
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>検索結果</CardTitle>
            </CardHeader>
            <EmptyState
              icon={SearchX}
              title="「見積もり」に一致する文書はありません"
            />
          </Card>
          <Card>
            <EmptyState title="該当なし" />
          </Card>
        </div>
      </div>
    </DemoSection>
  );
}
