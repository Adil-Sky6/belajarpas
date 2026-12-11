import { Clock, ChartColumn, Lightbulb, ListChecks, Timer, UserX } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { LearningStyle } from "../types/quiz";
import { QUESTIONS } from "./questions";

export const QUIZ_PATH = "/kuis";
export const HOW_IT_WORKS_ID = "cara-kerja";

export interface NavLink {
  label: string;
  href: string;
}

export interface TextItem {
  title: string;
  description: string;
}

export interface IconItem extends TextItem {
  icon: LucideIcon;
}

export interface HeroFact {
  label: string;
  icon: LucideIcon;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Masalah", href: "#masalah" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Cara Kerja", href: `#${HOW_IT_WORKS_ID}` },
  { label: "Gaya Belajar", href: "#gaya-belajar" },
];

export const HERO_FACTS: HeroFact[] = [
  { label: `${QUESTIONS.length} pertanyaan`, icon: ListChecks },
  { label: "2 sampai 3 menit", icon: Clock },
  { label: "Tanpa akun", icon: UserX },
];

// Contoh skor untuk cuplikan hasil di hero. Totalnya sama dengan jumlah pertanyaan
export const PREVIEW_SCORES: Record<LearningStyle, number> = {
  visual: 5,
  auditory: 2,
  kinesthetic: 1,
};
export const PREVIEW_QUESTION_NUMBER = 3;

export const PROBLEM_LINES: string[] = [
  "Sudah baca tiga kali, tetap nggak masuk.",
  "Temanmu bisa belajar sambil dengar lagu. Kamu malah makin bingung.",
  "Duduk lama di depan buku, tapi belajar terasa berat dan kamu nggak tahu sebabnya.",
];

export const BENEFITS: IconItem[] = [
  {
    title: "Tahu kecenderunganmu",
    description: "Kamu dapat skor Visual, Auditori, dan Kinestetik, jadi kelihatan mana yang paling menonjol.",
    icon: ChartColumn,
  },
  {
    title: "Tips yang bisa langsung dicoba",
    description: "Setiap hasil membawa tiga tips, misalnya soal cara mencatat atau mengulang materi.",
    icon: Lightbulb,
  },
  {
    title: "Singkat",
    description: "Delapan pertanyaan, sekitar dua sampai tiga menit. Tidak perlu membuat akun.",
    icon: Timer,
  },
];

export const STEPS: TextItem[] = [
  { title: "Jawab 8 pertanyaan", description: "Pilih jawaban yang paling mirip kebiasaanmu." },
  { title: "Isi nama dan email", description: "Dua kolom saja, sebelum hasil dibuka." },
  { title: "Lihat hasil dan tips", description: "Kamu langsung tahu gaya belajarmu dan apa yang bisa dicoba." },
];
