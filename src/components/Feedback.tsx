import type { Question, Result } from "../types";

interface FeedbackProps {
  question?: Question;
  result?: Result | null;
  showContext?: boolean;
}

const reactionClass = (time: number | null) =>
  time == null ? "" : time < 2 ? "good" : time < 4 ? "mid" : "slow";
const formatTime = (time: number | null) =>
  time == null ? "–" : `${time.toFixed(1)} s`;

export default function Feedback({
  question,
  result,
  showContext,
}: FeedbackProps) {
  if (!result || !question)
    return (
      <div className="fb example">
        <div className="fb-head">
          <span className="pill ex">Example · Beispiel</span>
        </div>
        <dl>
          <dt>You will hear</dt>
          <dd className="de">
            Das macht <mark>vierundsiebzig Franken fünfzig</mark>, bitte.
          </dd>
          <dt>You write</dt>
          <dd className="num">74.50</dd>
        </dl>
        <div className="tip">
          Hear “vier” and write 4 on the right, then hear “siebzig” and add 7 on
          the left. With practice, the number will go directly from your ears to
          the page.
        </div>
      </div>
    );
  return (
    <div className={`fb ${result.ok ? "ok" : "no"}`} role="status">
      <div className="fb-head">
        <span className={`pill ${result.ok ? "ok" : "no"}`}>
          {result.ok
            ? "✓ Correct · Richtig"
            : result.giveUp
              ? "Answer · Lösung"
              : "✗ Incorrect · Falsch"}
        </span>
        {result.reactionTime != null && (
          <span className={`rt ${reactionClass(result.reactionTime)}`}>
            Reaction time {formatTime(result.reactionTime)}
          </span>
        )}
      </div>
      <dl>
        <dt>Correct answer</dt>
        <dd className="num">{question.solution}</dd>
        {!result.giveUp && (
          <>
            <dt>Your answer</dt>
            <dd className="num">{result.answer || "–"}</dd>
          </>
        )}
        <dt>Original Hörtext</dt>
        <dd className="de">
          {showContext ? (
            <>
              {question.before}
              <mark>{question.spokenValue}</mark>
              {question.after}
            </>
          ) : (
            <mark>{question.words}</mark>
          )}
        </dd>
      </dl>
      <div className="tip">{question.tip}</div>
    </div>
  );
}
