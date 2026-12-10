import type { LearningStyle, StyleInfo } from "../types/quiz";

export const LEARNING_STYLES: Record<LearningStyle, StyleInfo> = {
  visual: {
    label: "Visual",
    description:
      "Kamu paling mudah memahami sesuatu lewat gambar, warna, dan pola. Informasi yang tersusun rapi terasa lebih mudah diingat.",
    tips: [
      "Buat mind map atau diagram untuk setiap bab.",
      "Gunakan stabilo dengan warna berbeda untuk tiap topik.",
      "Tonton video penjelasan atau infografis sebelum membaca teks panjang.",
    ],
  },
  auditory: {
    label: "Auditori",
    description:
      "Kamu paling mudah menyerap materi lewat suara dan percakapan. Menjelaskan ulang dengan kata-kata sendiri sangat membantumu.",
    tips: [
      "Ikuti diskusi kelompok dan jelaskan materi ke temanmu.",
      "Rekam ringkasan dengan suaramu, lalu dengarkan ulang.",
      "Manfaatkan podcast atau video berisi narasi untuk belajar.",
    ],
  },
  kinesthetic: {
    label: "Kinestetik",
    description:
      "Kamu paling mudah belajar lewat praktik langsung. Bergerak dan mencoba membuat materi terasa nyata.",
    tips: [
      "Kerjakan banyak latihan soal atau proyek kecil.",
      "Belajar sambil bergerak, misalnya berjalan atau berdiri.",
      "Bagi waktu belajar jadi sesi pendek dengan jeda aktif.",
    ],
  },
};
