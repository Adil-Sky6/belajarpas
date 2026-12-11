import BenefitsSection from "../components/landing/benefits_section";
import FinalCtaSection from "../components/landing/final_cta_section";
import Footer from "../components/landing/footer";
import HeroSection from "../components/landing/hero_section";
import LearningStylesSection from "../components/landing/learning_styles_section";
import HowItWorksSection from "../components/landing/how_it_works_section";
import Navbar from "../components/landing/navbar";
import ProblemSection from "../components/landing/problem_section";

export default function LandingPage() {
  return (
    <div className="fade-in">
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <BenefitsSection />
        <HowItWorksSection />
        <LearningStylesSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
