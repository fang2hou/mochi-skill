import { BookOpen, Calendar, FileText, Globe, Lock, Users } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import type { FieldSize } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import { DemoRow, DemoSection, type DemoMeta } from "../src/demo";
import "./select.css";

export const meta: DemoMeta = { title: "选择框", group: "输入", order: 7 };

const sizes: readonly FieldSize[] = ["large", "regular", "small", "compact"];

const views = {
  week: "週ごと",
  month: "月ごと",
  quarter: "四半期ごと",
  year: "年ごと",
};

const scopes = {
  private: "自分だけ",
  team: "チームの全員",
  public: "リンクを知っている人",
};

const zones = {
  tokyo: "東京・大阪・札幌",
  seoul: "ソウル",
  shanghai: "北京・上海・香港",
  singapore: "シンガポール・クアラルンプール",
  london: "ロンドン・ダブリン",
  paris: "パリ・ベルリン・マドリード",
  newyork: "ニューヨーク・トロント",
  losangeles: "ロサンゼルス・バンクーバー",
};

const templates = {
  minutes: "議事録",
  plan: "企画書",
  report: "週次の報告",
  long: "お客様との打ち合わせのあとに社内で共有するための、決定事項と宿題をまとめた長めの報告書",
};

const kinds = { document: "文書", event: "予定", note: "ノート" };

const hours = Object.fromEntries(
  Array.from({ length: 24 }, (_, hour) => [`h${hour}`, `${hour}時`]),
);

export default function SelectDemo() {
  return (
    <>
      <DemoSection title="尺寸">
        {sizes.map((size) => (
          <DemoRow key={size} label={size}>
            <Select items={views} defaultValue="month">
              <SelectTrigger
                size={size}
                className="pv-select"
                aria-label="表示する期間"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(views).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select items={views}>
              <SelectTrigger
                size={size}
                className="pv-select"
                aria-label="表示する期間"
              >
                <SelectValue placeholder="期間を選択" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(views).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </DemoRow>
        ))}
        <DemoRow label="出错、禁用">
          <Select items={views}>
            <SelectTrigger
              className="pv-select"
              aria-label="表示する期間"
              data-invalid=""
            >
              <SelectValue placeholder="期間を選択" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">週ごと</SelectItem>
            </SelectContent>
          </Select>
          <Select items={views} defaultValue="week" disabled>
            <SelectTrigger className="pv-select" aria-label="表示する期間">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">週ごと</SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
      </DemoSection>

      <DemoSection title="选项的内容">
        <DemoRow label="图标与说明">
          <Select items={scopes} defaultValue="team">
            <SelectTrigger className="pv-select--wide" aria-label="公開範囲">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem
                value="private"
                icon={Lock}
                description="ほかの人には表示されません"
              >
                自分だけ
              </SelectItem>
              <SelectItem
                value="team"
                icon={Users}
                description="チームに参加した人が編集できます"
              >
                チームの全員
              </SelectItem>
              <SelectItem
                value="public"
                icon={Globe}
                description="サインインしなくても読めます"
                disabled
              >
                リンクを知っている人
              </SelectItem>
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label="很长的选项">
          <Select items={templates} defaultValue="long">
            <SelectTrigger className="pv-select--wide" aria-label="ひな形">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(templates).map(([value, label]) => (
                <SelectItem
                  key={value}
                  value={value}
                  tag={value === "minutes" ? <Badge>既定</Badge> : undefined}
                >
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label="分组">
          <Select items={zones} defaultValue="tokyo">
            <SelectTrigger
              className="pv-select--wide"
              aria-label="タイムゾーン"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectGroupLabel>アジア</SelectGroupLabel>
                <SelectItem value="tokyo">東京・大阪・札幌</SelectItem>
                <SelectItem value="seoul">ソウル</SelectItem>
                <SelectItem value="shanghai">北京・上海・香港</SelectItem>
                <SelectItem value="singapore">
                  シンガポール・クアラルンプール
                </SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectGroupLabel>ヨーロッパ</SelectGroupLabel>
                <SelectItem value="london">ロンドン・ダブリン</SelectItem>
                <SelectItem value="paris">
                  パリ・ベルリン・マドリード
                </SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectGroupLabel>北アメリカ</SelectGroupLabel>
                <SelectItem value="newyork">ニューヨーク・トロント</SelectItem>
                <SelectItem value="losangeles">
                  ロサンゼルス・バンクーバー
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </DemoRow>
        <DemoRow label="很多选项">
          <Select items={hours} defaultValue="h9">
            <SelectTrigger className="pv-select" aria-label="開始時刻">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="pv-select__short">
              {Object.entries(hours).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </DemoRow>
      </DemoSection>

      <DemoSection title="场景：多选筛选" note="multiple 时选完不关闭">
        <Select multiple defaultValue={["document", "event"]} items={kinds}>
          <SelectTrigger
            className="pv-select--wide"
            aria-label="種類で絞り込む"
            leading={<Icon icon={FileText} />}
          >
            <SelectValue>
              {(chosen: readonly (keyof typeof kinds)[]) =>
                chosen.length === 0
                  ? "すべての種類"
                  : chosen.map((kind) => kinds[kind]).join("、")
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="document" icon={FileText}>
              文書
            </SelectItem>
            <SelectItem value="event" icon={Calendar}>
              予定
            </SelectItem>
            <SelectItem value="note" icon={BookOpen}>
              ノート
            </SelectItem>
          </SelectContent>
        </Select>
      </DemoSection>
    </>
  );
}
