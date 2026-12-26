import { FileSearch, Play, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { EmptyState } from "../../registry/ui/empty-state";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { Spinner } from "../../registry/ui/spinner";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スピナー", zh: "加载指示", en: "Spinner" },
  group: "display",
  order: 6,
};

const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "12、14、16、20、24 px。",
    leading: "ボタンの先頭",
    form: "かたち",
    formNote:
      "お餅をこねるように、細く伸びてから、ふっくらまとまります。隣の文字と同じ色です。",
    enlarged: "拡大",
    button: "ボタン",
    badge: "バッジ",
    field: "入力欄",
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
    sizes: "尺寸",
    sizesNote: "12、14、16、20、24 px。",
    leading: "按钮开头",
    form: "形态",
    formNote:
      "像揉年糕一样，先拉得细长，再收成软软的一团。颜色与旁边的文字相同。",
    enlarged: "放大",
    button: "按钮",
    badge: "徽标",
    field: "输入框",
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
    sizes: "Sizes",
    sizesNote: "12, 14, 16, 20 and 24 px.",
    leading: "Before a label",
    form: "Form",
    formNote:
      "It is kneaded like dough: pulled long and thin, then gathered into a soft lump. It takes the colour of the text beside it.",
    enlarged: "Enlarged",
    button: "Button",
    badge: "Badge",
    field: "Field",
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

function Basic() {
  const t = useTexts(texts);
  return <Spinner size={20} label={t.loading} />;
}

function Sizes() {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "var(--space-12)" }}
    >
      <Spinner size={12} />
      <Spinner size={14} />
      <Spinner size={16} />
      <Spinner size={20} />
      <Spinner size={24} />
    </div>
  );
}

function Enlarged() {
  return (
    <Spinner
      size={24}
      style={{ width: 72, height: 72, color: "var(--color-accent)" }}
    />
  );
}

function InButton() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const refresh = () => new Promise<void>((done) => setTimeout(done, 2600));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      workingLabel={t.checking}
      leading={<Icon icon={RefreshCw} />}
      onClick={() => void run(refresh)}
    >
      {t.refresh}
    </FeedbackButton>
  );
}

function Leading() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Spinner />} disabled>
        {t.sending}
      </Button>
      <Button tone="ai" size="small" leading={<Spinner />}>
        {t.checking}
      </Button>
    </div>
  );
}

function InBadge() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Badge tone="neutral" leading={<Spinner size={12} />}>
        {t.syncing}
      </Badge>
      <Badge tone="accent" leading={<Spinner size={12} />}>
        {t.syncing}
      </Badge>
      <Badge tone="warning" leading={<Spinner size={12} />}>
        {t.syncing}
      </Badge>
      <Badge tone="success" leading={<Spinner size={12} />}>
        {t.syncing}
      </Badge>
      <Badge tone="ai" leading={<Spinner size={12} />}>
        {t.syncing}
      </Badge>
      <Badge size="row" tone="ai" leading={<Spinner size={14} />}>
        {t.syncing}
      </Badge>
    </div>
  );
}

function InField() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 200 }}>
      <Input
        aria-label={t.address}
        defaultValue={t.addressValue}
        trailing={<Spinner label={t.addressNote} />}
      />
      <Input
        size="compact"
        aria-label={t.address}
        defaultValue={t.addressValue}
        trailing={<Spinner size={12} label={t.addressNote} />}
      />
    </div>
  );
}

function ContractSearch() {
  const t = useTexts(texts);
  const [searching, setSearching] = useState(true);
  useEffect(() => {
    if (!searching) return undefined;
    const timer = window.setTimeout(() => setSearching(false), 4000);
    return () => window.clearTimeout(timer);
  }, [searching]);
  return (
    <Card
      outlined
      style={{
        display: "grid",
        gap: "var(--space-8)",
        width: "100%",
        maxWidth: 420,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-6)",
        }}
      >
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

export default function SpinnerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.form} note={t.formNote} of={Basic} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.enlarged} of={Enlarged} />
      <Example title={t.button} of={InButton} />
      <Example title={t.leading} of={Leading} />
      <Example title={t.badge} of={InBadge} />
      <Example title={t.field} of={InField} />
      <Example title={t.scene} note={t.sceneNote} of={ContractSearch} />
    </Examples>
  );
}
