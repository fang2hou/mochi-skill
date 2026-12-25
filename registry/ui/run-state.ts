import { type ByLanguage, textIn } from "./locale";

export type RunStepState = "waiting" | "running" | "done" | "failed";
export type RunState = Exclude<RunStepState, "waiting">;

// A failed step ends the run only when nothing came after it: an agent often finds another way.
export function runStateOf(states: readonly RunStepState[]): RunState {
  if (states.includes("running")) return "running";
  const last = states.findLast((state) => state !== "waiting");
  if (last === "failed") return "failed";
  return last === "done" && !states.includes("waiting") ? "done" : "running";
}

const finished: ByLanguage<(steps: number) => string> = {
  ja: (steps) => `${steps}${steps < 10 ? "つ" : ""}の手順を完了`,
  zh: (steps) => `已完成 ${steps} 个步骤`,
  "zh-Hant": (steps) => `已完成 ${steps} 個步驟`,
  ko: (steps) => `${steps}단계 완료`,
  en: (steps) => (steps === 1 ? "Finished 1 step" : `Finished ${steps} steps`),
};

const underWay: ByLanguage<(step: number) => string> = {
  ja: (step) => `手順${step}を実行中`,
  zh: (step) => `正在执行第 ${step} 步`,
  "zh-Hant": (step) => `正在執行第 ${step} 步`,
  ko: (step) => `${step}단계 진행 중`,
  en: (step) => `Working on step ${step}`,
};

const doneOf: ByLanguage<(done: number, steps: number) => string> = {
  ja: (done, steps) => `${steps}件中${done}件完了`,
  zh: (done, steps) => `已完成 ${done} 步，共 ${steps} 步`,
  "zh-Hant": (done, steps) => `已完成 ${done} 步，共 ${steps} 步`,
  ko: (done, steps) => `${steps}단계 중 ${done}단계 완료`,
  en: (done, steps) => `${done} of ${steps} done`,
};

export const doneOfText = (
  done: number,
  steps: number,
  locale: string,
): string => textIn(doneOf, locale)(done, steps);

export const underWayText = (step: number, locale: string): string =>
  textIn(underWay, locale)(step);

export const finishedText = (steps: number, locale: string): string =>
  textIn(finished, locale)(steps);
