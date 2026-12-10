import type { FeatureItem } from "../../data/landing_content";
import SectionHeading from "./section_heading";

interface FeatureGridSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  items: FeatureItem[];
  isNumbered?: boolean;
  hasGrayBackground?: boolean;
}

// Section dengan 3 kartu, dipakai untuk Masalah, Manfaat, dan Cara Kerja
export default function FeatureGridSection({
  id,
  eyebrow,
  title,
  description,
  items,
  isNumbered = false,
  hasGrayBackground = false,
}: FeatureGridSectionProps) {
  return (
    <section id={id} className={hasGrayBackground ? "bg-slate-50" : "bg-white"}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, title: itemTitle, description: itemDescription }, index) => (
            <div
              key={itemTitle}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </span>
                {isNumbered && <span className="text-sm font-semibold text-violet-600">Langkah {index + 1}</span>}
              </div>
              <h3 className="mb-2 font-semibold text-slate-900">{itemTitle}</h3>
              <p className="text-sm text-slate-600">{itemDescription}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
