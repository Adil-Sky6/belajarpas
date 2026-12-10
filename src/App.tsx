import { useState } from "react";
import QuizPage from "./components/quiz_page";
import ResultPage from "./components/result_page";
import UserForm from "./components/user_form";
import WelcomePage from "./components/welcome_page";
import { QUESTIONS } from "./data/questions";
import type { LearningStyle, UserInfo } from "./types/quiz";
import { getQuizResult } from "./utils/calculate_score";

type Step = "welcome" | "quiz" | "form" | "result";

const EMPTY_ANSWERS: (LearningStyle | null)[] = Array(QUESTIONS.length).fill(null);

export default function App() {
  const [step, setStep] = useState<Step>("welcome");
  const [answers, setAnswers] = useState(EMPTY_ANSWERS);
  const [user, setUser] = useState<UserInfo | null>(null);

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
    setStep("welcome");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-lg sm:p-10">
        {step === "welcome" && <WelcomePage onStart={() => setStep("quiz")} />}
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
