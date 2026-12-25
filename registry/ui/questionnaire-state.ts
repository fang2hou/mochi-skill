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
  // Every choice ends with a row for the user's own words. This leaves it out, where only the given options make
  // sense, such as a yes to conditions.
  readonly onlyOptions?: boolean;
  // Can be passed over.
  readonly optional?: boolean;
  // The hint in the field for a free answer or for one's own words.
  readonly placeholder?: string;
}

export interface Answer {
  // The values of the chosen options.
  readonly chosen: readonly string[];
  // Words of one's own: a free answer, or what was said instead of the options or along with them.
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

export const emptyAnswer: Answer = { chosen: [], text: "" };

export const isAnswered = ({ chosen, text }: Answer): boolean =>
  chosen.length > 0 || text.trim() !== "";

// What stands in the form. The words stay there when another option is chosen; `own` says whether they count.
export interface Draft extends Answer {
  readonly own: boolean;
}

export type Drafts = Readonly<Record<string, Draft>>;

export function draftOf(
  { kind, onlyOptions = false }: Question,
  { chosen, text }: Answer = emptyAnswer,
): Draft {
  if (kind === "text") return { chosen: [], text, own: true };
  const own = !onlyOptions && text.trim() !== "";
  return { chosen: own && kind === "single" ? [] : chosen, text, own };
}

export const withOption = (draft: Draft, value: string): Draft => ({
  ...draft,
  chosen: [value],
  own: false,
});

export const withOwn = ({ kind }: Question, draft: Draft): Draft => ({
  ...draft,
  chosen: kind === "single" ? [] : draft.chosen,
  own: true,
});

// Writing chooses the row. Emptied, it is let go where other options can stand without it.
export const withWords = (
  question: Question,
  draft: Draft,
  text: string,
): Draft => ({
  ...withOwn(question, draft),
  text,
  own: question.kind !== "multiple" || text.trim() !== "",
});

export const answerIn = ({ chosen, text, own }: Draft): Answer => ({
  chosen,
  text: own ? text.trim() : "",
});

export const answersIn = (
  questions: readonly Question[],
  drafts: Drafts,
): Answers =>
  Object.fromEntries(
    questions.flatMap((question) => {
      const answer = answerIn(drafts[question.id] ?? draftOf(question));
      return isAnswered(answer) ? [[question.id, answer] as const] : [];
    }),
  );

// The answer in the words the user saw.
export function answerWords(
  { options = [] }: Question,
  { chosen, text }: Answer,
): readonly string[] {
  const labels = options
    .filter(({ value }) => chosen.includes(value))
    .map(({ label }) => label);
  return text.trim() === "" ? labels : [...labels, text.trim()];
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

export function without(drafts: Drafts, id: string): Drafts {
  const { [id]: _, ...rest } = drafts;
  return rest;
}
