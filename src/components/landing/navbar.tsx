import { useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../container";
import Logo from "../logo";
import { NAV_LINKS } from "../../data/landing_content";
import CtaButton from "./cta_button";

const MOBILE_MENU_ID = "mobile-menu";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm font-medium transition-colors hover:text-primary">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <CtaButton label="Mulai Kuis" size="md" />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            className="grid size-11 place-items-center rounded-lg text-heading transition-colors hover:bg-canvas md:hidden"
          >
            {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <ul id={MOBILE_MENU_ID} className="fade-in border-t border-line bg-white px-5 py-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 font-medium text-heading"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
