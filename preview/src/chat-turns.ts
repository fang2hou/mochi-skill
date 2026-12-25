import type { Answers } from "../../registry/ui/questionnaire-state";
import { begunText } from "./answer-text";
import type { Script, SentFile } from "./chat-script";

export type Phase = "thinking" | "working" | "writing" | "finished" | "stopped";

export interface UserTurn {
  readonly id: string;
  readonly from: "user";
  readonly text: string;
  readonly files: readonly SentFile[];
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
  // What the user wants instead of what was refused.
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
