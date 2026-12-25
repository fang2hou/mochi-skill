import { FileText, FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  ListLabel,
  type ListLayout,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";
import "./list.css";

export const meta: DemoMeta = { title: "列表", group: "布局", order: 9 };

const layout: ListLayout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr) 80px",
  actions: 2,
  arrow: true,
};
const documents: readonly (readonly [string, string, string, BadgeTone])[] = [
  ["来期の事業計画", "12月17日", "佐藤 美咲", "success"],
  [
    "採用サイトの原稿と写真の差し替えについてのまとめ",
    "12月16日",
    "鈴木 健太",
    "neutral",
  ],
  ["顧客アンケートの集計", "12月12日", "高橋 彩", "warning"],
  ["オフィス移転の進め方", "12月9日", "田中 翔", "neutral"],
  ["研修資料", "12月5日", "伊藤 直樹", "success"],
];
const states: Partial<Record<BadgeTone, string>> = {
  success: "公開中",
  neutral: "下書き",
  warning: "要確認",
};
const people = [
  ["佐藤 美咲", "企画部"],
  ["鈴木 健太", "開発部"],
  ["高橋 彩", "広報部"],
] as const;

export default function ListDemo() {
  const [gone, setGone] = useState<ReadonlySet<string>>(new Set());
  const [leaving, setLeaving] = useState<string>();
  const [person, setPerson] = useState<string>(people[0][0]);
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => new Set(now).add(title));
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <>
      <DemoSection
        title="带操作的列表"
        note="操作按钮有自己的位置，不会盖住文字；删除时行会收起"
      >
        <div className="pv-desk">
          <Card className="pv-list-card">
            <CardHeader>
              <CardTitle>文書</CardTitle>
            </CardHeader>
            <ScrollArea
              header={
                <ListHead {...layout}>
                  <span>名前</span>
                  <span>更新日</span>
                  <span>担当者</span>
                  <span>状態</span>
                </ListHead>
              }
            >
              <List divided {...layout}>
                {documents
                  .filter(([title]) => !gone.has(title))
                  .map(([title, date, owner, tone]) => (
                    <ListItem key={title} leaving={leaving === title}>
                      <ListRow>
                        <ListText title={title} />
                        <ListCell className="ui-tabular">{date}</ListCell>
                        <ListCell>{owner}</ListCell>
                        <span>
                          <Badge size="row" tone={tone}>
                            {states[tone]}
                          </Badge>
                        </span>
                      </ListRow>
                      <ListRowActions>
                        <IconButton label="移動" tone="plain" size="compact">
                          <Icon icon={FolderInput} />
                        </IconButton>
                        <IconButton
                          label="削除"
                          tone="plain"
                          size="compact"
                          onClick={() => remove(title)}
                        >
                          <Icon icon={Trash2} />
                        </IconButton>
                      </ListRowActions>
                    </ListItem>
                  ))}
              </List>
            </ScrollArea>
          </Card>
          <Button
            tone="ghost"
            size="small"
            disabled={gone.size === 0}
            onClick={() => setGone(new Set())}
          >
            元に戻す
          </Button>
        </div>
      </DemoSection>
      <DemoSection title="选择" note="selected；compact 行高 40">
        <div className="pv-desk">
          <Card className="pv-list-side">
            <div>
              <ListLabel>担当者</ListLabel>
              <List>
                {people.map(([name, team]) => (
                  <ListItem key={name}>
                    <ListRow
                      selected={person === name}
                      onClick={() => setPerson(name)}
                    >
                      <ListText title={name} description={team} />
                    </ListRow>
                  </ListItem>
                ))}
              </List>
            </div>
            <div>
              <ListLabel>最近の文書</ListLabel>
              <List size="compact" actions={1}>
                {documents.slice(0, 3).map(([title]) => (
                  <ListItem key={title}>
                    <ListRow>
                      <Icon icon={FileText} />
                      <ListText title={title} />
                    </ListRow>
                    <ListRowActions>
                      <IconButton label="削除" tone="plain" size="compact">
                        <Icon icon={Trash2} />
                      </IconButton>
                    </ListRowActions>
                  </ListItem>
                ))}
              </List>
            </div>
          </Card>
        </div>
      </DemoSection>
      <DemoSection title="设置行" note="render={<div />}：行内放自己的控件">
        <div className="pv-desk">
          <Card style={{ width: "min(100%, 560px)" }}>
            <List divided>
              <ListItem>
                <ListRow render={<div />}>
                  <ListText
                    title="週次レポート"
                    description="毎週月曜日の朝に届きます"
                  />
                  <Button tone="ghost" size="small">
                    変更
                  </Button>
                </ListRow>
              </ListItem>
              <ListItem>
                <ListRow render={<div />}>
                  <ListText title="表示言語" description="日本語" />
                  <Button tone="ghost" size="small">
                    変更
                  </Button>
                </ListRow>
              </ListItem>
              <ListItem>
                <ListRow render={<a href="#list" />}>
                  <ListText
                    title="利用規約"
                    description="render={<a />} は行全体がリンクになります"
                  />
                </ListRow>
              </ListItem>
            </List>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}
