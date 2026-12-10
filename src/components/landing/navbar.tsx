import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { NAV_LINKS, QUIZ_PATH } from "../../data/landing_content";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-rule bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-display text-xl font-extrabold text-ink">
          BelajarPas
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-slate-600 hover:text-pen hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to={QUIZ_PATH}
            className="rounded-md bg-pen px-4 py-2 text-sm font-bold text-white hover:bg-ink"
          >
            Mulai Kuis
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Buka menu"
            className="p-2 text-ink md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <ul className="border-t border-rule bg-white px-5 py-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setIsMenuOpen(false)} className="block py-3 text-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
