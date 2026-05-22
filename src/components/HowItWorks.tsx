import { STEPS_DATA } from "../data";
import { User, ShieldCheck } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="process" className="py-20 bg-white border-b border-gray-150">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold text-brand-orange tracking-widest uppercase">স্বচ্ছ ও নিরাপদ আমদানির ধাপ</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mt-1">
            আমাদের সোর্সিং কীভাবে কাজ করে
          </h2>
          <p className="font-sans text-brand-muted mt-2">
            কোনো প্রকার আইআরসি (IRC) বা জটিল আমদানি লাইসেন্সের প্রয়োজন নেই। আমরা নিজেই ব্যাকগ্রাউন্ডে কাস্টমস ক্লিয়ারেন্স ও ট্যাক্স পেমেন্ট সামলে নিই। নিচে আমাদের ৪টি সহজ ধাপ দেখুন:
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[2.5rem] left-[5rem] right-[5rem] h-0.5 border-t border-dashed border-gray-300 z-0" />

          {STEPS_DATA.map((step) => (
            <div key={step.stepNumber} className="relative z-10 bg-white p-5 rounded-2xl border border-gray-100 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow">
              
              {/* Step indicator node */}
              <div className="h-12 w-12 rounded-full bg-brand-accent text-white font-mono font-black flex items-center justify-center border-4 border-white text-lg shadow-lg shadow-blue-200/50 mb-6 transition-transform hover:scale-105">
                {step.stepNumber}
              </div>

              {/* Title & info */}
              <h3 className="font-display font-black text-base text-brand-dark mb-1 tracking-tight">
                {step.title}
              </h3>
              
              <p className="text-[10px] font-mono font-black text-brand-accent tracking-widest uppercase mb-3 px-2.5 py-1 bg-blue-50 rounded">
                🕒 {step.timeline}
              </p>

              <h4 className="text-[11px] font-semibold text-brand-dark/90 px-2 py-1.5 rounded bg-gray-50 border border-gray-100 w-full mb-3 leading-snug">
                {step.subtitle}
              </h4>

              <p className="text-xs text-brand-muted leading-relaxed font-sans mt-1">
                {step.description}
              </p>

              {/* Responsibility Tag */}
              <div className="mt-5 pt-3 border-t border-gray-100 w-full flex items-center justify-center gap-1 text-[10px] uppercase tracking-wider text-brand-muted font-mono font-bold">
                {step.responsibility === "You (Business Owner)" || step.responsibility === "আপনি (বিজনেস ওনার)" ? (
                  <>
                    <User className="w-3.5 h-3.5 text-brand-orange" />
                    <span>আপনার অংশ</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
                    <span>আমরা করব</span>
                  </>
                )}
              </div>

            </div>
          ))}

        </div>

        {/* Quick Process Info */}
        <div className="mt-16 p-4 bg-slate-950 text-slate-100 rounded-xl text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-mono font-medium shadow-lg border border-slate-800">
          <span>🇨🇳 ওয়্যারহাউজ: চাংশা সিটি, হুনান ডিপো (চায়না)</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span>✈ এয়ার কার্গো: ৮-১২ দিনে কাস্টমস ক্লিয়ার্ড</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span>🚢 সি কার্গো: ২৫-৩৫ দিনে সরাসরি ডোর-টু-ডোর</span>
        </div>

      </div>
    </section>
  );
}
