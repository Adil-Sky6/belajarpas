import { Link } from "react-router-dom";
import { QUIZ_PATH } from "../../data/landing_content";

interface CtaButtonProps {
  label: string;
  variant?: "primary" | "light";
  className?: string;
}

const VARIANT_STYLES = {
  primary: "bg-pen text-white hover:bg-ink",
  light: "bg-mark text-ink hover:bg-white",
};

// Tombol yang mengarah langsung ke halaman kuis
export default function CtaButton({ label, variant = "primary", className = "" }: CtaButtonProps) {
  return (
    <Link
      to={QUIZ_PATH}
      className={`inline-block rounded-md px-6 py-3 text-center font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen ${VARIANT_STYLES[variant]} ${className}`}
    >
      {label}
    </Link>
  );
}
