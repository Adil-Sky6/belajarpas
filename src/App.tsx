import { BrowserRouter, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/landing_page";
import QuizAppPage from "./pages/quiz_app_page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/kuis" element={<QuizAppPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
