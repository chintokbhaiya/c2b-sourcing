import { useState } from "react";
import { COMPETITORS_DETAILS, COMPETITOR_GRID } from "../data";
import { 
  Building2, 
  ExternalLink, 
  Check, 
  X, 
  Eye, 
  ArrowRight, 
  AlertTriangle, 
  CheckCircle,
  HelpCircle,
  Target
} from "lucide-react";

export function CompetitorSection() {
  const [selectedComp, setSelectedComp] = useState<number>(0);

  return (
    <section id="competitors" className="py-20 bg-white border-b border-gray-150">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold text-brand-orange tracking-widest uppercase">বাজার যাচাই ও কৌশল</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mt-1">
            সরাসরি সোর্সিং বনাম সাধারণ লজিস্টিকস বিশ্লেষণ
          </h2>
          <p className="font-sans text-brand-muted mt-2">
            আমরা পুরোপুরি স্বচ্ছতায় বিশ্বাসী। প্রতিযোগীদের সার্ভিস সম্পর্কে আপনার ভালো ধারণা থাকলে সিদ্ধান্ত নেওয়া আপনার জন্য আরও অনেক সহজ হবে।
          </p>
        </div>

        {/* Tab-like Competitor Directory for inspection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left: Interactive list of companies */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-3">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-brand-muted pl-1 mb-1 block">
              বাজার প্রতিযোগী ডিরেক্টরি
            </span>
            {COMPETITORS_DETAILS.map((comp, idx) => (
              <button
                key={comp.name}
                onClick={() => setSelectedComp(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  selectedComp === idx
                    ? "border-brand-dark bg-brand-dark text-white shadow-md font-bold"
                    : "border-gray-200 hover:border-gray-300 bg-[#F9FAFB] text-brand-dark"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-display text-base font-bold">{comp.name}</span>
                  <Target className={`w-4 h-4 ${selectedComp === idx ? "text-brand-orange" : "text-brand-muted"}`} />
                </div>
                <p className={`text-xs mt-1 font-sans ${selectedComp === idx ? "text-slate-200" : "text-brand-muted"}`}>
                  {comp.type}
                </p>
              </button>
            ))}
          </div>

          {/* Right: Detailed Analysis audit box */}
          <div className="col-span-1 lg:col-span-7 bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
                <div>
                  <h4 className="font-display font-extrabold text-xl text-brand-dark">
                    প্রতিযোগী ফাইল: {COMPETITORS_DETAILS[selectedComp].name}
                  </h4>
                  <span className="text-[11px] font-mono font-semibold text-brand-accent px-2 py-0.5 bg-blue-50 rounded mt-1.5 inline-block">
                    {COMPETITORS_DETAILS[selectedComp].type}
                  </span>
                </div>
                
                {COMPETITORS_DETAILS[selectedComp].website !== "#" && (
                  <a
                    href={COMPETITORS_DETAILS[selectedComp].website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:text-blue-700 font-mono text-xs border border-blue-200 bg-white hover:bg-blue-50 px-3 py-1.5 rounded transition-all cursor-pointer shrink-0 self-start sm:self-center"
                  >
                    <span>প্রতিযোগী সাইট দেখুন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* Bio summary */}
              <p className="text-xs text-brand-muted font-sans leading-relaxed mt-4">
                {COMPETITORS_DETAILS[selectedComp].overview}
              </p>

              {/* Pros vs Cons breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                
                {/* Pros list */}
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-lg">
                  <span className="text-xs font-bold text-emerald-800 flex items-center gap-1 font-mono uppercase tracking-wide mb-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    তাদের ভালো দিক
                  </span>
                  <ul className="space-y-2 text-xs text-emerald-950">
                    {COMPETITORS_DETAILS[selectedComp].pros.map((pro, index) => (
                      <li key={index} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-emerald-600 font-bold shrink-0">✓</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons list */}
                <div className="p-4 bg-red-50/50 border border-red-100 rounded-lg">
                  <span className="text-xs font-bold text-red-800 flex items-center gap-1 font-mono uppercase tracking-wide mb-2.5">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    তাদের যেখানে ঘাটতি রয়েছে
                  </span>
                  <ul className="space-y-2 text-xs text-red-950">
                    {COMPETITORS_DETAILS[selectedComp].cons.map((con, index) => (
                      <li key={index} className="flex items-start gap-1.5 leading-snug">
                        <span className="text-red-500 font-bold shrink-0">✕</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            {/* Strategic differentiators */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <span className="text-[10px] font-mono font-bold text-brand-orange uppercase block tracking-wider">
                কেন আমরা সেরা (আমাদের বিশেষত্ব)
              </span>
              <p className="text-xs font-bold text-brand-dark mt-1 font-sans">
                {COMPETITORS_DETAILS[selectedComp].ourDifferentiator}
              </p>
            </div>

          </div>
        </div>

        {/* Feature Scorecard Comparison Matrix Grid */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden shadow-sm font-premium">
          <div className="p-5 border-b border-gray-200 bg-white">
            <h4 className="font-extrabold text-lg text-brand-dark">সার্ভিসের তুলনামূলক বিস্তারিত ছক</h4>
            <p className="text-xs text-brand-muted mt-0.5">চায়না সোর্সিং ও ডেলিভারি চ্যানেলের তুলনামূলক তাত্ক্ষণিক চিত্র।</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-gray-200 text-[10px] font-mono font-bold tracking-wider text-brand-muted uppercase">
                  <th className="py-3 px-4">প্রধান সার্ভিসসমূহ / ফিচার</th>
                  <th className="py-3 px-4 text-brand-accent">C2B Sourcing (আমাদের সুবিধা)</th>
                  <th className="py-3 px-4">সাধারণ কার্গো এজেন্সী</th>
                  <th className="py-3 px-4">ম্যানুয়াল বাইং পোর্টাল এজেন্ট</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-xs">
                {COMPETITOR_GRID.map((metric, idx) => (
                  <tr key={idx} className="hover:bg-white/40">
                    <td className="py-3.5 px-4 font-bold text-brand-dark">{metric.featureName}</td>
                    <td className="py-3.5 px-4 text-brand-accent bg-blue-50/20 font-semibold flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-brand-accent shrink-0" />
                      {metric.ourSourcing}
                    </td>
                    <td className="py-3.5 px-4 text-brand-muted">{metric.standardCargoBD}</td>
                    <td className="py-3.5 px-4 text-brand-muted">{metric.traditionalAgents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
