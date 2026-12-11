import { useEffect, useState } from "react";
import QuizHeader from "../components/quiz_header";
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

  // Kembali ke atas halaman setiap pindah langkah
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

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

  const isResultStep = step === "result" && user;

  return (
    <div className="fade-in flex min-h-dvh flex-col">
      <QuizHeader />
      <main className="flex-1 px-4 py-6 sm:py-12">
        <div className={`mx-auto w-full ${isResultStep ? "max-w-3xl" : "max-w-2xl"}`}>
          {isResultStep ? (
            <ResultPage
              userName={user.name}
              result={getQuizResult(answers as LearningStyle[])}
              onRestart={handleRestart}
            />
          ) : (
            <div className="rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-10">
              {step === "quiz" && (
                <QuizPage answers={answers} onAnswer={handleAnswer} onFinish={() => setStep("form")} />
              )}
              {step === "form" && <UserForm onSubmit={handleSubmitUser} />}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
