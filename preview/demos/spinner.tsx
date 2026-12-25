import { FileSearch, Play, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon, type IconSize } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { Spinner } from "../../registry/ui/spinner";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import "./spinner.css";

export const meta: DemoMeta = {
  title: { ja: "スピナー", zh: "加载指示", en: "Spinner" },
  group: "display",
  order: 6,
};

const texts = defineTexts({
  ja: {
    form: "かたち",
    formNote:
      "お餅をこねるように、細く伸びてから、ふっくらまとまります。隣の文字と同じ色です。",
    enlarged: "拡大",
    placed: "置く場所",
    placedNote: "読み上げるのは隣の言葉です。単体で使うときは名前を付けます。",
    button: "ボタン",
    badge: "バッジ",
    field: "入力欄",
    alone: "単体",
    refresh: "最新の状態に更新",
    checking: "確認中",
    sending: "送信中",
    syncing: "同期中",
    address: "郵便番号",
    addressValue: "150-0001",
    addressNote: "住所を探しています",
    loading: "読み込み中",
    scene: "契約書を探す",
    sceneNote: "結果が出る場所で待つので、画面の高さは変わりません。",
    contracts: "契約書",
    search: "もう一度探す",
    searching: "契約書を探しています",
    searchingText: "3年分の契約書を確認しています。",
    none: "該当する契約書はありません",
    noneText: "取引先の名前か、契約した年を変えてみてください。",
  },
  zh: {
    form: "形态",
    formNote:
      "像揉年糕一样，先拉得细长，再收成软软的一团。颜色与旁边的文字相同。",
    enlarged: "放大",
    placed: "放在哪里",
    placedNote: "屏幕朗读念的是旁边的文字；单独使用时要给它一个名称。",
    button: "按钮",
    badge: "徽标",
    field: "输入框",
    alone: "单独使用",
    refresh: "刷新状态",
    checking: "确认中",
    sending: "发送中",
    syncing: "同步中",
    address: "邮政编码",
    addressValue: "200040",
    addressNote: "正在查找地址",
    loading: "正在加载",
    scene: "查找合同",
    sceneNote: "就在结果出现的地方等待，页面高度不变。",
    contracts: "合同",
    search: "重新查找",
    searching: "正在查找合同",
    searchingText: "正在核对近三年的合同。",
    none: "没有符合条件的合同",
    noneText: "换一个客户名称或签约年份试试。",
  },
  en: {
    form: "Form",
    formNote:
      "It is kneaded like dough: pulled long and thin, then gathered into a soft lump. It takes the colour of the text beside it.",
    enlarged: "Enlarged",
    placed: "Where it goes",
    placedNote:
      "A screen reader reads the words beside it; on its own it needs a name.",
    button: "Button",
    badge: "Badge",
    field: "Field",
    alone: "Alone",
    refresh: "Refresh status",
    checking: "Checking",
    sending: "Sending",
    syncing: "Syncing",
    address: "Postcode",
    addressValue: "BS1 4DJ",
    addressNote: "Looking up the address",
    loading: "Loading",
    scene: "Finding a contract",
    sceneNote:
      "It waits where the results will be, so the page keeps its height.",
    contracts: "Contracts",
    search: "Search again",
    searching: "Searching the contracts",
    searchingText: "Going through the last three years.",
    none: "No contract matches",
    noneText: "Try another client name or another year.",
  },
});

const sizes: readonly IconSize[] = [12, 14, 16, 20, 24];
const tones = ["neutral", "accent", "warning", "success", "ai"] as const;
const searchMs = 4000;

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

export default function SpinnerDemo() {
  const t = useTexts(texts);
  const refreshing = useFeedback();
  return (
    <>
      <DemoSection title={t.form} props={["size"]} note={t.formNote}>
        {sizes.map((size) => (
          <DemoRow key={size} name={String(size)}>
            <Spinner size={size} />
          </DemoRow>
        ))}
        <DemoRow label={t.enlarged}>
          <span className="pv-spinner-large">
            <Spinner size={24} />
          </span>
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.placed} props={["label"]} note={t.placedNote}>
        <DemoRow label={t.button}>
          <FeedbackButton
            tone="primary"
            feedback={refreshing.state}
            workingLabel={t.checking}
            leading={<Icon icon={RefreshCw} />}
            onClick={() => void refreshing.run(() => wait(2600))}
          >
            {t.refresh}
          </FeedbackButton>
          <Button tone="ghost" leading={<Spinner />} disabled>
            {t.sending}
          </Button>
          <Button tone="ai" size="small" leading={<Spinner />}>
            {t.checking}
          </Button>
        </DemoRow>
        <DemoRow label={t.badge}>
          {tones.map((tone) => (
            <Badge key={tone} tone={tone} leading={<Spinner size={12} />}>
              {t.syncing}
            </Badge>
          ))}
          <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
            {t.syncing}
          </Badge>
        </DemoRow>
        <DemoRow label={t.field}>
          <Input
            className="pv-spinner-field"
            aria-label={t.address}
            defaultValue={t.addressValue}
            trailing={<Spinner label={t.addressNote} />}
          />
          <Input
            size="compact"
            className="pv-spinner-field"
            aria-label={t.address}
            defaultValue={t.addressValue}
            trailing={<Spinner size={12} label={t.addressNote} />}
          />
        </DemoRow>
        <DemoRow label={t.alone}>
          <Spinner size={20} label={t.loading} />
        </DemoRow>
      </DemoSection>
      <DemoSection title={t.scene} note={t.sceneNote}>
        <ContractSearch />
      </DemoSection>
    </>
  );
}

function ContractSearch() {
  const t = useTexts(texts);
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), searchMs);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card outlined className="pv-spinner-scene">
      <div className="pv-spinner-scene__head">
        <strong>{t.contracts}</strong>
        <Button
          tone="ghost"
          size="small"
          leading={<Icon icon={Play} />}
          disabled={searching}
          focusableWhenDisabled
          onClick={() => setSearching(true)}
        >
          {t.search}
        </Button>
      </div>
      {searching ? (
        <EmptyState
          key="searching"
          role="status"
          icon={<Spinner size={24} />}
          title={t.searching}
          description={t.searchingText}
        />
      ) : (
        <EmptyState
          key="none"
          icon={FileSearch}
          title={t.none}
          description={t.noneText}
        />
      )}
    </Card>
  );
}
