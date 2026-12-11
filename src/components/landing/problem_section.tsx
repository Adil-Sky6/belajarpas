import { PROBLEM_LINES } from "../../data/landing_content";
import Container from "../container";

export default function ProblemSection() {
  return (
    <section id="masalah" className="border-y border-line bg-surface">
      <Container className="grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-24">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.02em] text-heading sm:text-4xl">
            Belajar lama, tapi hasilnya tidak sebanding?
          </h2>
          <p className="mt-4 text-lg leading-8">
            Sering bukan soal kurang rajin. Bisa jadi cara belajarnya belum cocok denganmu.
          </p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {PROBLEM_LINES.map((line) => (
            <li key={line} className="py-5 text-xl font-semibold leading-snug text-heading">
              {line}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
