import type { Mistake } from "../types";

interface MistakesPanelProps {
  mistakes: Mistake[];
}

export default function MistakesPanel({ mistakes }: MistakesPanelProps) {
  return (
    <section className="panel">
      <h2>Recent mistakes · Fehler</h2>
      {mistakes.length === 0 ? (
        <p className="empty">
          Questions you answered incorrectly will appear here for review.
        </p>
      ) : (
        <ul className="miss">
          {mistakes.map((mistake) => (
            <li key={mistake.id}>
              <b>{mistake.solution}</b>
              <span>{mistake.words}</span>
              {mistake.answer && <span>Your answer: {mistake.answer}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
