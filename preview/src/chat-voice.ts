import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { Reading } from "../../registry/ui/read-aloud";
import type { ChatAgent } from "./chat-agent";
import type { AgentTurn } from "./chat-turns";
import { useLanguage, useTexts } from "./language";
import {
  DictationPlay,
  type DictationShown,
  TalkPlay,
  type TalkShown,
} from "./voice-play";
import { voiceTexts } from "./voice-texts";

const nothing = () => () => undefined;
const none = () => undefined;

interface Dictating {
  readonly shown: DictationShown | undefined;
  readonly level: () => number;
  readonly accepted: () => string;
  readonly start: () => void;
  readonly stop: () => void;
}

export function useDictation(): Dictating {
  const script = useTexts(voiceTexts);
  const [play, setPlay] = useState<DictationPlay>();
  useEffect(() => () => play?.close(), [play]);
  const shown = useSyncExternalStore<DictationShown | undefined>(
    play?.subscribe ?? nothing,
    play?.now ?? none,
  );
  return {
    shown,
    level: play?.level ?? (() => 0),
    accepted: () => play?.accepted() ?? "",
    start: () => {
      const next = new DictationPlay(script);
      setPlay(next);
      next.start();
    },
    stop: () => setPlay(undefined),
  };
}

interface Talking {
  readonly shown: TalkShown | undefined;
  readonly play: TalkPlay | undefined;
  readonly start: () => void;
  readonly end: () => void;
}

export function useTalk(chat: string, agent: ChatAgent): Talking {
  const script = useTexts(voiceTexts);
  const language = useLanguage();
  const [play, setPlay] = useState<TalkPlay>();
  // Another conversation is opened, or another page: what was said until then stays.
  useEffect(() => () => play?.end(), [play]);
  const shown = useSyncExternalStore<TalkShown | undefined>(
    play?.subscribe ?? nothing,
    play?.now ?? none,
  );
  return {
    shown,
    play,
    start: () => {
      const next = new TalkPlay(script, language, {
        onQuestion: (text) => agent.hear(chat, text),
        onAnswer: (text) => agent.said(chat, text),
      });
      setPlay(next);
      next.start();
    },
    end: () => setPlay(undefined),
  };
}

interface ReadTurn {
  readonly id: string;
  readonly state: Reading;
  // Milliseconds that are left to read.
  readonly left: number;
  readonly since: number;
}

// One answer at a time. No voice is heard; only its state goes on for as long as it would take.
export function useReading() {
  const { msPerLetter } = useTexts(voiceTexts);
  const [read, setRead] = useState<ReadTurn>();
  const now = useRef(read);
  useEffect(() => {
    now.current = read;
    if (read?.state !== "playing") return undefined;
    const timer = window.setTimeout(() => setRead(undefined), read.left);
    return () => window.clearTimeout(timer);
  }, [read]);
  const onReading = useCallback(
    (turn: AgentTurn, state: Reading) => {
      const own = now.current?.id === turn.id ? now.current : undefined;
      if (state === "stopped") return setRead(undefined);
      const whole = turn.script.text.length * msPerLetter;
      const past = own?.state === "playing" ? Date.now() - own.since : 0;
      return setRead({
        id: turn.id,
        state,
        left: Math.max(0, (own?.left ?? whole) - past),
        since: Date.now(),
      });
    },
    [msPerLetter],
  );
  const stop = useCallback(() => setRead(undefined), []);
  return { read, onReading, stop };
}
