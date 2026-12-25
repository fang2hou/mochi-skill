import { useState } from "react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import { DemoSection, type DemoMeta } from "../src/demo";
import "./tabs.css";

export const meta: DemoMeta = { title: "标签页", group: "输入", order: 15 };

const pages = [
  {
    id: "list",
    name: "確認リスト",
    text: "導入の時期、役割の分担、既存の仕組みとの連携の3点を確認します。",
  },
  {
    id: "digest",
    name: "要点",
    text: "来月の導入に向けて、見積もりを2案で提出することになりました。",
  },
  {
    id: "talk",
    name: "文字起こし",
    text: "「まずは現場の声を聞かせてください」という一言から始まりました。",
  },
  { id: "memo", name: "メモ", text: "次回は開発チームにも声をかける。" },
] as const;

type Page = (typeof pages)[number]["id"];

export default function TabsDemo() {
  const [page, setPage] = useState<Page>("digest");
  return (
    <>
      <DemoSection title="平常" note="左右键切换，整组只占一个 Tab 位">
        <Tabs defaultValue="digest">
          <TabsList label="表示の切り替え">
            {pages.map(({ id, name }) => (
              <TabsTab key={id} value={id}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
          {pages.map(({ id, text }) => (
            <TabsPanel key={id} value={id}>
              {text}
            </TabsPanel>
          ))}
        </Tabs>
      </DemoSection>
      <DemoSection title="有禁用项">
        <Tabs defaultValue="list">
          <TabsList label="表示の切り替え" size="compact">
            <TabsTab value="list">確認リスト</TabsTab>
            <TabsTab value="digest">要点</TabsTab>
            <TabsTab value="talk" disabled>
              文字起こし
            </TabsTab>
          </TabsList>
          <TabsPanel value="list">3件の確認事項があります。</TabsPanel>
          <TabsPanel value="digest">要点は会議のあとに届きます。</TabsPanel>
        </Tabs>
      </DemoSection>
      <DemoSection title="场景：侧栏" note="标签占满侧栏，拖动右下角改变宽度">
        <div className="pv-tabs-side">
          <Tabs value={page} onValueChange={setPage}>
            <TabsList label="会議の情報" fill>
              {pages.map(({ id, name }) => (
                <TabsTab key={id} value={id}>
                  {name}
                </TabsTab>
              ))}
            </TabsList>
            {pages.map(({ id, text }) => (
              <TabsPanel key={id} value={id}>
                {text}
              </TabsPanel>
            ))}
          </Tabs>
        </div>
      </DemoSection>
    </>
  );
}
