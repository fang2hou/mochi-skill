"use client";

import { useCallback, useEffect, useRef } from "react";
import { loudnessOf } from "./voice-motion";

const samplesAtOnce = 1024;

// How loud a stream is at this moment, for a `level`: the microphone the app has asked for, or the voice it plays.
// It opens no microphone and plays nothing; without a stream it is silent.
export function useStreamLevel(stream: MediaStream | undefined): () => number {
  const listener = useRef<() => number>(undefined);
  useEffect(() => {
    if (stream === undefined || stream.getAudioTracks().length === 0)
      return undefined;
    const context = new AudioContext();
    const source = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser();
    analyser.fftSize = samplesAtOnce;
    source.connect(analyser);
    const samples = new Float32Array(samplesAtOnce);
    listener.current = () => {
      analyser.getFloatTimeDomainData(samples);
      return loudnessOf(samples);
    };
    return () => {
      listener.current = undefined;
      source.disconnect();
      void context.close();
    };
  }, [stream]);
  return useCallback(() => listener.current?.() ?? 0, []);
}
