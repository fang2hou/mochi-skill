import type { DictationPhase } from "../../registry/ui/dictation";
import type {
  VoiceCaption,
  VoiceState,
} from "../../registry/ui/voice-conversation";

import {
  type Heard,
  heardAfter,
  murmur,
  type Spoken,
  type VoiceScript,
  wholeOf,
  wordsOf,
} from "./voice-script";

// Something that goes on by itself and is watched: `show` replaces what is seen, `wait` leaves room for a stop.
abstract class Play<Shown> {
  shown: Shown;
  readonly #listeners = new Set<() => void>();
  #speaking = 0;
  #timer = 0;
  #ended = false;

  constructor(shown: Shown) {
    this.shown = shown;
  }

  readonly subscribe = (listener: () => void) => {
    this.#listeners.add(listener);
    return () => void this.#listeners.delete(listener);
  };
  readonly now = () => this.shown;
  // Of whoever speaks at this moment.
  readonly level = () =>
    this.#speaking === 0 ? 0 : murmur(performance.now() - this.#speaking);

  protected show(next: Partial<Shown>) {
    this.shown = { ...this.shown, ...next };
    for (const listener of this.#listeners) listener();
  }
  protected speaks(on: boolean) {
    if (on !== this.#speaking > 0) this.#speaking = on ? performance.now() : 0;
  }
  protected after(ms: number, next: () => void) {
    window.clearTimeout(this.#timer);
    if (!this.#ended) this.#timer = window.setTimeout(next, ms);
  }
  close() {
    this.#ended = true;
    window.clearTimeout(this.#timer);
  }
}

export interface DictationShown extends Heard {
  readonly phase: DictationPhase;
  readonly since: number | undefined;
}

const askingMs = 900;
const beforeWordsMs = 700;
const leastWordMs = 240;

export class DictationPlay extends Play<DictationShown> {
  readonly #script: VoiceScript;
  #count = 0;

  constructor(script: VoiceScript) {
    super({ phase: "asking", since: undefined, text: "", rest: "" });
    this.#script = script;
  }

  start() {
    this.after(askingMs, () => {
      this.show({ phase: "listening", since: Date.now() });
      this.after(beforeWordsMs, () => this.#hear(1));
    });
  }

  // Whoever accepts gives the service the time to settle the last words.
  accepted(): string {
    const { text, rest } = this.shown;
    if (rest === "") return text;
    return wholeOf(this.#script.dictated.slice(0, this.#count));
  }

  #hear(count: number) {
    this.#count = count;
    const { dictated, msPerLetter } = this.#script;
    this.show(heardAfter(dictated, count));
    const piece = dictated[count - 1];
    this.speaks(piece !== undefined);
    if (piece === undefined) return;
    this.after(leastWordMs + piece[0].length * msPerLetter, () =>
      this.#hear(count + 1),
    );
  }
}

export interface TalkShown {
  readonly state: VoiceState;
  readonly caption: VoiceCaption | undefined;
  readonly muted: boolean;
}

export interface TalkEvents {
  readonly onQuestion: (text: string) => void;
  readonly onAnswer: (text: string) => void;
}

const connectMs = 1100;
const beforeUserMs = 1500;
const beforeThinkingMs = 650;
const thinkMs = 1500;
const betweenSentencesMs = 420;

const cutOff = (text: string) =>
  /[.。?？!！]$/.test(text.trim()) ? text : `${text.trimEnd()}…`;

export class TalkPlay extends Play<TalkShown> {
  readonly #script: VoiceScript;
  readonly #language: string;
  readonly #events: TalkEvents;
  #turn = 0;
  // What of the answer has been said so far.
  #said = "";
  #heard = 0;

  constructor(script: VoiceScript, language: string, events: TalkEvents) {
    super({ state: "connecting", caption: undefined, muted: false });
    this.#script = script;
    this.#language = language;
    this.#events = events;
  }

  get #spoken() {
    return this.#script.talk[this.#turn];
  }

  start() {
    this.after(connectMs, () => this.#listen());
  }

  mute(muted: boolean) {
    this.show({ muted });
    if (this.shown.state !== "listening") return;
    if (!muted) return this.#listen();
    this.speaks(false);
    this.after(0, () => undefined);
  }

  // Only what was heard of the answer has been said.
  interrupt() {
    if (this.shown.state !== "speaking") return;
    this.#answered(cutOff(this.#said));
    this.show({ caption: undefined });
    this.#listen();
  }

  end() {
    const { state } = this.shown;
    if (state === "speaking") this.#answered(cutOff(this.#said));
    if (state === "thinking")
      this.#answered(this.#spoken?.agent.join(this.#gap) ?? "");
    this.close();
  }

  get #gap() {
    return this.#language === "en" ? " " : "";
  }

  #answered(text: string) {
    if (text !== "") this.#events.onAnswer(text);
    this.#turn++;
    this.#said = "";
    this.speaks(false);
  }

  #listen() {
    this.#heard = 0;
    this.show({ state: "listening" });
    if (!this.shown.muted && this.#spoken !== undefined)
      this.after(beforeUserMs, () => this.#hear());
  }

  #hear() {
    const spoken = this.#spoken;
    if (spoken === undefined) return;
    this.#heard++;
    const { text, rest } = heardAfter(spoken.user, this.#heard);
    this.show({
      caption: { id: `user ${this.#turn}`, from: "user", text, rest },
    });
    const piece = spoken.user[this.#heard - 1];
    this.speaks(piece !== undefined);
    if (piece !== undefined)
      this.after(leastWordMs + piece[0].length * this.#script.msPerLetter, () =>
        this.#hear(),
      );
    else this.after(beforeThinkingMs, () => this.#think(spoken));
  }

  #think(spoken: Spoken) {
    this.#events.onQuestion(wholeOf(spoken.user));
    this.show({ state: "thinking" });
    this.after(thinkMs, () => {
      this.show({ state: "speaking" });
      this.#say(spoken, 0, 0);
    });
  }

  #say(spoken: Spoken, sentence: number, count: number) {
    const whole = spoken.agent[sentence];
    if (whole === undefined) {
      this.#answered(this.#said);
      this.#listen();
      return;
    }
    const words = wordsOf(whole, this.#language);
    const word = words[count];
    this.speaks(word !== undefined);
    if (word === undefined) {
      this.after(betweenSentencesMs, () => this.#say(spoken, sentence + 1, 0));
      return;
    }
    if (count === 0 && this.#said !== "") this.#said += this.#gap;
    this.#said += word;
    this.show({
      caption: {
        id: `agent ${this.#turn} ${sentence}`,
        from: "agent",
        text: words.slice(0, count + 1).join(""),
        rest: words.slice(count + 1).join(""),
      },
    });
    this.after(60 + word.length * this.#script.msPerLetter, () =>
      this.#say(spoken, sentence, count + 1),
    );
  }
}
