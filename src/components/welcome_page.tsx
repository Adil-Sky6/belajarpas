import { BookOpen, Clock, ListChecks } from "lucide-react";
import { QUESTIONS } from "../data/questions";

interface WelcomePageProps {
  onStart: () => void;
}

export default function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="fade-in text-center">
      <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
        <BookOpen size={28} />
      </div>
      <p className="mb-2 text-sm font-semibold tracking-wide text-violet-600">BelajarPas</p>
      <h1 className="mb-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
        Kenali cara belajar yang paling pas untukmu
      </h1>
      <p className="mx-auto mb-8 max-w-md text-slate-600">
        Jawab beberapa pertanyaan singkat dan temukan apakah kamu tipe Visual, Auditori, atau
        Kinestetik.
      </p>
      <div className="mb-8 flex flex-col justify-center gap-3 text-sm text-slate-600 sm:flex-row sm:gap-6">
        <span className="flex items-center justify-center gap-2">
          <ListChecks size={18} className="text-blue-600" />
          {QUESTIONS.length} pertanyaan
        </span>
        <span className="flex items-center justify-center gap-2">
          <Clock size={18} className="text-blue-600" />
          Sekitar 2 sampai 3 menit
        </span>
      </div>
      <button
        onClick={onStart}
        className="w-full rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 sm:w-auto"
      >
        Mulai Kuis
      </button>
    </div>
  );
}
