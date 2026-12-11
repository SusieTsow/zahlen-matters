import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import CategorySelector from "./components/CategorySelector";
import AudioPlayer from "./components/AudioPlayer";
import AnswerInput from "./components/AnswerInput";
import Feedback from "./components/Feedback";
import ProgressPanel from "./components/ProgressPanel";
import MistakesPanel from "./components/MistakesPanel";
import SettingsPanel from "./components/SettingsPanel";
import { useVoices } from "./hooks/useVoices";
import { CATEGORIES, createQuestion } from "./utils/generators";

const STORAGE_KEY = "zahlen-hoeren-v1";
const supportsSpeech =
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  "SpeechSynthesisUtterance" in window;
function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export default function App() {
  const saved = useMemo(readSaved, []);
  const [selectedCategories, setSelectedCategories] = useState(() =>
    Array.isArray(saved.selectedCategories) && saved.selectedCategories.length
      ? saved.selectedCategories
      : CATEGORIES.map((item) => item.id),
  );
  const [rate, setRate] = useState(saved.rate || 1);
  const [showContext, setShowContext] = useState(saved.showContext ?? true);
  const [selectedVoice, setSelectedVoice] = useState(saved.selectedVoice || "");
  const [stats, setStats] = useState(saved.stats || {});
  const [mistakes, setMistakes] = useState(saved.mistakes || []);
  const [streak, setStreak] = useState(0);
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [speaking, setSpeaking] = useState(false);
  const inputRef = useRef(null);
  const speechStartRef = useRef(null);
  const speechEndRef = useRef(null);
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
    ? CATEGORIES.find((item) => item.id === question.categoryId)
    : null;

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          selectedCategories,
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

  const speak = useCallback(
    (item) => {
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
      selectedCategories[Math.floor(Math.random() * selectedCategories.length)];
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
  const handleKeyDown = (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    if (result) nextQuestion();
    else if (question && answer.trim()) submit(false);
  };
  const toggleCategory = (id) =>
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
      : `${category.en} · ${category.de}`;

  return (
    <div className="wrap">
      <header>
        <h1>Zahlen Matters</h1>
        <p>
          German number listening practice: listen for times, dates, amounts,
          and telephone numbers, then write them as digits. Each question
          records the response time from the end of the recording until
          submission, with a goal of under 2 seconds.
        </p>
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
      <footer>Built with React · Vite · Web Speech API</footer>
    </div>
  );
}
