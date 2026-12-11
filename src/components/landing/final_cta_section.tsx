import Container from "../container";
import CtaButton from "./cta_button";

export default function FinalCtaSection() {
  return (
    <section className="bg-canvas">
      <Container className="pb-16 md:pb-24">
        <div className="flex flex-col gap-8 rounded-2xl bg-primary px-6 py-12 sm:px-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="mb-3 text-3xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
              Mulai dari pertanyaan pertama.
            </h2>
            <p className="text-lg leading-8 text-white/80">
              Dua sampai tiga menit, lalu kamu tahu harus mulai dari mana.
            </p>
          </div>
          <CtaButton label="Mulai Kuis" variant="inverse" className="shrink-0" />
        </div>
      </Container>
    </section>
  );
}
