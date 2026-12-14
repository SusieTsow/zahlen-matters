interface AudioPlayerProps {
  title: string;
  subtitle: string;
  speaking: boolean;
  onPlay: () => void;
  disabled: boolean;
  replaying: boolean;
}

export default function AudioPlayer({
  title,
  subtitle,
  speaking,
  onPlay,
  disabled,
  replaying,
}: AudioPlayerProps) {
  return (
    <div className="stage">
      <button
        className="play"
        aria-label={replaying ? "Listen again" : "Play a new question"}
        disabled={disabled}
        onClick={onPlay}
      >
        {replaying ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
          </svg>
        )}
      </button>
      <div className="stage-text">
        <div className={`wave ${speaking ? "on" : ""}`} aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <i key={n} />
          ))}
        </div>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}
