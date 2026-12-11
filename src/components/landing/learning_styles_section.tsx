import { LEARNING_STYLES } from "../../data/learning_styles";
import type { LearningStyle } from "../../types/quiz";
import Container from "../container";
import SectionHeading from "../section_heading";
import StyleCard from "./style_card";

const STYLE_KEYS = Object.keys(LEARNING_STYLES) as LearningStyle[];

export default function LearningStylesSection() {
  return (
    <section id="gaya-belajar" className="bg-canvas">
      <Container className="py-16 md:py-24">
        <SectionHeading
          title="Tiga gaya belajar"
          description="Kebanyakan orang campuran. Kuis ini mencari mana yang paling menonjol."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {STYLE_KEYS.map((style) => (
            <StyleCard key={style} style={style} />
          ))}
        </div>
      </Container>
    </section>
  );
}
