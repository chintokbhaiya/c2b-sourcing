import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProblemSolution } from "./components/ProblemSolution";
import { Services } from "./components/Services";
import { HowItWorks } from "./components/HowItWorks";
import { SourcingCalculator } from "./components/SourcingCalculator";
import { CompetitorSection } from "./components/CompetitorSection";
import { RFQSection } from "./components/RFQSection";
import { Footer } from "./components/Footer";
import { Sparkles, ArrowDown, ShieldCheck, HelpCircle } from "lucide-react";

export default function App() {
  const scrollToCalculator = () => {
    const element = document.getElementById("calculator");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-brand-dark flex flex-col font-sans selection:bg-brand-accent/20 selection:text-brand-dark">
      {/* 1. Sticky Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* 2. Hero Presentation block with background elements */}
        <Hero />

        {/* Floating Quick Action Widget - Sourcing Calculator Anchor */}
        <div className="relative text-center -mt-6 z-20">
          <button
            onClick={scrollToCalculator}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-dark hover:bg-black text-white hover:text-brand-orange text-xs font-mono font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-105 cursor-pointer border border-gray-800"
          >
            <Sparkles className="w-4 h-4 text-brand-orange shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
            এআই সোর্সিং প্রাইজ প্ল্যানার ব্যবহার করে দেখুন
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-brand-accent shrink-0" />
          </button>
        </div>

        {/* 3. Comparative Problem Solution Section */}
        <ProblemSolution />

        {/* 4. Core Grid-Services Section */}
        <Services />

        {/* 5. 4-Step How It Works Process Section */}
        <HowItWorks />

        {/* 6. AI Sourcing Profit Estimator Calculator Section */}
        <SourcingCalculator />

        {/* 7. Competitor Audit Directories & Scorecard Matrix Section */}
        <CompetitorSection />

        {/* 8. RFQ Request Quotation Submission Form with live logs tracker */}
        <RFQSection />
      </main>

      {/* 9. Trust Factored Footer */}
      <Footer />
    </div>
  );
}
