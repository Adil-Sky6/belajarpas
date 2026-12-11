import { LEARNING_STYLES } from "../data/learning_styles";
import { STYLE_THEMES } from "../data/style_theme";
import type { LearningStyle } from "../types/quiz";
import ProgressBar from "./progress_bar";

const MUTED_BAR_STYLE = "bg-body/40";

interface ScoreRowProps {
  style: LearningStyle;
  score: number;
  total: number;
  isTop: boolean;
  isAnimatedOnMount?: boolean;
}

// Satu baris skor. Gaya dengan skor tertinggi memakai warna aslinya, sisanya diredam
export default function ScoreRow({ style, score, total, isTop, isAnimatedOnMount = true }: ScoreRowProps) {
  const label = LEARNING_STYLES[style].label;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className={isTop ? "font-bold text-heading" : "font-semibold text-heading"}>{label}</span>
        <span>
          <span className="font-bold text-heading">{score}</span> dari {total}
        </span>
      </div>
      <ProgressBar
        value={score}
        max={total}
        label={`Skor ${label}`}
        barClassName={isTop ? STYLE_THEMES[style].bar : MUTED_BAR_STYLE}
        sizeClassName="h-2.5"
        isAnimatedOnMount={isAnimatedOnMount}
      />
    </div>
  );
}
