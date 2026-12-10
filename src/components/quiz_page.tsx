import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QUESTIONS } from "../data/questions";
import type { LearningStyle } from "../types/quiz";

interface QuizPageProps {
  answers: (LearningStyle | null)[];
  onAnswer: (questionIndex: number, style: LearningStyle) => void;
  onFinish: () => void;
}

const OPTION_LETTERS = ["A", "B", "C"];

export default function QuizPage({ answers, onAnswer, onFinish }: QuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const question = QUESTIONS[currentIndex];
  const selectedStyle = answers[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  function handleNext() {
    if (isLastQuestion) onFinish();
    else setCurrentIndex(currentIndex + 1);
  }

  return (
    <div key={currentIndex} className="fade-in">
      <p className="mb-2 text-sm text-slate-500">
        Pertanyaan {currentIndex + 1} dari {QUESTIONS.length}
      </p>
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={QUESTIONS.length}
        aria-valuenow={currentIndex + 1}
        className="mb-8 flex gap-1.5"
      >
        {QUESTIONS.map((item, index) => (
          <span
            key={item.id}
            className={`h-1.5 flex-1 rounded-sm transition-colors ${index <= currentIndex ? "bg-pen" : "bg-rule"}`}
          />
        ))}
      </div>

      <h2 className="mb-6 font-display text-2xl font-extrabold leading-snug text-ink">{question.text}</h2>

      <div className="mb-8 space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedStyle === option.style;
          return (
            <button
              key={option.style}
              onClick={() => onAnswer(currentIndex, option.style)}
              aria-pressed={isSelected}
              className={`flex w-full items-start gap-3 rounded-md border-2 p-4 text-left transition-colors ${
                isSelected ? "border-ink bg-mark/60" : "border-rule bg-white hover:border-pen"
              }`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink text-xs font-bold text-ink">
                {OPTION_LETTERS[index]}
              </span>
              <span className="leading-6 text-slate-800">{option.text}</span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-between gap-3">
        <button
          onClick={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 rounded-md border-2 border-ink px-5 py-3 font-bold text-ink transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          <ArrowLeft size={18} /> Sebelumnya
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedStyle}
          className="flex items-center gap-2 rounded-md bg-pen px-5 py-3 font-bold text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-pen"
        >
          {isLastQuestion ? "Selesai" : "Selanjutnya"} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
