import type { Answers } from "../../registry/ui/questionnaire-state";
import { begunText } from "./answer-text";
import type { Script, SentFile } from "./chat-script";

export type Phase = "thinking" | "working" | "writing" | "finished" | "stopped";

export interface UserTurn {
  readonly id: string;
  readonly from: "user";
  readonly text: string;
  readonly files: readonly SentFile[];
  // Its name in the thread. Asked anew it gets another one, so the thread takes it for a new question.
  readonly asked?: string;
  // It came back with an earlier version of a message above it, so nobody has just asked it.
  readonly restored?: boolean;
  readonly versions?: Versions;
}

// A message the user has changed, with what followed on each version.
export interface Versions {
  readonly at: number;
  // What the one at `at` says may be old: it is noted when the user leaves it.
  readonly all: readonly {
    readonly text: string;
    readonly after: readonly Turn[];
  }[];
}

export interface AgentTurn {
  readonly id: string;
  readonly from: "agent";
  readonly script: Script;
  readonly phase: Phase;
  // Letters of the thoughts, then of the answer.
  readonly shown: number;
  readonly stepsDone: number;
  readonly startedAt: number;
  readonly phaseAt: number;
  readonly thoughtMs?: number;
  readonly workedMs?: number;
  readonly decision?: "allowed" | "refused";
  readonly decidedAt?: number;
  // What the user wrote with the decision.
  readonly words?: string;
  // Without any answer the user has written a message instead.
  readonly answers?: Answers;
}

export interface DateTurn {
  readonly id: string;
  readonly from: "date";
  readonly at: number;
}

export interface CheckpointTurn {
  readonly id: string;
  readonly from: "checkpoint";
  readonly name: string;
}

export type Turn = UserTurn | AgentTurn | DateTurn | CheckpointTurn;

export const tickMs = 36;
const thinkingMs = 700;

export function newAnswer(id: string, script: Script, now: number): AgentTurn {
  return {
    id,
    from: "agent",
    script,
    phase: "thinking",
    shown: 0,
    stepsDone: 0,
    startedAt: now,
    phaseAt: now,
  };
}

export function oldAnswer(id: string, script: Script): AgentTurn {
  const steps = script.steps ?? [];
  return {
    ...newAnswer(id, script, 0),
    phase: "finished",
    shown: script.text.length,
    stepsDone: steps.length,
    workedMs: steps.reduce((sum, step) => sum + step.ms, 0),
  };
}

export const isRunning = (turn: Turn | undefined): turn is AgentTurn =>
  turn?.from === "agent" &&
  turn.phase !== "finished" &&
  turn.phase !== "stopped";

// The answer is whole, and what comes next is up to the user.
export const isWaiting = (turn: Turn | undefined): turn is AgentTurn =>
  turn?.from === "agent" &&
  turn.phase === "finished" &&
  ((turn.script.approval !== undefined && turn.decision === undefined) ||
    (turn.script.inquiry !== undefined && turn.answers === undefined));

// How long the turn stays as it is before `afterwards` applies.
export function waitOf(turn: AgentTurn): number {
  if (turn.phase === "thinking" && turn.script.thoughts === undefined)
    return thinkingMs;
  if (turn.phase === "working")
    return turn.script.steps?.[turn.stepsDone]?.ms ?? 0;
  return tickMs;
}

// `letters` is how many come at a time; `Infinity` writes the answer at once.
export function afterwards(
  turn: AgentTurn,
  letters: number,
  now: number,
): AgentTurn {
  const { thoughts, steps = [], text } = turn.script;
  if (turn.phase === "thinking") {
    if (thoughts !== undefined && turn.shown < thoughts.length)
      return { ...turn, shown: turn.shown + letters };
    return {
      ...turn,
      phase: steps.length > 0 ? "working" : "writing",
      shown: 0,
      thoughtMs: now - turn.startedAt,
      phaseAt: now,
    };
  }
  if (turn.phase === "working") {
    const stepsDone = turn.stepsDone + 1;
    return stepsDone < steps.length
      ? { ...turn, stepsDone }
      : {
          ...turn,
          stepsDone,
          phase: "writing",
          workedMs: now - turn.phaseAt,
          phaseAt: now,
        };
  }
  const shown = Math.min(turn.shown + letters, text.length);
  return {
    ...turn,
    shown,
    phase: shown === text.length ? "finished" : "writing",
  };
}

// An answer that was stopped keeps what is there.
export function stoppedAt(turn: AgentTurn, now: number): AgentTurn {
  const took = now - turn.phaseAt;
  return {
    ...turn,
    phase: "stopped",
    ...(turn.phase === "thinking" && { shown: 0, thoughtMs: took }),
    ...(turn.phase === "working" && { workedMs: took }),
  };
}

export const answerOf = (turn: AgentTurn): string =>
  turn.phase === "thinking" || turn.phase === "working"
    ? ""
    : begunText(turn.script.text, turn.shown);

interface Asked {
  readonly turn: UserTurn;
  readonly at: number;
  readonly versions: Versions;
}

// The question with its versions as they are now.
function askedAt(turns: readonly Turn[], id: string): Asked | undefined {
  const at = turns.findIndex((turn) => turn.id === id);
  const turn = turns[at];
  if (turn?.from !== "user") return undefined;
  const now = { text: turn.text, after: turns.slice(at + 1) };
  const { at: shown, all } = turn.versions ?? { at: 0, all: [now] };
  return { turn, at, versions: { at: shown, all: all.with(shown, now) } };
}

// The question in other words. The answer to them is still to come; what followed on the old ones is kept.
export function reworded(
  turns: readonly Turn[],
  id: string,
  text: string,
  asked: string,
): readonly Turn[] {
  const found = askedAt(turns, id);
  if (found === undefined) return turns;
  const { turn, at, versions } = found;
  const all = [...versions.all, { text, after: [] }];
  return [
    ...turns.slice(0, at),
    { ...turn, text, asked, versions: { at: all.length - 1, all } },
  ];
}

export function versionShown(
  turns: readonly Turn[],
  id: string,
  shown: number,
): readonly Turn[] {
  const found = askedAt(turns, id);
  const version = found?.versions.all[shown];
  if (found === undefined || version === undefined) return turns;
  const { turn, at, versions } = found;
  return [
    ...turns.slice(0, at),
    { ...turn, text: version.text, versions: { ...versions, at: shown } },
    ...version.after.map((each) =>
      each.from === "user" ? { ...each, restored: true } : each,
    ),
  ];
}
