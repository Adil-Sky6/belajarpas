import { HOW_IT_WORKS_ID, STEPS } from "../../data/landing_content";
import Container from "../container";
import SectionHeading from "../section_heading";

export default function HowItWorksSection() {
  const lastStepIndex = STEPS.length - 1;

  return (
    <section id={HOW_IT_WORKS_ID} className="border-y border-line bg-surface">
      <Container className="py-16 md:py-24">
        <SectionHeading title="Caranya" description="Tiga langkah, selesai dalam beberapa menit." />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="relative z-10 grid size-10 place-items-center rounded-full bg-primary text-base font-bold text-white">
                {index + 1}
              </span>
              {index < lastStepIndex && (
                <span aria-hidden="true" className="absolute left-14 right-0 top-5 hidden h-px bg-line md:block" />
              )}
              <h3 className="mb-2 mt-5 text-xl font-bold tracking-[-0.02em] text-heading">{step.title}</h3>
              <p className="max-w-xs leading-7">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
