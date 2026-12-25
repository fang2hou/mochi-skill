interface ProgressBarProps {
  readonly value: number;
  readonly max: number;
  readonly label: string;
}

export function ProgressBar({ value, max, label }: ProgressBarProps) {
  const ratio = max === 0 ? 0 : value / max;
  return (
    <div
      className="progress-bar"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemax={max}
    >
      <div className="progress-bar__fill" style={{ scale: `${ratio} 1` }} />
    </div>
  );
}
