import { Check, Pencil, Plus } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";
import "./card.css";

export const meta: DemoMeta = { title: "卡片", group: "布局", order: 2 };

const agenda = [
  ["前回の宿題の確認", "10分・佐藤"],
  ["導入スケジュールのすり合わせ", "20分・鈴木"],
  ["費用と契約形態", "15分・田中"],
  ["運用体制と問い合わせ窓口", "15分・高橋"],
  ["セキュリティ要件の回答", "10分・伊藤"],
  ["次回の日程", "5分・佐藤"],
] as const;

export default function CardDemo() {
  return (
    <>
      <DemoSection title="尺寸" note="regular 内边距 20，large 内边距 24">
        <div className="pv-desk">
          <div className="pv-card-pair">
            <Card>
              <CardHeader>
                <CardTitle trailing={<Badge tone="success">共有中</Badge>}>
                  議事録
                </CardTitle>
                <CardDescription>12月17日に更新</CardDescription>
                <CardActions>
                  <IconButton label="名前を編集" tone="plain" size="small">
                    <Icon icon={Pencil} />
                  </IconButton>
                </CardActions>
              </CardHeader>
              決定事項3件と宿題5件をまとめました。参加者は編集できます。
            </Card>
            <Card size="large">
              <CardHeader>
                <CardTitle>通知の設定</CardTitle>
                <CardDescription>
                  受け取る内容はいつでも変更できます
                </CardDescription>
              </CardHeader>
              毎朝9時に、その日の予定と期限の近い宿題をまとめてお知らせします。
              <CardFooter>
                <Button tone="ghost">あとで</Button>
                <Button tone="primary">受け取る</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </DemoSection>
      <DemoSection title="色调" note="tone 与 outlined 来自 Surface">
        <div className="pv-desk">
          <div className="pv-card-pair">
            <Card tone="accent" outlined>
              <CardHeader>
                <CardTitle>次に聞くこと</CardTitle>
                <CardActions>
                  <Button tone="surface" size="small">
                    スキップ
                  </Button>
                  <Button
                    tone="primary"
                    size="small"
                    leading={<Icon icon={Check} />}
                  >
                    確認済み
                  </Button>
                </CardActions>
              </CardHeader>
              契約の開始日はいつを想定されていますか。
            </Card>
            <Card tone="danger" outlined>
              <CardHeader>
                <CardTitle>未対応の確認</CardTitle>
              </CardHeader>
              見積もりの有効期限が、先方の回答と食い違っています。
            </Card>
          </div>
        </div>
      </DemoSection>
      <DemoSection
        title="场景"
        note="标题留在原处，列表在卡片里滚动；滚动条落在卡片的内边距里"
      >
        <div className="pv-desk">
          <Card className="pv-card-scroll">
            <CardHeader>
              <CardTitle
                trailing={
                  <Badge className="ui-tabular">{agenda.length}件</Badge>
                }
              >
                議題
              </CardTitle>
              <CardActions>
                <Button
                  tone="secondary"
                  size="small"
                  leading={<Icon icon={Plus} />}
                >
                  議題を追加
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                {agenda.map(([title, description]) => (
                  <ListItem key={title}>
                    <ListRow>
                      <ListText title={title} description={description} />
                    </ListRow>
                  </ListItem>
                ))}
              </List>
            </ScrollArea>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}
