export default function AnswerInput({
  value,
  onChange,
  onKeyDown,
  category,
  result,
  onSubmit,
  onNext,
}) {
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
