import { Link } from "react-router-dom";

// Logo BelajarPas: tanda centang di kotak biru dengan titik ungu
export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg" aria-label="BelajarPas, ke beranda">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path
          d="M9 17l5 5 9-11"
          className="stroke-white"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="7" r="3" className="fill-secondary" />
      </svg>
      <span className="text-lg font-extrabold tracking-[-0.02em] text-heading">BelajarPas</span>
    </Link>
  );
}
