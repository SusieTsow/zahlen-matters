import { CATEGORIES } from "../utils/generators";
import type { Stats } from "../types";

interface ProgressPanelProps {
  stats: Stats;
  streak: number;
  onReset: () => void;
}

const reactionClass = (time: number | null) =>
  time == null ? "" : time < 2 ? "good" : time < 4 ? "mid" : "slow";
const formatTime = (time: number | null) =>
  time == null ? "–" : `${time.toFixed(1)} s`;

export default function ProgressPanel({
  stats,
  streak,
  onReset,
}: ProgressPanelProps) {
  const total = Object.values(stats).reduce(
    (sum, item) => ({
      n: sum.n + item.n,
      correct: sum.correct + item.correct,
      reactionTotal: sum.reactionTotal + item.reactionTotal,
      reactionCount: sum.reactionCount + item.reactionCount,
    }),
    { n: 0, correct: 0, reactionTotal: 0, reactionCount: 0 },
  );
  const average = total.reactionCount
    ? total.reactionTotal / total.reactionCount
    : null;
  return (
    <section className="panel">
      <div className="split">
        <h2>Progress · Fortschritt</h2>
        {total.n > 0 && (
          <button className="btn ghost compact" onClick={onReset}>
            Clear
          </button>
        )}
      </div>
      <div className="figs">
        <div className="fig">
          <b>{total.n}</b>
          <span>Questions practiced</span>
        </div>
        <div className="fig">
          <b>
            {total.n ? `${Math.round((total.correct / total.n) * 100)}%` : "–"}
          </b>
          <span>Accuracy</span>
        </div>
        <div className="fig">
          <b className={`rt ${reactionClass(average)}`}>
            {formatTime(average)}
          </b>
          <span>Average reaction</span>
        </div>
      </div>
      {streak > 1 && (
        <p className="empty">{streak} questions answered correctly in a row</p>
      )}
      {total.n === 0 ? (
        <p className="empty">
          After your first question, accuracy and average reaction time will
          appear by type to help you find the areas that need more practice.
        </p>
      ) : (
        <ul className="cats">
          {CATEGORIES.filter((category) => stats[category.id]).map(
            (category) => {
              const item = stats[category.id],
                averageTime = item.reactionCount
                  ? item.reactionTotal / item.reactionCount
                  : null;
              return (
                <li key={category.id}>
                  <span>{category.en}</span>
                  <span className="meta">
                    {item.correct}/{item.n} ·{" "}
                    <span className={`rt ${reactionClass(averageTime)}`}>
                      {formatTime(averageTime)}
                    </span>
                  </span>
                  <div className="bar">
                    <i
                      style={{
                        width: `${Math.round((item.correct / item.n) * 100)}%`,
                      }}
                    />
                  </div>
                </li>
              );
            },
          )}
        </ul>
      )}
    </section>
  );
}
