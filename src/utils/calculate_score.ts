import type { LearningStyle, QuizResult, Scores } from "../types/quiz";

const STYLE_ORDER: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

// Hitung skor tiap gaya belajar dari daftar jawaban
export function calculateScores(answers: LearningStyle[]): Scores {
  const scores: Scores = { visual: 0, auditory: 0, kinesthetic: 0 };
  answers.forEach((style) => {
    scores[style] += 1;
  });
  return scores;
}

// Tentukan gaya belajar utama dan cek apakah ada skor seri
export function getQuizResult(answers: LearningStyle[]): QuizResult {
  const scores = calculateScores(answers);
  const highestScore = Math.max(...Object.values(scores));
  const tiedStyles = STYLE_ORDER.filter((style) => scores[style] === highestScore);
  return { scores, mainStyle: tiedStyles[0], tiedStyles };
}
