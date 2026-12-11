import { HERO_FACTS, HOW_IT_WORKS_ID } from "../../data/landing_content";
import { getButtonClassName } from "../../utils/button_styles";
import Container from "../container";
import CtaButton from "./cta_button";
import HeroPreview from "./hero_preview";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-canvas">
      <Container className="grid items-center gap-14 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-24 lg:gap-20">
        <div className="fade-in">
          <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-[-0.02em] text-heading sm:text-5xl lg:text-6xl">
            Kamu belajar paling enak lewat apa?
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-8">
            Jawab delapan pertanyaan singkat. Hasilnya menunjukkan kamu condong ke visual, auditori, atau
            kinestetik, lengkap dengan tips yang bisa dicoba malam ini.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaButton label="Kenali Gaya Belajarmu" />
            <a href={`#${HOW_IT_WORKS_ID}`} className={getButtonClassName("secondary", "lg")}>
              Lihat cara kerja
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {HERO_FACTS.map(({ label, icon: Icon }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon size={18} aria-hidden="true" className="text-primary" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <HeroPreview />
      </Container>
    </section>
  );
}
