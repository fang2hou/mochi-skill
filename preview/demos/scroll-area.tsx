import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  List,
  ListCell,
  ListHead,
  ListItem,
  type ListLayout,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { type DemoMeta, DemoSection } from "../src/demo";
import "./desk.css";
import "./scroll-area.css";

export const meta: DemoMeta = { title: "滚动区域", group: "布局", order: 3 };

const paragraphs = [
  "本日の打ち合わせでは、来春の公開に向けた全体の進め方を確認しました。",
  "画面の設計は年内に固め、年明けから開発に入ります。",
  "問い合わせの窓口は一本化し、返信は一営業日以内を目安とします。",
  "費用は月額と初期費用に分け、契約は年度ごとに更新します。",
  "移行の対象は直近三年分とし、それより前の記録は別途保管します。",
  "利用者向けの説明会を二回開き、録画を後日共有します。",
  "公開後の一か月は、毎週木曜日に状況を確認する場を設けます。",
  "次回は設計の初稿をもとに、画面ごとの優先順位を決めます。",
] as const;

const layout: ListLayout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};
const deals = [
  "受発注システムの刷新",
  "店舗アプリの改修",
  "社内ポータルの移行",
  "分析基盤の構築",
  "予約サイトの多言語化",
  "勤怠管理の見直し",
  "請求書の電子化",
  "在庫連携の自動化",
  "会員基盤の統合",
  "問い合わせ窓口の一本化",
] as const;

export default function ScrollAreaDemo() {
  const [count, setCount] = useState<number>(paragraphs.length);
  return (
    <>
      <DemoSection
        title="淡出与滚动条"
        note="边缘的淡出从第一帧就在；内容在滚动条之前 4px 结束"
      >
        <div className="pv-desk">
          <div className="pv-scroll-pair">
            <Card className="pv-scroll-card">
              <ScrollArea>
                {paragraphs.slice(0, count).map((text) => (
                  <p key={text} className="pv-scroll-text">
                    {text}
                  </p>
                ))}
              </ScrollArea>
            </Card>
            <Card tone="accent" className="pv-scroll-card">
              <ScrollArea>
                {paragraphs.map((text) => (
                  <p key={text} className="pv-scroll-text">
                    {text}
                  </p>
                ))}
              </ScrollArea>
            </Card>
          </div>
          <Button
            tone="ghost"
            size="small"
            onClick={() =>
              setCount((now) => (now === 3 ? paragraphs.length : 3))
            }
          >
            {count === 3 ? "全文を表示" : "3段落だけ表示"}
          </Button>
        </div>
      </DemoSection>
      <DemoSection
        title="固定的标题与横向滚动"
        note="header 在滚动内容之外，回弹时不动；horizontal 让标题与内容一起横向移动"
      >
        <div className="pv-desk">
          <Card className="pv-scroll-table">
            <ScrollArea horizontal header={<Head />}>
              <List divided {...layout}>
                {deals.map((deal, index) => (
                  <ListItem key={deal}>
                    <ListRow>
                      <ListText title={deal} />
                      <ListCell>12月{index + 3}日</ListCell>
                      <ListCell>営業第{(index % 3) + 1}部</ListCell>
                      <ListCell>
                        {index % 2 === 0
                          ? "見積もりを送付済み"
                          : "日程を調整中"}
                      </ListCell>
                      <span>
                        <Badge
                          size="row"
                          tone={index % 2 === 0 ? "success" : "neutral"}
                        >
                          {index % 2 === 0 ? "進行中" : "準備中"}
                        </Badge>
                      </span>
                    </ListRow>
                  </ListItem>
                ))}
              </List>
            </ScrollArea>
          </Card>
        </div>
      </DemoSection>
      <DemoSection
        title="不回弹"
        note="steady：内容里有自己的 sticky 部分时使用"
      >
        <div className="pv-desk">
          <Card className="pv-scroll-card pv-scroll-single">
            <ScrollArea steady>
              <h4 className="pv-scroll-sticky">打ち合わせの記録</h4>
              {paragraphs.map((text) => (
                <p key={text} className="pv-scroll-text">
                  {text}
                </p>
              ))}
            </ScrollArea>
          </Card>
        </div>
      </DemoSection>
    </>
  );
}

function Head() {
  return (
    <ListHead {...layout}>
      <span>案件名</span>
      <span>更新日</span>
      <span>担当</span>
      <span>状況</span>
      <span>状態</span>
    </ListHead>
  );
}
