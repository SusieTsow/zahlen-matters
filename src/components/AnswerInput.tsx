import type { KeyboardEvent } from "react";
import type { Category, Result } from "../types";

interface AnswerInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  category: Category | null;
  result: Result | null;
  onSubmit: () => void;
  onNext: () => void;
}

export default function AnswerInput({
  value,
  onChange,
  onKeyDown,
  category,
  result,
  onSubmit,
  onNext,
}: AnswerInputProps) {
  return (
    <>
      <div className="answer">
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck="false"
          aria-label="Number you heard"
          placeholder={
            category
              ? `For example ${category.format.split(/[ (]/)[0]}`
              : "Press play first"
          }
          value={value}
          readOnly={!!result}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
        />
        {result ? (
          <button className="btn primary" onClick={onNext}>
            Next question ↵
          </button>
        ) : (
          <button
            className="btn primary"
            disabled={!value.trim()}
            onClick={onSubmit}
          >
            Check ↵
          </button>
        )}
      </div>
      <div className="fmt">
        {category ? (
          <>
            Format: <code>{category.format}</code>
          </>
        ) : (
          <>
            Press <kbd>Enter</kbd> to start, submit, or move to the next
            question.
          </>
        )}
      </div>
    </>
  );
}
