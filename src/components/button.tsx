import type { ButtonHTMLAttributes } from "react";
import { getButtonClassName } from "../utils/button_styles";
import type { ButtonSize, ButtonVariant } from "../utils/button_styles";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export default function Button({
  variant = "primary",
  size = "lg",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={getButtonClassName(variant, size, className)} {...props} />;
}
