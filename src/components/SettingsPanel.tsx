interface SettingsPanelProps {
  voices: SpeechSynthesisVoice[];
  selectedVoice: string;
  onVoiceChange: (voiceURI: string) => void;
  rate: number;
  onRateChange: (rate: number) => void;
  showContext: boolean;
  onContextChange: (showContext: boolean) => void;
}

export default function SettingsPanel({
  voices,
  selectedVoice,
  onVoiceChange,
  rate,
  onRateChange,
  showContext,
  onContextChange,
}: SettingsPanelProps) {
  return (
    <section className="panel">
      <h2>Settings · Einstellungen</h2>
      <label className="field">
        Voice · Stimme
        <select
          value={selectedVoice}
          onChange={(event) => onVoiceChange(event.target.value)}
          disabled={!voices.length}
        >
          {voices.length === 0 ? (
            <option value="">System default</option>
          ) : (
            voices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {voice.name} ({voice.lang})
              </option>
            ))
          )}
        </select>
      </label>
      <label className="field">
        <span className="split">
          <span>Speech speed · Tempo</span>
          <span className="rt">{rate.toFixed(2)}×</span>
        </span>
        <input
          type="range"
          min="0.6"
          max="1.5"
          step="0.05"
          value={rate}
          onChange={(event) => onRateChange(Number(event.target.value))}
        />
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={showContext}
          onChange={(event) => onContextChange(event.target.checked)}
        />
        Read in a sentence (more realistic)
      </label>
    </section>
  );
}
