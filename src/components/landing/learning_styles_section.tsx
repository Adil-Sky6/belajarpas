import { LEARNING_STYLES } from "../../data/learning_styles";
import type { LearningStyle } from "../../types/quiz";

const STYLE_KEYS = Object.keys(LEARNING_STYLES) as LearningStyle[];

// Warna panel dibedakan agar tiga gaya mudah dikenali
const PANEL_STYLES: Record<LearningStyle, string> = {
  visual: "bg-paper text-ink",
  auditory: "bg-pen text-white",
  kinesthetic: "bg-ink text-white",
};

export default function LearningStylesSection() {
  return (
    <section id="gaya-belajar" className="bg-white">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
        <h2 className="mb-3 font-display text-3xl font-extrabold text-ink">Tiga gaya belajar</h2>
        <p className="mb-10 max-w-lg text-slate-700">
          Kebanyakan orang campuran. Kuis ini mencari mana yang paling menonjol.
        </p>
        <div className="grid md:grid-cols-3">
          {STYLE_KEYS.map((style) => {
            const info = LEARNING_STYLES[style];
            return (
              <div key={style} className={`p-7 ${PANEL_STYLES[style]}`}>
                <h3 className="mb-3 font-display text-2xl font-extrabold">{info.label}</h3>
                <p className="mb-4 leading-7 opacity-90">{info.description}</p>
                <p className="text-sm font-bold">Coba: <span className="font-normal">{info.tips[0]}</span></p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
