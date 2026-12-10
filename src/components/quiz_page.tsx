import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QUESTIONS } from "../data/questions";
import type { LearningStyle } from "../types/quiz";

interface QuizPageProps {
  answers: (LearningStyle | null)[];
  onAnswer: (questionIndex: number, style: LearningStyle) => void;
  onFinish: () => void;
}

export default function QuizPage({ answers, onAnswer, onFinish }: QuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const question = QUESTIONS[currentIndex];
  const selectedStyle = answers[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const progressPercent = ((currentIndex + 1) / QUESTIONS.length) * 100;

  function handleNext() {
    if (isLastQuestion) onFinish();
    else setCurrentIndex(currentIndex + 1);
  }

  return (
    <div key={currentIndex} className="fade-in">
      <div className="mb-2 flex justify-between text-sm text-slate-500">
        <span>
          Pertanyaan {currentIndex + 1} dari {QUESTIONS.length}
        </span>
        <span>{Math.round(progressPercent)}%</span>
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <h2 className="mb-5 text-xl font-semibold text-slate-900">{question.text}</h2>

      <div className="mb-8 space-y-3">
        {question.options.map((option) => {
          const isSelected = selectedStyle === option.style;
          return (
            <button
              key={option.style}
              onClick={() => onAnswer(currentIndex, option.style)}
              className={`w-full rounded-xl border-2 p-4 text-left transition ${
                isSelected
                  ? "border-blue-600 bg-blue-50 text-blue-900"
                  : "border-slate-200 bg-white hover:border-blue-300"
              }`}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between gap-3">
        <button
          onClick={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft size={18} /> Sebelumnya
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedStyle}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLastQuestion ? "Selesai" : "Selanjutnya"} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
