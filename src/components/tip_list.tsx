import { Check } from "lucide-react";

interface TipListProps {
  tips: string[];
}

export default function TipList({ tips }: TipListProps) {
  return (
    <ul className="space-y-4">
      {tips.map((tip) => (
        <li key={tip} className="flex gap-3">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-success/10 text-success">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="leading-7 text-heading">{tip}</span>
        </li>
      ))}
    </ul>
  );
}
