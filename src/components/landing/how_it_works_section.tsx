import { STEPS } from "../../data/landing_content";

export default function HowItWorksSection() {
  return (
    <section id="cara-kerja" className="bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <h2 className="mb-10 font-display text-3xl font-extrabold text-ink">Caranya</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t-4 border-pen pt-4">
              <span className="font-display text-5xl font-extrabold text-pen">{index + 1}</span>
              <h3 className="mb-1 mt-2 font-display text-lg font-semibold text-ink">{step.title}</h3>
              <p className="leading-7 text-slate-700">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
