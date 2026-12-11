import { LEARNING_STYLES } from "../../data/learning_styles";
import type { LearningStyle } from "../../types/quiz";
import StyleIllustration from "../style_illustration";

interface StyleCardProps {
  style: LearningStyle;
}

export default function StyleCard({ style }: StyleCardProps) {
  const info = LEARNING_STYLES[style];

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card">
      <StyleIllustration style={style} className="mb-5 h-40 w-full" />
      <h3 className="text-xl font-extrabold tracking-[-0.02em] text-heading">{info.label}</h3>
      <p className="mt-2 flex-1 leading-7">{info.description}</p>
      <p className="mt-5 border-t border-line pt-4 text-sm leading-6">
        <span className="font-semibold text-heading">Coba: </span>
        {info.tips[0]}
      </p>
    </article>
  );
}
