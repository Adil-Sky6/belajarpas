import { BENEFITS } from "../../data/landing_content";
import Container from "../container";
import SectionHeading from "../section_heading";

export default function BenefitsSection() {
  return (
    <section id="manfaat" className="bg-canvas">
      <Container className="py-16 md:py-24">
        <SectionHeading title="Yang kamu dapat setelah kuis" />
        <ul className="grid gap-10 md:grid-cols-3">
          {BENEFITS.map(({ title, description, icon: Icon }) => (
            <li key={title}>
              <span className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mb-2 text-xl font-bold tracking-[-0.02em] text-heading">{title}</h3>
              <p className="leading-7">{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
