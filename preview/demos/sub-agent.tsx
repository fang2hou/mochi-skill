import { useState } from "react";
import type { RunStep } from "../../registry/ui/run-steps";
import { SubAgent } from "../../registry/ui/sub-agent";
import {
  type DemoMeta,
  DemoRow,
  DemoSection,
  defineTexts,
  useTexts,
} from "../src/demo";
import { Replay, useStage } from "../src/replay";

export const meta: DemoMeta = {
  title: { ja: "サブエージェント", zh: "子智能体", en: "Sub-agent" },
  group: "agents",
  order: 11,
};

interface Helper {
  readonly name: string;
  readonly text: string;
  // Each step as it goes on and once it is done.
  readonly steps: readonly (readonly [doing: string, did: string])[];
  readonly result: string;
}

interface SubAgentTexts {
  readonly scene: string;
  readonly sceneNote: string;
  readonly states: string;
  readonly failed: string;
  readonly done: string;
  readonly helpers: readonly Helper[];
  readonly stopped: Helper;
}

const texts = defineTexts<SubAgentTexts>({
  ja: {
    scene: "手分けして調べる",
    sceneNote:
      "それぞれが自分の手順を進め、終わると報告を残して1行に畳まれます。",
    states: "状態",
    failed: "失敗",
    done: "完了",
    helpers: [
      {
        name: "会場の担当",
        text: "40人が入れる会場を駅の近くで探す",
        steps: [
          [
            "駅から歩いて10分以内の会場を集めています",
            "駅から歩いて10分以内の会場を12件集めました",
          ],
          [
            "3月14日の空きを確かめています",
            "3月14日に空いている会場を4件に絞りました",
          ],
        ],
        result:
          "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。",
      },
      {
        name: "食事の担当",
        text: "昼食の弁当を3社で比べる",
        steps: [
          [
            "40個から配達できる店を探しています",
            "40個から配達できる店を3社見つけました",
          ],
          [
            "アレルギーの対応を確かめています",
            "アレルギーの対応を確かめました",
          ],
          ["1個あたりの値段を比べています", "1個あたりの値段を比べました"],
        ],
        result:
          "3社とも前日の正午まで個数を変えられます。卵と小麦を抜いた弁当を用意できるのは1社だけでした。",
      },
    ],
    stopped: {
      name: "資料の担当",
      text: "昨年の参加者アンケートをまとめる",
      steps: [
        ["", "共有フォルダーを探しました"],
        ["", "アンケートの集計ファイルを開けませんでした"],
      ],
      result:
        "ファイルにパスワードがかかっています。作成した木下さんに聞けば、続きに取りかかれます。",
    },
  },
  zh: {
    scene: "分头去查",
    sceneNote: "每个子智能体各走各的步骤，做完后留下汇报，收成一行。",
    states: "状态",
    failed: "失败",
    done: "已完成",
    helpers: [
      {
        name: "场地",
        text: "在地铁站附近找一个能坐 40 人的场地",
        steps: [
          [
            "正在收集离地铁站步行 10 分钟以内的场地",
            "找到 12 个离地铁站步行 10 分钟以内的场地",
          ],
          ["正在确认 3 月 14 日是否空闲", "3 月 14 日空闲的还剩 4 个"],
        ],
        result:
          "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。",
      },
      {
        name: "餐食",
        text: "比较三家公司的午餐盒饭",
        steps: [
          ["正在找 40 份起送的店", "找到三家 40 份起送的店"],
          ["正在确认能不能照顾忌口", "确认了各家能不能照顾忌口"],
          ["正在比较每份的价格", "比较了每份的价格"],
        ],
        result:
          "三家都可以在前一天中午之前改份数，只有一家能单独做不含鸡蛋和小麦的。",
      },
    ],
    stopped: {
      name: "资料",
      text: "整理去年的参会反馈",
      steps: [
        ["", "在共享文件夹里找到了反馈表"],
        ["", "反馈的汇总文件打不开"],
      ],
      result: "文件设了密码。问一下当时整理的孙晓雯，就可以接着做。",
    },
  },
  en: {
    scene: "Sharing out the work",
    sceneNote:
      "Each one goes through steps of its own, then leaves a report and closes to one line.",
    states: "States",
    failed: "Failed",
    done: "Done",
    helpers: [
      {
        name: "Venue",
        text: "Find a room for 40 people close to the station",
        steps: [
          [
            "Collecting venues within ten minutes of the station",
            "Collected 12 venues within ten minutes of the station",
          ],
          [
            "Checking which are free on 14 March",
            "Four of them are free on 14 March",
          ],
        ],
        result:
          "Four venues fit. The cheapest is the first meeting room of the community hall, at £95 for half a day.",
      },
      {
        name: "Lunch",
        text: "Compare packed lunches from three caterers",
        steps: [
          [
            "Looking for caterers who deliver 40 lunches",
            "Found three caterers who deliver 40 lunches",
          ],
          [
            "Asking how they deal with allergies",
            "Asked how they deal with allergies",
          ],
          [
            "Comparing the price of each lunch",
            "Compared the price of each lunch",
          ],
        ],
        result:
          "All three let you change the number until noon the day before. Only one can leave out egg and wheat.",
      },
    ],
    stopped: {
      name: "Material",
      text: "Sum up last year’s feedback forms",
      steps: [
        ["", "Found the forms in the shared folder"],
        ["", "Could not open the file with the results"],
      ],
      result:
        "The file has a password. Emma put it together last year, so she should be able to help.",
    },
  },
});

const stepsAt = (helper: Helper, at: number): readonly RunStep[] =>
  helper.steps.slice(0, at + 1).map(([doing, did], index) => ({
    id: did,
    state: index < at ? "done" : "running",
    text: index < at ? did : doing,
    tookMs: index < at ? 3400 + index * 1900 : undefined,
  }));

interface HelperAtWorkProps {
  readonly helper: Helper;
  readonly stepMs: number;
}

function HelperAtWork({ helper, stepMs }: HelperAtWorkProps) {
  const stage = useStage(helper.steps.length, stepMs);
  const [since] = useState(() => Date.now());
  const done = stage === helper.steps.length;
  return (
    <SubAgent
      name={helper.name}
      text={helper.text}
      state={done ? "done" : "running"}
      steps={stepsAt(helper, stage)}
      result={done ? helper.result : undefined}
      since={since}
      tookMs={done ? stepMs * helper.steps.length : undefined}
    />
  );
}

export default function SubAgentDemo() {
  const t = useTexts(texts);
  const [first] = t.helpers;
  return (
    <>
      <DemoSection
        title={t.scene}
        props={["steps", "result"]}
        note={t.sceneNote}
      >
        <Replay>
          {t.helpers.map((helper, index) => (
            <HelperAtWork
              key={helper.name}
              helper={helper}
              stepMs={2000 + index * 500}
            />
          ))}
        </Replay>
      </DemoSection>
      <DemoSection title={t.states} props={["state"]}>
        <DemoRow label={t.done}>
          {first !== undefined && (
            <SubAgent
              defaultOpen
              name={first.name}
              text={first.text}
              state="done"
              steps={stepsAt(first, first.steps.length)}
              result={first.result}
              tookMs={8700}
            />
          )}
        </DemoRow>
        <DemoRow label={t.failed}>
          <SubAgent
            name={t.stopped.name}
            text={t.stopped.text}
            state="failed"
            steps={t.stopped.steps.map(([, text], index) => ({
              id: text,
              text,
              state: index === 0 ? "done" : "failed",
            }))}
            result={t.stopped.result}
            tookMs={6100}
          />
        </DemoRow>
      </DemoSection>
    </>
  );
}
