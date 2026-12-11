interface SectionHeadingProps {
  title: string;
  description?: string;
}

export default function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.02em] text-heading sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-8">{description}</p>}
    </div>
  );
}
