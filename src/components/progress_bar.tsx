import { useEffect, useState } from "react";

const FULL_PERCENT = 100;

interface ProgressBarProps {
  value: number;
  max: number;
  label: string;
  barClassName?: string;
  sizeClassName?: string;
  isAnimatedOnMount?: boolean;
}

// Bar yang lebarnya bergerak halus saat nilai berubah
export default function ProgressBar({
  value,
  max,
  label,
  barClassName = "bg-primary",
  sizeClassName = "h-2",
  isAnimatedOnMount = false,
}: ProgressBarProps) {
  const [shownValue, setShownValue] = useState(isAnimatedOnMount ? 0 : value);

  // Tunda satu frame supaya transisi lebar terlihat
  useEffect(() => {
    const frameId = requestAnimationFrame(() => setShownValue(value));
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={`w-full overflow-hidden rounded-full bg-line ${sizeClassName}`}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-700 ease-out ${barClassName}`}
        style={{ width: `${(shownValue / max) * FULL_PERCENT}%` }}
      />
    </div>
  );
}
