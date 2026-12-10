import { PROBLEM_LINES } from "../../data/landing_content";

export default function ProblemSection() {
  return (
    <section id="masalah" className="bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <h2 className="mb-8 text-sm text-slate-500">Sering kejadian?</h2>
        <ul>
          {PROBLEM_LINES.map((line) => (
            <li
              key={line}
              className="max-w-3xl border-t border-rule py-5 font-display text-2xl font-semibold leading-snug text-ink last:border-b md:text-3xl"
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
