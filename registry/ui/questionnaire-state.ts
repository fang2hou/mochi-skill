import { type ByLanguage, textIn } from "./locale";

export interface QuestionOption {
  readonly value: string;
  readonly label: string;
  readonly note?: string;
}

export interface Question {
  readonly id: string;
  readonly question: string;
  // Why it asks, in one sentence.
  readonly note?: string;
  readonly kind: "single" | "multiple" | "text";
  readonly options?: readonly QuestionOption[];
  // A last option with words of one's own.
  readonly allowsOther?: boolean;
  // Can be passed over.
  readonly optional?: boolean;
  readonly placeholder?: string;
}

export interface Answer {
  // The values of the options; empty for a free answer.
  readonly chosen: readonly string[];
  // Words of one's own.
  readonly text: string;
}

// By the id of the question. One that was skipped is missing.
export type Answers = Readonly<Record<string, Answer>>;

const places: ByLanguage<(at: number, questions: number) => string> = {
  ja: (at, questions) => `${questions}問中${at}問目`,
  zh: (at, questions) => `第 ${at} 题，共 ${questions} 题`,
  "zh-Hant": (at, questions) => `第 ${at} 題，共 ${questions} 題`,
  ko: (at, questions) => `${questions}개 중 ${at}번째`,
  en: (at, questions) => `Question ${at} of ${questions}`,
};

// `at` counts from 1.
export const placeText = (
  at: number,
  questions: number,
  locale: string,
): string => textIn(places, locale)(at, questions);

export const otherValue = "other";

export const emptyAnswer: Answer = { chosen: [], text: "" };

export function isAnswered(question: Question, answer: Answer): boolean {
  if (question.kind === "text") return answer.text.trim() !== "";
  const other = answer.chosen.includes(otherValue);
  return answer.chosen.length > 0 && (!other || answer.text.trim() !== "");
}

// The answer in the words the user saw.
export function answerWords(
  question: Question,
  answer: Answer,
): readonly string[] {
  if (question.kind === "text") return [answer.text.trim()];
  const labels = (question.options ?? [])
    .filter((option) => answer.chosen.includes(option.value))
    .map((option) => option.label);
  return question.allowsOther && answer.chosen.includes(otherValue)
    ? [...labels, answer.text.trim()]
    : labels;
}

export interface Place {
  // The question shown; as many as there are questions means the summary.
  readonly at: number;
  // It was opened from the summary and leads back there.
  readonly fromSummary: boolean;
}

export const placeAfter = (place: Place, questions: number): Place =>
  place.fromSummary
    ? { at: questions, fromSummary: false }
    : { at: Math.min(place.at + 1, questions), fromSummary: false };

export const placeBefore = (place: Place, questions: number): Place =>
  place.fromSummary
    ? { at: questions, fromSummary: false }
    : { at: Math.max(place.at - 1, 0), fromSummary: false };

export function without(answers: Answers, id: string): Answers {
  const { [id]: _, ...rest } = answers;
  return rest;
}
