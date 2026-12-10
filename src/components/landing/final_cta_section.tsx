import CtaButton from "./cta_button";

export default function FinalCtaSection() {
  return (
    <section className="bg-pen">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="mb-2 font-display text-3xl font-extrabold text-white">Mulai dari pertanyaan pertama.</h2>
          <p className="text-blue-100">Dua sampai tiga menit, lalu kamu tahu harus mulai dari mana.</p>
        </div>
        <CtaButton label="Mulai Kuis" variant="light" />
      </div>
    </section>
  );
}
