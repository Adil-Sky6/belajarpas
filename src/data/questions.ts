import type { Question } from "../types/quiz";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Saat belajar materi baru, apa yang paling membantumu?",
    options: [
      { text: "Melihat diagram, gambar, atau video", style: "visual" },
      { text: "Mendengarkan penjelasan guru atau dosen", style: "auditory" },
      { text: "Langsung mencoba atau praktik", style: "kinesthetic" },
    ],
  },
  {
    id: 2,
    text: "Bagaimana caramu mencatat pelajaran?",
    options: [
      { text: "Pakai warna, mind map, dan tabel", style: "visual" },
      { text: "Jarang mencatat, lebih suka menyimak", style: "auditory" },
      { text: "Mencatat sambil mencoret atau membuat contoh sendiri", style: "kinesthetic" },
    ],
  },
  {
    id: 3,
    text: "Kamu mau memahami rumus baru. Apa yang kamu lakukan?",
    options: [
      { text: "Melihat grafik atau ilustrasinya", style: "visual" },
      { text: "Meminta teman menjelaskannya lisan", style: "auditory" },
      { text: "Mengerjakan banyak soal latihan", style: "kinesthetic" },
    ],
  },
  {
    id: 4,
    text: "Saat harus mengingat sesuatu, kamu biasanya...",
    options: [
      { text: "Membayangkan tampilannya di kepala", style: "visual" },
      { text: "Mengulang-ulang dengan suara sendiri", style: "auditory" },
      { text: "Mengingat apa yang dulu kamu lakukan saat itu", style: "kinesthetic" },
    ],
  },
  {
    id: 5,
    text: "Suasana belajar seperti apa yang paling nyaman?",
    options: [
      { text: "Rapi, terang, dan bebas gangguan visual", style: "visual" },
      { text: "Diskusi kelompok atau ada musik pelan", style: "auditory" },
      { text: "Bebas bergerak, bisa berdiri atau berpindah tempat", style: "kinesthetic" },
    ],
  },
  {
    id: 6,
    text: "Kamu belajar menggunakan aplikasi baru. Kamu pilih...",
    options: [
      { text: "Membaca panduan bergambar", style: "visual" },
      { text: "Menonton tutorial dengan narasi", style: "auditory" },
      { text: "Langsung klik-klik dan coba sendiri", style: "kinesthetic" },
    ],
  },
  {
    id: 7,
    text: "Saat presentasi kelompok, peranmu biasanya...",
    options: [
      { text: "Membuat slide dan desain visual", style: "visual" },
      { text: "Menjelaskan materi secara lisan", style: "auditory" },
      { text: "Membuat demo atau alat peraga", style: "kinesthetic" },
    ],
  },
  {
    id: 8,
    text: "Kamu mulai bosan saat belajar. Penyebabnya biasanya...",
    options: [
      { text: "Materinya penuh teks tanpa gambar", style: "visual" },
      { text: "Terlalu hening dan tidak ada diskusi", style: "auditory" },
      { text: "Terlalu lama duduk tanpa praktik", style: "kinesthetic" },
    ],
  },
];
