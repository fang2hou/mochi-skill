import type { Question } from "../../registry/ui/questionnaire-state";

// The same shape as `Source` of the part, whose file brings styles the tests know nothing of.
export interface Evidence {
  readonly title: string;
  readonly place: string;
  readonly excerpt?: string;
}

export interface WorkStep {
  readonly plan: string;
  readonly result: string;
  readonly detail?: string;
  readonly ms: number;
}

export interface SentFile {
  readonly name: string;
  readonly bytes: number;
}

export interface Request {
  readonly request: string;
  readonly facts: readonly (readonly [name: string, value: string])[];
  readonly allow: string;
  readonly refuse: string;
  readonly allowed: string;
  readonly refused: string;
  readonly then: Script;
  readonly instead: Script;
}

// What it has to know before it can go on.
export interface Inquiry {
  readonly questions: readonly Question[];
  readonly then: Script;
}

// What the agent does and says to one question; `answer-text.ts` tells how `text` is written.
export interface Script {
  readonly text: string;
  // What went through its mind before it began.
  readonly thoughts?: string;
  readonly steps?: readonly WorkStep[];
  readonly sources?: readonly Evidence[];
  readonly file?: SentFile;
  readonly approval?: Request;
  readonly inquiry?: Inquiry;
  readonly next?: readonly string[];
}
