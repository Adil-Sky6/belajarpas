import { CheckCircle2, RotateCcw } from "lucide-react";
import { LEARNING_STYLES } from "../data/learning_styles";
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
      <p className="text-sm text-slate-500">Halo, {userName}. Gaya belajarmu adalah</p>
      <h2 className="mb-3 text-4xl font-bold text-blue-600">{mainInfo.label}</h2>

      {hasTie && (
        <p className="mb-4 rounded-xl bg-violet-50 p-3 text-sm text-violet-800">
          Skormu seimbang antara {tiedLabels}. Kamu punya kecenderungan kombinasi, jadi tips di
          bawah bisa kamu padukan.
        </p>
      )}

      <p className="mb-6 text-slate-600">{mainInfo.description}</p>

      <div className="mb-6 space-y-3">
        {(Object.keys(result.scores) as LearningStyle[]).map((style) => (
          <div key={style}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-medium text-slate-700">{LEARNING_STYLES[style].label}</span>
              <span className="text-slate-500">{result.scores[style]} poin</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-violet-500"
                style={{ width: `${(result.scores[style] / 8) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <h3 className="mb-3 font-semibold text-slate-900">Tips belajar untukmu</h3>
      <ul className="mb-8 space-y-2">
        {mainInfo.tips.map((tip) => (
          <li key={tip} className="flex gap-2 text-slate-600">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-blue-600" />
            {tip}
          </li>
        ))}
      </ul>

      <button
        onClick={onRestart}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        <RotateCcw size={18} /> Ulangi Kuis
      </button>
    </div>
  );
}
