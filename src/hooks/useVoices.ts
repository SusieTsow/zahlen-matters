import { useEffect, useState } from "react";

const NOVELTY_VOICE_NAMES = [
  "Eddy",
  "Flo",
  "Grandma",
  "Grandpa",
  "Reed",
  "Rocko",
  "Sandy",
  "Shelley",
  "Albert",
  "Bad News",
  "Bahh",
  "Bells",
  "Boing",
  "Bubbles",
  "Cellos",
  "Deranged",
  "Fred",
  "Good News",
  "Hysterical",
  "Jester",
  "Junior",
  "Organ",
  "Princess",
  "Ralph",
  "Trinoids",
  "Whisper",
  "Zarvox",
] as const;

export function useVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return undefined;
    const load = () => {
      const all = window.speechSynthesis.getVoices();
      const naturalGermanVoices = all.filter((voice) => {
        const lang = voice.lang.toLowerCase();
        if (lang !== "de-ch" && lang !== "de-de") return false;

        const name = voice.name.toLowerCase();
        return !NOVELTY_VOICE_NAMES.some((noveltyName) =>
          name.includes(noveltyName.toLowerCase()),
        );
      });
      setVoices(
        naturalGermanVoices.length
          ? naturalGermanVoices
          : all.filter((voice) => /^de/i.test(voice.lang)),
      );
      if (all.length) setLoaded(true);
    };
    load();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    const timeout = window.setTimeout(() => {
      load();
      setLoaded(true);
    }, 1500);
    return () => {
      window.clearTimeout(timeout);
      window.speechSynthesis.removeEventListener?.("voiceschanged", load);
    };
  }, []);
  return { voices, loaded };
}
