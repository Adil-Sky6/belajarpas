import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QUESTIONS } from "../data/questions";
import type { LearningStyle } from "../types/quiz";
import Button from "./button";
import OptionCard from "./option_card";
import ProgressBar from "./progress_bar";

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
  const questionNumber = currentIndex + 1;
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const headingId = `question-${question.id}`;

  function handleNext() {
    if (isLastQuestion) onFinish();
    else setCurrentIndex(currentIndex + 1);
  }

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-primary">
        Pertanyaan {questionNumber} dari {QUESTIONS.length}
      </p>
      <ProgressBar
        value={questionNumber}
        max={QUESTIONS.length}
        label={`Pertanyaan ${questionNumber} dari ${QUESTIONS.length}`}
      />

      {/* key membuat pertanyaan baru muncul dengan transisi */}
      <div key={currentIndex} className="fade-in pt-8">
        <h1 id={headingId} className="mb-6 text-2xl font-extrabold leading-snug tracking-[-0.02em] text-heading sm:text-3xl">
          {question.text}
        </h1>

        <div role="radiogroup" aria-labelledby={headingId} className="space-y-3">
          {question.options.map((option, index) => (
            <OptionCard
              key={option.style}
              groupName={headingId}
              letter={OPTION_LETTERS[index]}
              text={option.text}
              isSelected={selectedStyle === option.style}
              onSelect={() => onAnswer(currentIndex, option.style)}
            />
          ))}
        </div>
      </div>

      <p className="mt-6 min-h-5 text-center text-sm">
        {!selectedStyle && "Pilih satu jawaban untuk melanjutkan."}
      </p>

      <div className="mt-3 flex gap-3">
        <Button
          variant="secondary"
          size="md"
          onClick={() => setCurrentIndex(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="flex-1 sm:flex-none"
        >
          <ArrowLeft size={18} aria-hidden="true" /> Sebelumnya
        </Button>
        <Button size="md" onClick={handleNext} disabled={!selectedStyle} className="flex-1 sm:ml-auto sm:flex-none">
          {isLastQuestion ? "Selesai" : "Selanjutnya"} <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
