import { Check, CircleAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  icon: LucideIcon;
  autoComplete: string;
  isValid: boolean;
  type?: "text" | "email";
  error?: string;
  onChange: (value: string) => void;
}

// Kolom isian dengan label, ikon, pesan error, dan tanda centang saat isian valid
export default function TextField({
  id,
  label,
  value,
  placeholder,
  icon: Icon,
  autoComplete,
  isValid,
  type = "text",
  error,
  onChange,
}: TextFieldProps) {
  const errorId = `${id}-error`;
  const borderStyle = error
    ? "border-danger focus:ring-danger/15"
    : "border-line focus:border-primary focus:ring-primary/15";

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-heading">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-body"
        />
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`min-h-12 w-full rounded-lg border bg-surface pl-11 pr-11 text-base text-heading outline-none transition placeholder:text-body/70 focus:ring-4 ${borderStyle}`}
        />
        {isValid && !error && (
          <Check
            size={18}
            strokeWidth={3}
            aria-label="Isian sudah benar"
            className="fade-in absolute right-4 top-1/2 -translate-y-1/2 text-success"
          />
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 flex items-center gap-1.5 text-sm font-medium text-danger">
          <CircleAlert size={16} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}
