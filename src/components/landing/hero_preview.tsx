import { Check } from "lucide-react";
import { QUESTIONS } from "../../data/questions";
import { PREVIEW_QUESTION_NUMBER, PREVIEW_SCORES } from "../../data/landing_content";
import { LEARNING_STYLES } from "../../data/learning_styles";
import type { LearningStyle } from "../../types/quiz";
import ProgressBar from "../progress_bar";
import ScoreRow from "../score_row";
import StyleIllustration from "../style_illustration";

const PREVIEW_STYLE: LearningStyle = "visual";
const STYLE_KEYS = Object.keys(PREVIEW_SCORES) as LearningStyle[];

// Cuplikan tampilan produk: kartu hasil dan satu pertanyaan yang sedang dijawab. Hanya hiasan
export default function HeroPreview() {
  const question = QUESTIONS[PREVIEW_QUESTION_NUMBER - 1];
  const selectedOption = question.options.find((option) => option.style === PREVIEW_STYLE);

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md sm:mb-36 md:mr-0">
      <div className="absolute -right-2 -top-6 size-44 sm:-right-6 rounded-full bg-secondary/15" />

      <div className="relative rounded-2xl border border-line bg-surface p-6 pb-14 shadow-card">
        <p className="mb-4 text-sm font-semibold">Contoh hasil</p>
        <div className="mb-6 flex items-center gap-4 rounded-xl bg-primary p-4 text-white">
          <div className="shrink-0 rounded-lg bg-surface">
            <StyleIllustration style={PREVIEW_STYLE} className="h-16 w-24" />
          </div>
          <div>
            <p className="text-sm text-white/85">Gaya belajarmu</p>
            <p className="text-3xl font-extrabold tracking-[-0.02em]">{LEARNING_STYLES[PREVIEW_STYLE].label}</p>
          </div>
        </div>
        <div className="space-y-4">
          {STYLE_KEYS.map((style) => (
            <ScoreRow
              key={style}
              style={style}
              score={PREVIEW_SCORES[style]}
              total={QUESTIONS.length}
              isTop={style === PREVIEW_STYLE}
              isAnimatedOnMount={false}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 -mt-6 ml-auto w-[90%] rounded-xl border border-line bg-surface p-4 shadow-card sm:absolute sm:-bottom-36 sm:-left-6 sm:mt-0 sm:w-72 md:-left-12">
        <p className="mb-2 text-xs font-semibold text-primary">
          Pertanyaan {PREVIEW_QUESTION_NUMBER} dari {QUESTIONS.length}
        </p>
        <ProgressBar
          value={PREVIEW_QUESTION_NUMBER}
          max={QUESTIONS.length}
          label="Contoh progres kuis"
          sizeClassName="h-1.5"
        />
        <p className="mb-3 mt-3 text-sm font-semibold leading-5 text-heading">{question.text}</p>
        <p className="flex items-center gap-2 rounded-lg border-2 border-primary bg-primary/5 px-3 py-2 text-sm font-medium text-heading">
          <span className="grid size-5 shrink-0 place-items-center rounded-md bg-primary text-white">
            <Check size={12} strokeWidth={3} />
          </span>
          {selectedOption?.text}
        </p>
      </div>
    </div>
  );
}
