import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { SubAgent } from "../../registry/ui/sub-agent";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サブエージェント", zh: "子智能体", en: "Sub-agent" },
  group: "agents",
  order: 11,
};

const texts = defineTexts({
  ja: {
    basic: "完了",
    basicNote: "終わると報告を残して1行に畳まれ、押すと読み返せます。",
    open: "開いておく",
    running: "作業中",
    failed: "失敗",
    scene: "手分けして調べる",
    again: "もう一度見る",
    venue: "会場の担当",
    venueText: "40人が入れる会場を駅の近くで探す",
    collecting: "駅から歩いて10分以内の会場を集めています",
    collected: "駅から歩いて10分以内の会場を12件集めました",
    checking: "3月14日の空きを確かめています",
    checked: "3月14日に空いている会場を4件に絞りました",
    venueResult:
      "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。",
    lunch: "食事の担当",
    lunchText: "昼食の弁当を3社で比べる",
    looking: "40個から配達できる店を探しています",
    looked: "40個から配達できる店を3社見つけました",
    asking: "アレルギーの対応を確かめています",
    asked: "アレルギーの対応を確かめました",
    comparing: "1個あたりの値段を比べています",
    compared: "1個あたりの値段を比べました",
    lunchResult:
      "3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。",
    material: "資料の担当",
    materialText: "昨年の参加者アンケートをまとめる",
    searched: "共有フォルダーを探しました",
    locked: "アンケートの集計ファイルを開けませんでした",
    materialResult:
      "ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。",
  },
  zh: {
    basic: "已完成",
    basicNote: "做完后留下汇报收成一行，点开可以重看。",
    open: "保持展开",
    running: "进行中",
    failed: "失败",
    scene: "分头去查",
    again: "再看一遍",
    venue: "场地",
    venueText: "在地铁站附近找一个能坐 40 人的场地",
    collecting: "正在收集离地铁站步行 10 分钟以内的场地",
    collected: "找到 12 个离地铁站步行 10 分钟以内的场地",
    checking: "正在确认 3 月 14 日是否空闲",
    checked: "3 月 14 日空闲的还剩 4 个",
    venueResult:
      "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。",
    lunch: "餐食",
    lunchText: "比较三家公司的午餐盒饭",
    looking: "正在找 40 份起送的店",
    looked: "找到三家 40 份起送的店",
    asking: "正在确认能不能照顾忌口",
    asked: "确认了各家能不能照顾忌口",
    comparing: "正在比较每份的价格",
    compared: "比较了每份的价格",
    lunchResult:
      "三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。",
    material: "资料",
    materialText: "整理去年的参会反馈",
    searched: "在共享文件夹里找到了反馈表",
    locked: "反馈的汇总文件打不开",
    materialResult: "文件设了密码。问一下当时整理的孙晓雯，就可以接着做。",
  },
  en: {
    basic: "Done",
    basicNote:
      "It leaves a report and closes to one line that can be opened again.",
    open: "Held open",
    running: "Running",
    failed: "Failed",
    scene: "Sharing out the work",
    again: "Play again",
    venue: "Venue",
    venueText: "Find a room for 40 people close to the station",
    collecting: "Collecting venues within ten minutes of the station",
    collected: "Collected 12 venues within ten minutes of the station",
    checking: "Checking which are free on 14 March",
    checked: "Four of them are free on 14 March",
    venueResult:
      "Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.",
    lunch: "Lunch",
    lunchText: "Compare packed lunches from three caterers",
    looking: "Looking for caterers who deliver 40 lunches",
    looked: "Found three caterers who deliver 40 lunches",
    asking: "Asking how they deal with allergies",
    asked: "Asked how they deal with allergies",
    comparing: "Comparing the price of each lunch",
    compared: "Compared the price of each lunch",
    lunchResult:
      "All three let you change the number until noon the day before. Only one can leave out egg and wheat.",
    material: "Material",
    materialText: "Sum up last year’s feedback forms",
    searched: "Found the forms in the shared folder",
    locked: "Could not open the file with the results",
    materialResult:
      "The file has a password. Emma put it together last year, so she should be able to help.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <SubAgent
      name={t.venue}
      text={t.venueText}
      state="done"
      tookMs={8700}
      steps={[
        { id: "collect", state: "done", text: t.collected, tookMs: 3400 },
        { id: "check", state: "done", text: t.checked, tookMs: 5300 },
      ]}
      result={t.venueResult}
      style={{ width: 560 }}
    />
  );
}

function HeldOpen() {
  const t = useTexts(texts);
  return (
    <SubAgent
      defaultOpen
      name={t.venue}
      text={t.venueText}
      state="done"
      tookMs={8700}
      result={t.venueResult}
      style={{ width: 560 }}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 4000);
  return (
    <SubAgent
      name={t.venue}
      text={t.venueText}
      state="running"
      since={since}
      steps={[
        { id: "collect", state: "done", text: t.collected, tookMs: 3400 },
        { id: "check", state: "running", text: t.checking },
      ]}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <SubAgent
      name={t.material}
      text={t.materialText}
      state="failed"
      tookMs={6100}
      steps={[
        { id: "search", state: "done", text: t.searched },
        { id: "open", state: "failed", text: t.locked },
      ]}
      result={t.materialResult}
      style={{ width: 560 }}
    />
  );
}

function Team() {
  const t = useTexts(texts);
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <SubAgent
        key={`venue-${since}`}
        style={{ justifySelf: "stretch" }}
        name={t.venue}
        text={t.venueText}
        state={step < 2 ? "running" : "done"}
        since={since}
        tookMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text: step < 1 ? t.collecting : t.collected,
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text: step < 2 ? t.checking : t.checked,
          },
        ]}
        result={step < 2 ? undefined : t.venueResult}
      />
      <SubAgent
        key={`lunch-${since}`}
        style={{ justifySelf: "stretch" }}
        name={t.lunch}
        text={t.lunchText}
        state={step < 3 ? "running" : "done"}
        since={since}
        tookMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text: step < 2 ? t.looking : t.looked,
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text: step < 2 ? t.asking : t.asked,
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text: step < 3 ? t.comparing : t.compared,
          },
        ]}
        result={step < 3 ? undefined : t.lunchResult}
      />
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        {t.again}
      </Button>
    </div>
  );
}

export default function SubAgentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.open} of={HeldOpen} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.scene} of={Team} />
    </Examples>
  );
}
