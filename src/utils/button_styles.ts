export type ButtonVariant = "primary" | "secondary" | "inverse";
export type ButtonSize = "md" | "lg";

const BASE_STYLE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-sm hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md",
  secondary:
    "border border-line bg-surface text-heading hover:-translate-y-0.5 hover:border-primary hover:text-primary",
  inverse:
    "bg-white text-primary-dark hover:-translate-y-0.5 hover:bg-canvas hover:shadow-md focus-visible:outline-white",
};

// Ukuran minimal 44px agar nyaman disentuh di ponsel
const SIZE_STYLES: Record<ButtonSize, string> = {
  md: "min-h-11 px-4 text-sm sm:px-5",
  lg: "min-h-12 px-6 text-base",
};

// Gabungkan kelas tombol supaya <button> dan <Link> tampil sama
export function getButtonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "lg",
  extraClassName = "",
): string {
  return `${BASE_STYLE} ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${extraClassName}`.trim();
}
