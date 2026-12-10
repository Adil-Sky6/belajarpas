import { RotateCcw } from "lucide-react";
import { LEARNING_STYLES } from "../data/learning_styles";
import { QUESTIONS } from "../data/questions";
import type { LearningStyle, QuizResult } from "../types/quiz";

interface ResultPageProps {
  userName: string;
  result: QuizResult;
  onRestart: () => void;
}

export default function ResultPage({ userName, result, onRestart }: ResultPageProps) {
  const mainInfo = LEARNING_STYLES[result.mainStyle];
  const hasTie = result.tiedStyles.length > 1;
  const tiedLabels = result.tiedStyles.map((style) => LEARNING_STYLES[style].label).join(" dan ");

  return (
    <div className="fade-in">
      <p className="text-slate-600">Halo, {userName}. Gaya belajarmu paling condong ke</p>
      <h2 className="mb-4 font-display text-5xl font-extrabold text-ink">{mainInfo.label}</h2>

      {hasTie && (
        <p className="mb-5 border-l-4 border-ink bg-mark/40 p-3 text-sm text-ink">
          Skormu seimbang antara {tiedLabels}. Kamu punya kecenderungan kombinasi, jadi tips di bawah bisa
          dipadukan.
        </p>
      )}

      <p className="mb-8 max-w-prose leading-7 text-slate-700">{mainInfo.description}</p>

      <div className="mb-8 space-y-4">
        {(Object.keys(result.scores) as LearningStyle[]).map((style) => {
          const isMain = result.tiedStyles.includes(style);
          return (
            <div key={style}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-bold text-ink">{LEARNING_STYLES[style].label}</span>
                <span className="text-slate-500">
                  {result.scores[style]} dari {QUESTIONS.length}
                </span>
              </div>
              <div className="h-3 bg-rule">
                <div
                  className={`h-full ${isMain ? "bg-pen" : "bg-ink/30"}`}
                  style={{ width: `${(result.scores[style] / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <h3 className="mb-3 font-display text-lg font-extrabold text-ink">Tips belajar untukmu</h3>
      <ul className="mb-8 space-y-3">
        {mainInfo.tips.map((tip) => (
          <li key={tip} className="border-l-4 border-pen py-0.5 pl-4 leading-7 text-slate-700">
            {tip}
          </li>
        ))}
      </ul>

      <button
        onClick={onRestart}
        className="flex w-full items-center justify-center gap-2 rounded-md border-2 border-ink px-6 py-3 font-bold text-ink transition-colors hover:bg-ink hover:text-white"
      >
        <RotateCcw size={18} /> Ulangi Kuis
      </button>
    </div>
  );
}
