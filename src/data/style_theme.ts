import type { LearningStyle } from "../types/quiz";

export interface StyleTheme {
  tile: string;
  icon: string;
  bar: string;
  badge: string;
}

// Satu warna untuk tiap gaya belajar, dipakai di ilustrasi, bar skor, dan badge
export const STYLE_THEMES: Record<LearningStyle, StyleTheme> = {
  visual: {
    tile: "bg-primary/10",
    icon: "text-primary",
    bar: "bg-primary",
    badge: "bg-primary/10 text-primary-dark",
  },
  auditory: {
    tile: "bg-secondary/15",
    icon: "text-secondary",
    bar: "bg-secondary",
    badge: "bg-secondary/15 text-secondary-dark",
  },
  kinesthetic: {
    tile: "bg-heading/10",
    icon: "text-heading",
    bar: "bg-heading",
    badge: "bg-heading/10 text-heading",
  },
};
