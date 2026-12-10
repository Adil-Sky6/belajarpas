interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-2 text-sm font-semibold tracking-wide text-violet-600">{eyebrow}</p>
      <h2 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
      {description && <p className="text-slate-600">{description}</p>}
    </div>
  );
}
