import { BENEFITS } from "../../data/landing_content";

export default function BenefitsSection() {
  return (
    <section id="manfaat" className="bg-paper">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <h2 className="mb-10 max-w-md font-display text-3xl font-extrabold text-ink">
          Yang kamu dapat setelah kuis
        </h2>
        <dl>
          {BENEFITS.map((item) => (
            <div key={item.title} className="grid gap-2 border-t border-ink/20 py-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
              <dt className="font-display text-xl font-semibold text-ink">{item.title}</dt>
              <dd className="max-w-lg leading-7 text-slate-700">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
