export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export type Scores = Record<LearningStyle, number>;

export interface Option {
  text: string;
  style: LearningStyle;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface StyleInfo {
  label: string;
  description: string;
  tips: string[];
}

export interface UserInfo {
  name: string;
  email: string;
}

export interface QuizResult {
  scores: Scores;
  mainStyle: LearningStyle;
  tiedStyles: LearningStyle[];
}
