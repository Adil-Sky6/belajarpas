import { Link } from "react-router-dom";
import { QUIZ_PATH } from "../../data/landing_content";
import { getButtonClassName } from "../../utils/button_styles";
import type { ButtonSize, ButtonVariant } from "../../utils/button_styles";

interface CtaButtonProps {
  label: string;
  variant?: Extract<ButtonVariant, "primary" | "inverse">;
  size?: ButtonSize;
  className?: string;
}

// Tombol yang mengarah langsung ke halaman kuis
export default function CtaButton({ label, variant = "primary", size = "lg", className = "" }: CtaButtonProps) {
  return (
    <Link to={QUIZ_PATH} className={getButtonClassName(variant, size, className)}>
      {label}
    </Link>
  );
}
