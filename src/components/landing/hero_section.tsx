import { Link } from "react-router-dom";
import { QUESTIONS } from "../../data/questions";
import { QUIZ_PATH } from "../../data/landing_content";
import CtaButton from "./cta_button";

const FIRST_QUESTION = QUESTIONS[0];
const OPTION_LETTERS = ["A", "B", "C"];

// Cuplikan pertanyaan pertama dari kuis. Setiap pilihan membuka halaman kuis.
function QuestionPreview() {
  return (
    <div className="ruled relative -rotate-1 border-2 border-ink bg-white py-6 pl-14 pr-5">
      <p className="mb-2 text-sm text-slate-500">Pertanyaan 1 dari {QUESTIONS.length}</p>
      <p className="mb-5 font-display text-xl font-semibold leading-8 text-ink">{FIRST_QUESTION.text}</p>
      <ul className="space-y-2">
        {FIRST_QUESTION.options.map((option, index) => (
          <li key={option.style}>
            <Link
              to={QUIZ_PATH}
              className="group flex items-start gap-3 bg-white/90 py-1 text-slate-800 hover:bg-mark"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-ink text-xs font-bold text-ink">
                {OPTION_LETTERS[index]}
              </span>
              <span className="leading-6">{option.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div className="fade-in">
          <h1 className="mb-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Kamu belajar paling enak lewat apa?
          </h1>
          <p className="mb-8 max-w-md text-lg leading-8 text-slate-700">
            Jawab delapan pertanyaan, dua sampai tiga menit. Hasilnya menunjukkan kamu condong ke
            visual, auditori, atau kinestetik, lengkap dengan tips yang bisa dicoba malam ini.
          </p>
          <CtaButton label="Kenali Gaya Belajarmu" className="w-full sm:w-auto" />
          <p className="mt-4 text-sm text-slate-500">Untuk siswa SMA dan mahasiswa.</p>
        </div>
        <div>
          <QuestionPreview />
          <p className="mt-3 text-sm text-slate-500">Ini pertanyaan pertama dari kuisnya. Pilih satu untuk mulai.</p>
        </div>
      </div>
    </section>
  );
}
