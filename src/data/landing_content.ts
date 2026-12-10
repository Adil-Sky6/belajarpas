export const QUIZ_PATH = "/kuis";

export interface NavLink {
  label: string;
  href: string;
}

export interface TextItem {
  title: string;
  description: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Masalah", href: "#masalah" },
  { label: "Manfaat", href: "#manfaat" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Gaya Belajar", href: "#gaya-belajar" },
];

export const PROBLEM_LINES: string[] = [
  "Sudah baca tiga kali, tetap nggak masuk.",
  "Temanmu bisa belajar sambil dengar lagu. Kamu malah makin bingung.",
  "Duduk lama di depan buku, tapi belajar terasa berat dan kamu nggak tahu sebabnya.",
];

export const BENEFITS: TextItem[] = [
  {
    title: "Tahu kecenderunganmu",
    description: "Kamu dapat skor Visual, Auditori, dan Kinestetik, jadi kelihatan mana yang paling menonjol.",
  },
  {
    title: "Tips yang bisa langsung dicoba",
    description: "Setiap hasil membawa tiga tips, misalnya soal cara mencatat atau mengulang materi.",
  },
  {
    title: "Singkat",
    description: "Delapan pertanyaan, sekitar dua sampai tiga menit. Tidak perlu membuat akun.",
  },
];

export const STEPS: TextItem[] = [
  { title: "Jawab 8 pertanyaan", description: "Pilih jawaban yang paling mirip kebiasaanmu." },
  { title: "Isi nama dan email", description: "Dua kolom saja, sebelum hasil dibuka." },
  { title: "Lihat hasil dan tips", description: "Kamu langsung tahu gaya belajarmu dan apa yang bisa dicoba." },
];
