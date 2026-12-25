import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { EntryPage, Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./page.css";

export const meta: DemoMeta = { title: "页面", group: "布局", order: 10 };

const tasks = [
  "見積もりの確認",
  "契約書のひな形を送る",
  "説明会の会場を予約",
  "移行対象の一覧を作る",
  "問い合わせ窓口を決める",
  "公開日を社内に共有",
  "録画の公開範囲を決める",
  "アンケートを準備",
] as const;

export default function PageDemo() {
  const [title, setTitle] = useState("春の公開準備");
  return (
    <>
      <DemoSection
        title="整屏"
        note="页面填满窗口，每个窗格各自滚动；标题栏里的东西在每个页面都在同一位置"
      >
        <div className="pv-page-window">
          <Page>
            <PageHeader>
              <PageTitle
                icon={FolderOpen}
                title={title}
                placeholder="名称未設定"
                status={<Badge tone="success">進行中</Badge>}
                onRename={setTitle}
              />
              <PageHeaderNav aria-label="画面の切り替え">
                <Button tone="quiet" size="small">
                  タスク
                </Button>
              </PageHeaderNav>
              <PageHeaderActions>
                <IconButton label="設定" tone="ghost" tooltipAlign="end">
                  <Icon icon={Settings} size={20} />
                </IconButton>
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  タスクを追加
                </Button>
              </PageHeaderActions>
            </PageHeader>
            <PageBody columns="minmax(0, 1fr) 300px">
              <Card>
                <CardHeader>
                  <CardTitle>タスク</CardTitle>
                  <CardActions>
                    <Button tone="ghost" size="small">
                      並べ替え
                    </Button>
                  </CardActions>
                </CardHeader>
                <ScrollArea>
                  <List>
                    {tasks.map((task) => (
                      <ListItem key={task}>
                        <ListRow>
                          <ListText title={task} />
                        </ListRow>
                      </ListItem>
                    ))}
                  </List>
                </ScrollArea>
              </Card>
              <PageColumn>
                <Card>
                  <CardHeader>
                    <CardTitle>進み具合</CardTitle>
                  </CardHeader>
                  <StatGroup>
                    <StatTile label="完了" value="12" unit="件" main />
                    <StatTile label="残り" value="8" unit="件" />
                  </StatGroup>
                </Card>
                <Card data-fill="">
                  <CardHeader>
                    <CardTitle>メモ</CardTitle>
                  </CardHeader>
                  公開日は3月10日を予定しています。
                </Card>
              </PageColumn>
            </PageBody>
          </Page>
        </div>
      </DemoSection>
      <DemoSection title="单卡页面" note="EntryPage：登录、找不到页面、出错">
        <div className="pv-page-window pv-page-window--low">
          <EntryPage>
            <Card size="large">
              <CardHeader>
                <CardTitle>ページが見つかりません</CardTitle>
              </CardHeader>
              削除されたか、アドレスが変わった可能性があります。
              <Button tone="primary" style={{ alignSelf: "flex-start" }}>
                ホームへ戻る
              </Button>
            </Card>
          </EntryPage>
        </div>
      </DemoSection>
    </>
  );
}
