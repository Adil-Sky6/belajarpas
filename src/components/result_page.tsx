import { Info, RotateCcw, Sparkles } from "lucide-react";
import { LEARNING_STYLES } from "../data/learning_styles";
import { QUESTIONS } from "../data/questions";
import { STYLE_THEMES } from "../data/style_theme";
import type { LearningStyle, QuizResult } from "../types/quiz";
import Button from "./button";
import ScoreRow from "./score_row";
import StyleIllustration from "./style_illustration";
import TipList from "./tip_list";

interface ResultPageProps {
  userName: string;
  result: QuizResult;
  onRestart: () => void;
}

export default function ResultPage({ userName, result, onRestart }: ResultPageProps) {
  // Maksimal dua gaya bisa seri karena totalnya delapan
  const topStyles = result.tiedStyles;
  const hasTie = topStyles.length > 1;
  const topLabels = topStyles.map((style) => LEARNING_STYLES[style].label);
  const resultTitle = topLabels.join(" & ");
  const allStyles = Object.keys(result.scores) as LearningStyle[];

  return (
    <div className="fade-in space-y-6">
      <section className="rounded-2xl bg-primary p-6 text-white shadow-card sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div className="min-w-0">
            <p className="mb-4 break-words text-lg text-white/85">
              Halo, <span className="font-bold text-white">{userName}</span>
            </p>
            <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white">
              <Sparkles size={14} aria-hidden="true" />
              {hasTie ? "Gaya belajar kombinasi" : "Gaya belajar utamamu"}
            </p>
            <h1 className="mb-5 text-5xl font-extrabold leading-none tracking-[-0.02em] text-white sm:text-6xl">
              {resultTitle}
            </h1>
            <div className="max-w-prose space-y-3 leading-7 text-white/90">
              {topStyles.map((style) => (
                <p key={style}>
                  {hasTie && <span className="font-bold text-white">{LEARNING_STYLES[style].label}: </span>}
                  {LEARNING_STYLES[style].description}
                </p>
              ))}
            </div>
          </div>

          <div className={`grid shrink-0 gap-3 sm:w-64 ${hasTie ? "grid-cols-2 sm:grid-cols-1" : ""}`}>
            {topStyles.map((style) => (
              <div key={style} className="rounded-xl bg-surface">
                <StyleIllustration style={style} className="h-32 w-full sm:h-36" />
              </div>
            ))}
          </div>
        </div>

        {hasTie && (
          <p className="mt-6 flex gap-3 rounded-lg bg-white/15 p-4 text-sm leading-6 text-white">
            <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>
              Skormu seimbang antara {topLabels.join(" dan ")}. Kamu punya kecenderungan kombinasi,
              jadi tips di bawah bisa dipadukan.
            </span>
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10">
        <h2 className="mb-6 text-xl font-extrabold tracking-[-0.02em] text-heading">Skor tiap gaya belajar</h2>
        <div className="space-y-5">
          {allStyles.map((style) => (
            <ScoreRow
              key={style}
              style={style}
              score={result.scores[style]}
              total={QUESTIONS.length}
              isTop={topStyles.includes(style)}
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-10">
        <h2 className="mb-6 text-xl font-extrabold tracking-[-0.02em] text-heading">Tips belajar untukmu</h2>
        <div className={hasTie ? "grid gap-8 sm:grid-cols-2" : ""}>
          {topStyles.map((style) => (
            <div key={style}>
              {hasTie && (
                <p className={`mb-4 inline-block rounded-full px-3 py-1 text-sm font-semibold ${STYLE_THEMES[style].badge}`}>
                  {LEARNING_STYLES[style].label}
                </p>
              )}
              <TipList tips={LEARNING_STYLES[style].tips} />
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center pt-2">
        <Button variant="secondary" onClick={onRestart} className="w-full sm:w-auto">
          <RotateCcw size={18} aria-hidden="true" /> Ulangi Kuis
        </Button>
      </div>
    </div>
  );
}
