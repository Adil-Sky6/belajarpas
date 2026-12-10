import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import QuizPage from "../components/quiz_page";
import ResultPage from "../components/result_page";
import UserForm from "../components/user_form";
import { QUESTIONS } from "../data/questions";
import type { LearningStyle, UserInfo } from "../types/quiz";
import { getQuizResult } from "../utils/calculate_score";

type Step = "quiz" | "form" | "result";

const EMPTY_ANSWERS: (LearningStyle | null)[] = Array(QUESTIONS.length).fill(null);

export default function QuizAppPage() {
  const [step, setStep] = useState<Step>("quiz");
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const [user, setUser] = useState<UserInfo | null>(null);

  // Selalu mulai dari atas halaman saat kuis dibuka
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleAnswer(questionIndex: number, style: LearningStyle) {
    setAnswers(answers.map((answer, index) => (index === questionIndex ? style : answer)));
  }

  function handleSubmitUser(userInfo: UserInfo) {
    setUser(userInfo);
    setStep("result");
  }

  function handleRestart() {
    setAnswers(EMPTY_ANSWERS);
    setUser(null);
    setStep("quiz");
  }

  return (
    <main className="flex min-h-screen flex-col items-center bg-paper justify-center px-4 py-8">
      <Link
        to="/"
        className="mb-4 flex items-center gap-2 self-center text-sm text-slate-500 transition hover:text-pen"
      >
        <ArrowLeft size={16} /> Kembali ke beranda
      </Link>
      <div className="w-full max-w-xl rounded-lg border border-rule bg-white p-6 sm:p-10">
        {step === "quiz" && (
          <QuizPage answers={answers} onAnswer={handleAnswer} onFinish={() => setStep("form")} />
        )}
        {step === "form" && <UserForm onSubmit={handleSubmitUser} />}
        {step === "result" && user && (
          <ResultPage
            userName={user.name}
            result={getQuizResult(answers as LearningStyle[])}
            onRestart={handleRestart}
          />
        )}
      </div>
    </main>
  );
}
