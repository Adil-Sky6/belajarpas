import { NAV_LINKS } from "../../data/landing_content";
import Container from "../container";
import Logo from "../logo";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-8 py-12 md:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-4">
            <Logo />
          </div>
          <p className="mb-2 text-sm">Kuis gaya belajar untuk siswa SMA dan mahasiswa.</p>
          <p className="max-w-xl text-sm">
            Hasil kuis hanya gambaran kecenderungan belajar. Ini bukan diagnosis dan bukan penilaian ilmiah.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium md:flex-col md:gap-3">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
