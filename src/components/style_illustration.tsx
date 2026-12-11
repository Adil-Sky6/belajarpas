import type { ReactElement } from "react";
import type { LearningStyle } from "../types/quiz";
import { STYLE_THEMES } from "../data/style_theme";

interface StyleIllustrationProps {
  style: LearningStyle;
  className?: string;
}

// Peta konsep: kotak tengah terhubung ke empat topik
function VisualArt() {
  return (
    <>
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.35">
        <path d="M60 52L44 34" />
        <path d="M100 52L116 34" />
        <path d="M100 68L116 86" />
        <path d="M60 68L44 86" />
      </g>
      <rect x="56" y="46" width="48" height="28" rx="10" fill="currentColor" />
      <rect x="68" y="58" width="24" height="4" rx="2" fill="white" />
      {[
        [10, 14],
        [106, 14],
        [106, 84],
        [10, 84],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="44" height="22" rx="8" fill="white" stroke="currentColor" strokeWidth="2" />
          <rect x={x + 8} y={y + 9} width="22" height="4" rx="2" fill="currentColor" opacity="0.4" />
        </g>
      ))}
    </>
  );
}

const WAVE_HEIGHTS = [20, 36, 52, 70, 40, 62, 34, 48, 22];
const WAVE_START_X = 30;
const WAVE_STEP_X = 12;
const WAVE_CENTER_Y = 60;

// Gelombang suara dengan dua gelembung percakapan
function AuditoryArt() {
  return (
    <>
      {WAVE_HEIGHTS.map((height, index) => (
        <rect
          key={index}
          x={WAVE_START_X + index * WAVE_STEP_X}
          y={WAVE_CENTER_Y - height / 2}
          width="6"
          height={height}
          rx="3"
          fill="currentColor"
        />
      ))}
      <rect x="10" y="8" width="44" height="24" rx="8" fill="white" stroke="currentColor" strokeWidth="2" />
      <g fill="currentColor">
        <circle cx="23" cy="20" r="2" />
        <circle cx="32" cy="20" r="2" />
        <circle cx="41" cy="20" r="2" />
      </g>
      <rect x="104" y="92" width="44" height="20" rx="8" fill="currentColor" opacity="0.35" />
      <rect x="112" y="100" width="28" height="4" rx="2" fill="white" />
    </>
  );
}

// Balok yang disusun, satu balok sedang dipindahkan
function KinestheticArt() {
  return (
    <>
      <rect x="26" y="78" width="44" height="26" rx="6" fill="currentColor" opacity="0.25" />
      <rect x="74" y="78" width="44" height="26" rx="6" fill="currentColor" opacity="0.25" />
      <rect x="50" y="50" width="44" height="26" rx="6" fill="currentColor" opacity="0.5" />
      <path
        d="M122 58C132 44 128 30 114 24"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="2 6"
        fill="none"
      />
      <rect x="86" y="8" width="44" height="26" rx="6" fill="currentColor" transform="rotate(8 108 21)" />
      <rect x="96" y="18" width="20" height="4" rx="2" fill="white" transform="rotate(8 108 21)" />
    </>
  );
}

const ART_BY_STYLE: Record<LearningStyle, () => ReactElement> = {
  visual: VisualArt,
  auditory: AuditoryArt,
  kinesthetic: KinestheticArt,
};

// Ilustrasi sederhana untuk tiap gaya belajar, di dalam kotak berwarna lembut
export default function StyleIllustration({ style, className = "" }: StyleIllustrationProps) {
  const theme = STYLE_THEMES[style];
  const Art = ART_BY_STYLE[style];

  return (
    <div className={`grid place-items-center rounded-xl ${theme.tile} ${theme.icon} ${className}`}>
      <svg viewBox="0 0 160 120" fill="none" className="h-full max-h-full w-full max-w-[220px] p-3" aria-hidden="true">
        <Art />
      </svg>
    </div>
  );
}
