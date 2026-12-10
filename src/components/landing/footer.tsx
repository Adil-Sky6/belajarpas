import { NAV_LINKS } from "../../data/landing_content";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-5 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-2 font-display text-lg font-extrabold text-ink">BelajarPas</p>
          <p className="mb-3 text-sm text-slate-600">Kuis gaya belajar untuk siswa SMA dan mahasiswa.</p>
          <p className="max-w-xl text-sm text-slate-500">
            Hasil kuis hanya gambaran kecenderungan belajar. Ini bukan diagnosis dan bukan penilaian ilmiah.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:flex-col md:gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-slate-600 hover:text-pen hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
