import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import CategorySelector from "./components/CategorySelector";
import AudioPlayer from "./components/AudioPlayer";
import AnswerInput from "./components/AnswerInput";
import Feedback from "./components/Feedback";
import ProgressPanel from "./components/ProgressPanel";
import MistakesPanel from "./components/MistakesPanel";
import SettingsPanel from "./components/SettingsPanel";
import { useVoices } from "./hooks/useVoices";
import { CATEGORIES, createQuestion } from "./utils/generators";
import type { Mistake, Question, Result, SavedState, Stats } from "./types";

const STORAGE_KEY = "zahlen-hoeren-v1";
const THEME_STORAGE_KEY = "zahlen-theme-v1";
type Theme = "light" | "dark";

const supportsSpeech =
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  "SpeechSynthesisUtterance" in window;

function readThemePreference(): { theme: Theme; hasChosen: boolean } {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "light" || savedTheme === "dark")
      return { theme: savedTheme, hasChosen: true };
  } catch {
    // Storage can be unavailable in private browsing modes.
  }
  return {
    theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    hasChosen: false,
  };
}

function readSaved(): SavedState {
  try {
    return (JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") ||
      {}) as SavedState;
  } catch {
    return {};
  }
}

export default function App() {
  const saved = useMemo(readSaved, []);
  const [themePreference, setThemePreference] = useState(readThemePreference);
  const [selectedCategories, setSelectedCategories] = useState(() => {
    if (
      Array.isArray(saved.selectedCategories) &&
      saved.selectedCategories.length
    ) {
      if (
        saved.categoryMigration !== 1 &&
        !saved.selectedCategories.includes("decade")
      ) {
        return [...saved.selectedCategories, "decade"];
      }
      return saved.selectedCategories;
    }
    return CATEGORIES.map((item) => item.id);
  });
  const [rate, setRate] = useState(saved.rate || 1);
  const [showContext, setShowContext] = useState(saved.showContext ?? true);
  const [selectedVoice, setSelectedVoice] = useState(saved.selectedVoice || "");
  const [stats, setStats] = useState<Stats>(saved.stats || {});
  const [mistakes, setMistakes] = useState<Mistake[]>(saved.mistakes || []);
  const [streak, setStreak] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const speechStartRef = useRef<number | null>(null);
  const speechEndRef = useRef<number | null>(null);
  const { voices, loaded: voicesLoaded } = useVoices();
  const voice = useMemo(
    () =>
      voices.find((item) => item.voiceURI === selectedVoice) ||
      voices.find((item) => /de[-_]CH/i.test(item.lang)) ||
      voices.find((item) => /de[-_]DE/i.test(item.lang)) ||
      voices[0] ||
      null,
    [voices, selectedVoice],
  );
  const category = question
    ? CATEGORIES.find((item) => item.id === question.categoryId) || null
    : null;

  useEffect(() => {
    if (themePreference.hasChosen) return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const updateTheme = () => {
      const theme = mediaQuery.matches ? "dark" : "light";
      document.documentElement.dataset.theme = theme;
      setThemePreference({ theme, hasChosen: false });
    };
    updateTheme();
    mediaQuery.addEventListener("change", updateTheme);
    return () => mediaQuery.removeEventListener("change", updateTheme);
  }, [themePreference.hasChosen]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedCategories,
          categoryMigration: 1,
          rate,
          showContext,
          selectedVoice,
          stats,
          mistakes,
        }),
      );
    } catch {
      /* Storage can be unavailable in private browsing modes. */
    }
  }, [selectedCategories, rate, showContext, selectedVoice, stats, mistakes]);

  const toggleTheme = () => {
    const theme = themePreference.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setThemePreference({ theme, hasChosen: true });
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage can be unavailable in private browsing modes.
    }
  };

  const speak = useCallback(
    (item: Question) => {
      if (!supportsSpeech || !item) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        showContext
          ? `${item.before}${item.spokenValue}${item.after}`
          : item.words,
      );
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else utterance.lang = "de-CH";
      utterance.rate = rate;
      speechStartRef.current = performance.now();
      speechEndRef.current = null;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => {
        setSpeaking(false);
        speechEndRef.current = performance.now();
      };
      utterance.onerror = () => {
        setSpeaking(false);
        speechEndRef.current = performance.now();
      };
      window.speechSynthesis.speak(utterance);
    },
    [rate, showContext, voice],
  );

  const nextQuestion = useCallback(() => {
    const categoryId =
      selectedCategories[
        Math.floor(Math.random() * selectedCategories.length)
      ] || CATEGORIES[0].id;
    const next = createQuestion(categoryId);
    setQuestion(next);
    setAnswer("");
    setResult(null);
    speak(next);
    window.setTimeout(() => inputRef.current?.focus(), 50);
  }, [selectedCategories, speak]);

  const replay = () => {
    if (question) {
      speak(question);
      inputRef.current?.focus();
    }
  };
  const submit = (giveUp = false) => {
    if (!question || result) return;
    const correct = !giveUp && question.check(answer);
    const timingBase = speechEndRef.current ?? speechStartRef.current;
    const reactionTime =
      giveUp || timingBase == null
        ? null
        : Math.max(0, (performance.now() - timingBase) / 1000);
    setStats((current) => {
      const previous = current[question.categoryId] || {
        n: 0,
        correct: 0,
        reactionTotal: 0,
        reactionCount: 0,
      };
      const hasReaction = correct && reactionTime != null;
      return {
        ...current,
        [question.categoryId]: {
          n: previous.n + 1,
          correct: previous.correct + (correct ? 1 : 0),
          reactionTotal:
            previous.reactionTotal + (hasReaction ? reactionTime : 0),
          reactionCount: previous.reactionCount + (hasReaction ? 1 : 0),
        },
      };
    });
    setStreak((current) => (correct ? current + 1 : 0));
    if (!correct)
      setMistakes((current) =>
        [
          {
            id: `${Date.now()}-${Math.random()}`,
            categoryId: question.categoryId,
            words: question.words,
            solution: question.solution,
            answer: giveUp ? "" : answer,
          },
          ...current,
        ].slice(0, 8),
      );
    setResult({ ok: correct, reactionTime, answer, giveUp });
    inputRef.current?.focus();
  };
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    if (result) nextQuestion();
    else if (question && answer.trim()) submit(false);
  };
  const toggleCategory = (id: string) =>
    setSelectedCategories((current) =>
      current.includes(id)
        ? current.length > 1
          ? current.filter((item) => item !== id)
          : current
        : [...current, id],
    );
  const resetProgress = () => {
    if (window.confirm("Clear all practice statistics and mistakes?")) {
      setStats({});
      setMistakes([]);
      setStreak(0);
    }
  };

  const stageTitle = !question
    ? "Press play to start"
    : speaking
      ? "Speaking…"
      : result
        ? result.ok
          ? "Correct"
          : "Try again"
        : "Write the number you hear";
  const stageSubtitle = !question
    ? "Write the Arabic numeral as soon as you hear it; do not translate it first."
    : result
      ? "Press Enter or “Next question” to continue."
      : `${category?.en || ""} · ${category?.de || ""}`;

  return (
    <div className="wrap">
      <header>
        <div className="header-copy">
          <h1>Zahlen Matters</h1>
          <p>German Number Listening Practice</p>
        </div>
        <button
          className="theme-switch"
          type="button"
          role="switch"
          aria-checked={themePreference.theme === "dark"}
          aria-label="Dark mode"
          onClick={toggleTheme}
        >
          <span>Dark mode</span>
          <span className="theme-switch__track" aria-hidden="true" />
        </button>
      </header>
      <div className="grid">
        <main className="panel trainer-panel">
          {!supportsSpeech && (
            <div className="notice">
              This browser does not support speech synthesis (Web Speech).
              Please open the app in Chrome, Edge, or Safari.
            </div>
          )}
          {supportsSpeech && voicesLoaded && voices.length === 0 && (
            <div className="notice">
              No German voice was found. The system default voice will be used,
              which may sound inaccurate. You can install a German voice
              (Deutsch) in your system settings.
            </div>
          )}
          <CategorySelector
            selected={selectedCategories}
            onToggle={toggleCategory}
          />
          <AudioPlayer
            title={stageTitle}
            subtitle={stageSubtitle}
            speaking={speaking}
            disabled={!supportsSpeech}
            replaying={!!question && !result}
            onPlay={question && !result ? replay : nextQuestion}
          />
          <AnswerInput
            value={answer}
            onChange={setAnswer}
            onKeyDown={handleKeyDown}
            category={category}
            result={result}
            onSubmit={() => submit(false)}
            onNext={nextQuestion}
          />
          {question && !result && (
            <div className="row">
              <button className="btn" onClick={replay}>
                Listen again
              </button>
              <button className="btn ghost" onClick={() => submit(true)}>
                Show answer
              </button>
            </div>
          )}
          {question ? (
            <Feedback
              question={question}
              result={result}
              showContext={showContext}
            />
          ) : (
            <Feedback />
          )}
        </main>
        <aside className="side">
          <ProgressPanel
            stats={stats}
            streak={streak}
            onReset={resetProgress}
          />
          <MistakesPanel mistakes={mistakes} />
          <SettingsPanel
            voices={voices}
            selectedVoice={voice?.voiceURI || ""}
            onVoiceChange={setSelectedVoice}
            rate={rate}
            onRateChange={setRate}
            showContext={showContext}
            onContextChange={setShowContext}
          />
        </aside>
      </div>
      {/* <footer>Built with React · Vite · Web Speech API</footer> */}
    </div>
  );
}
