import { useEffect, useState } from "react";

export function useVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return undefined;
    const load = () => {
      const all = window.speechSynthesis.getVoices();
      setVoices(all.filter((voice) => /^de/i.test(voice.lang)));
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
