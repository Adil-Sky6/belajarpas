import { Check } from "lucide-react";

interface OptionCardProps {
  groupName: string;
  letter: string;
  text: string;
  isSelected: boolean;
  onSelect: () => void;
}

// Pilihan jawaban berbentuk kartu. Memakai radio asli agar bisa dioperasikan dengan keyboard
export default function OptionCard({ groupName, letter, text, isSelected, onSelect }: OptionCardProps) {
  const cardStyle = isSelected
    ? "border-primary bg-primary/5"
    : "border-line bg-surface hover:border-primary/40 hover:bg-canvas";
  const badgeStyle = isSelected ? "bg-primary text-white" : "border border-line bg-canvas text-body";

  return (
    <label
      className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition duration-200 active:scale-[0.99] has-focus-visible:ring-4 has-focus-visible:ring-primary/25 ${cardStyle}`}
    >
      <input type="radio" name={groupName} checked={isSelected} onChange={onSelect} className="sr-only" />
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-lg text-sm font-bold transition-colors duration-200 ${badgeStyle}`}
      >
        {isSelected ? <Check size={18} strokeWidth={3} aria-hidden="true" /> : letter}
      </span>
      <span className="font-medium leading-6 text-heading">{text}</span>
    </label>
  );
}
