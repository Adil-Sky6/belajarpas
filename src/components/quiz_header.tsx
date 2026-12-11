import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "./container";
import Logo from "./logo";

// Header ringkas untuk halaman kuis, tanpa menu agar fokus tetap pada jawaban
export default function QuizHeader() {
  return (
    <header className="border-b border-line bg-surface">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Beranda
        </Link>
      </Container>
    </header>
  );
}
