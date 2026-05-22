import { useState, FormEvent } from "react";
import { SourcingAnalysis } from "../types";
import { 
  Calculator, 
  HelpCircle, 
  Loader2, 
  Info, 
  DollarSign, 
  TrendingUp, 
  Check, 
  Settings, 
  AlertCircle, 
  MessageSquareOff, 
  Compass, 
  Zap,
  Globe
} from "lucide-react";

export function SourcingCalculator() {
  const [productName, setProductName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [targetMarket, setTargetMarket] = useState("Bangladesh");
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [analysis, setAnalysis] = useState<SourcingAnalysis | null>(null);
  const [errorObj, setErrorObj] = useState<string | null>(null);

  const calculateSourcing = async (e: FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) return;

    setLoading(true);
    setAnalysis(null);
    setErrorObj(null);
    setLoadingStep(0);

    // Dynamic loading text intervals for premium UX
    const steps = [
      "আমাদের চায়নিজ প্রস্তুতকারক ডেটাবেস অ্যাক্সেস করা হচ্ছে...",
      "গুয়াংজু ও হুনান ফ্যাক্টরি নেটওয়ার্ক কোয়েরি করা হচ্ছে...",
      "ঢাকায় ডেলিভারিসহ সরাসরি ডোর-টু-ডোর কার্গো শুল্ক হিসাব করা হচ্ছে...",
      "প্রোডাক্ট কন্টেন্ট ও শুল্ক করের জটিলতা বিশ্লেষণ করা হচ্ছে...",
      "লাভজনক বিক্রয় মূল্য এবং নিট মার্জিনের অনুপাত নির্ধারণ করা হচ্ছে..."
    ];

    const timer = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1500);

    try {
      const response = await fetch("/api/gemini/source", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          productUrl,
          targetMarket,
        }),
      });

      if (!response.ok) {
        throw new Error("এআই সোর্সিং রিপোর্ট জেনারেট করতে ব্যর্থ হয়েছে। দয়া করে কিছুক্ষণ পর আবার চেষ্টা করুন।");
      }

      const result: SourcingAnalysis = await response.json();
      setAnalysis(result);
      clearInterval(timer);
    } catch (err: any) {
      console.error(err);
      setErrorObj(err.message || "একটি অপ্রত্যাশিত সমস্যা ঘটেছে। দয়া করে আবার চেষ্টা করুন।");
      clearInterval(timer);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyBluePrint = () => {
    if (!analysis) return;
    const whatsappMsg = `হ্যালো C2B Sourcing, আমি এআই লাভ ক্যালকুলেটরের মাধ্যমে প্রোডাক্ট সোর্সিং সম্ভাব্যতা যাচাই করেছি। প্রোডাক্ট: "${productName}"। টার্গেট বাজার: ${targetMarket}। সোর্সিং সম্ভাব্যতা স্কোর: ${analysis.sourcingFeasibilityScore}%। ফ্যাক্টরি MOQ: ${analysis.minimumOrderQuantity}। চায়না হুনান টিমের কোঅর্ডিনেটরের সাথে সরাসরি আলোচনা করে অর্ডার কনফার্ম করতে চাই।`;
    window.open(`https://wa.me/8617300000000?text=${encodeURIComponent(whatsappMsg)}`, "_blank", "referrer");
  };

  const quickSampleProduct = (name: string, url: string) => {
    setProductName(name);
    setProductUrl(url);
  };

  const loadingPhrases = [
    "হুনানের ফ্যাক্টরি ডিরেক্টরি বিশ্লেষণ করা হচ্ছে...",
    "১৬৮৮ এবং পাইকারি ফ্যাক্টরি মূল্যের তালিকা অনুসন্ধান চলছে...",
    "ঢাকায় সহজে শুল্ক খালাস করার কার্গো রেট নির্ধারণ করা হচ্ছে...",
    "মিনিমাম MOQ ও রি-ব্র্যান্ডিং করার সুযোগগুলো পরীক্ষা করা হচ্ছে...",
    "লাভজনক বিক্রয় মূল্য এবং নিট মার্জিনের অনুপাত সাজানো হচ্ছে..."
  ];

  return (
    <section id="calculator" className="py-20 bg-gray-50 border-b border-gray-150">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-bold text-brand-accent tracking-widest uppercase">মুনাফা রাডার টুল</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mt-1">
            এআই সোর্সিং ও লাভ ক্যালকুলেটর
          </h2>
          <p className="mt-2 font-sans text-brand-muted">
            আপনার যেকোনো প্রোডাক্ট আইডিয়া তাত্ক্ষণিকভাবে যাচাই করুন। আমাদের কাস্টম এআই মডেল সরাসরি চায়নার ফ্যাক্টরি পাইকারি মূল্য, শিপিং খরচ এবং বাংলাদেশে পৌঁছানো পর্যন্ত মোট লাভ নির্ণয় করবে।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Side - 5 columns */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="font-display font-bold text-lg text-brand-dark tracking-tight flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-brand-accent" />
              সোর্সিং স্পেসিফিকেশন
            </h3>

            <form onSubmit={calculateSourcing} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  কাঙ্ক্ষিত প্রোডাক্টের নাম *
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: Ergonomic Cushion, Bluetooth Sleep Mask, Gadgets"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  টার্গেট বাজার / ডেসটিনেশন
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setTargetMarket("Bangladesh")}
                    className={`py-2 px-3 text-xs font-semibold rounded-md border text-center cursor-pointer transition-all ${
                      targetMarket === "Bangladesh"
                        ? "border-brand-accent bg-blue-50 text-brand-accent"
                        : "border-gray-200 bg-[#F9FAFB] hover:bg-gray-100 text-brand-muted"
                    }`}
                  >
                    🇧🇩 বাংলাদেশ মার্কেট
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetMarket("Global / USA")}
                    className={`py-2 px-3 text-xs font-semibold rounded-md border text-center cursor-pointer transition-all ${
                      targetMarket === "Global / USA"
                        ? "border-brand-accent bg-blue-50 text-brand-accent"
                        : "border-gray-200 bg-[#F9FAFB] hover:bg-gray-100 text-brand-muted"
                    }`}
                  >
                    🌐 গ্লোবাল শিপিং
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brand-dark uppercase tracking-wider mb-1.5">
                  রেফারেন্স লিংক (ঐচ্ছিক)
                </label>
                <input
                  type="url"
                  placeholder="যেমন: ১৬৮৮, তাওবাও, বা আলীবাবা লিংক"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-xs focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-md bg-brand-dark hover:bg-black text-white font-bold text-sm tracking-wide shadow transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    হিসাব করা হচ্ছে...
                  </>
                ) : (
                  <>
                    <span>সোর্সিং প্ল্যান তৈরি করুন</span>
                    <Zap className="w-4 h-4 text-brand-orange" />
                  </>
                )}
              </button>
            </form>

            {/* Scribing presets */}
            <div className="mt-6 pt-6 border-t border-gray-150">
              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-brand-muted block mb-2">
                সহজ কিছু প্রোডাক্ট ডেমো আইডিয়া
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => quickSampleProduct("Aesthetic Desk Table Lamp", "https://1688.com/desk-lamp")}
                  className="px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-brand-dark text-xs cursor-pointer text-left font-sans"
                >
                  💡 টেবিল ল্যাম্প সোর্সিং
                </button>
                <button
                  onClick={() => quickSampleProduct("Silent Humidifier Diffuser", "https://1688.com/diffuser")}
                  className="px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-brand-dark text-xs cursor-pointer text-left font-sans"
                >
                  💡 মিনি হিউমিডিফায়ার
                </button>
                <button
                  onClick={() => quickSampleProduct("Mini Magnetic Wireless Charger", "https://1688.com/wireless-charger")}
                  className="px-2.5 py-1 rounded bg-gray-100 hover:bg-gray-200 text-brand-dark text-xs cursor-pointer text-left font-sans"
                >
                  💡 ওয়্যারলেস চার্জার
                </button>
              </div>
            </div>
          </div>

          {/* Result Side - 7 columns */}
          <div className="lg:col-span-7">
            
            {/* Initial State */}
            {!loading && !analysis && !errorObj && (
              <div className="bg-white border border-gray-200 rounded-2xl p-16 text-center select-none shadow-sm h-full flex flex-col justify-center items-center">
                <div className="h-16 w-16 rounded-full bg-blue-50 text-brand-accent flex items-center justify-center mb-4">
                  <Compass className="w-8 h-8" />
                </div>
                <h4 className="font-display font-semibold text-base text-brand-dark">এআই ফাইন্যান্সিয়াল মডেলিং স্যান্ডবক্স</h4>
                <p className="text-xs text-brand-muted max-w-sm mt-1 mx-auto leading-relaxed">
                  বামে আপনার প্রোডাক্টের নাম লিখে বাটনটি চাপুন। আমাদের কৃত্রিম বুদ্ধিমত্তা সরাসরি চায়নিজ ওয়্যারহাউজ রেজিষ্ট্রি পরীক্ষা করে আপনাকে লাভজনক শিপিং মডেল প্রস্তুত করে দেবে।
                </p>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center h-full flex flex-col justify-center items-center shadow-sm">
                <Loader2 className="w-10 h-10 animate-spin text-brand-accent mb-6" />
                <h4 className="font-display font-bold text-lg text-brand-dark">চায়না ম্যানুফ্যাকচারিং ডিরেক্টরি অনুসন্ধান চলছে</h4>
                
                {/* Dynamically updating loading step text */}
                <div className="mt-4 px-4 py-2 bg-gray-50 border border-gray-150 rounded-lg max-w-sm">
                  <p className="text-xs font-mono font-semibold text-brand-accent animate-pulse">
                    {loadingPhrases[loadingStep] || "লজিস্টিকস স্কিমা বিশ্লেষণ করা হচ্ছে..."}
                  </p>
                </div>

                <div className="mt-6 flex gap-2 justify-center">
                  <span className={`h-2 w-2 rounded-full ${loadingStep >= 0 ? 'bg-brand-accent' : 'bg-gray-200'} transition-all`} />
                  <span className={`h-2 w-2 rounded-full ${loadingStep >= 1 ? 'bg-brand-accent' : 'bg-gray-200'} transition-all`} />
                  <span className={`h-2 w-2 rounded-full ${loadingStep >= 2 ? 'bg-brand-accent' : 'bg-gray-200'} transition-all`} />
                  <span className={`h-2 w-2 rounded-full ${loadingStep >= 3 ? 'bg-brand-accent' : 'bg-gray-200'} transition-all`} />
                  <span className={`h-2 w-2 rounded-full ${loadingStep >= 4 ? 'bg-brand-accent' : 'bg-gray-200'} transition-all`} />
                </div>
              </div>
            )}

            {/* Error State */}
            {errorObj && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-8 text-center h-full flex flex-col justify-center items-center shadow-sm">
                <AlertCircle className="w-12 h-12 text-red-600 mb-3" />
                <h4 className="font-display font-bold text-base text-red-900">বিশ্লেষণ করতে বিঘ্ন ঘটেছে</h4>
                <p className="text-xs text-red-700 max-w-md mt-1 mb-6 leading-relaxed font-sans">
                  {errorObj}
                </p>
                <button
                  onClick={() => setErrorObj(null)}
                  className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded transition-all cursor-pointer font-sans"
                >
                  রিসেট করে আবার চেষ্টা করুন
                </button>
              </div>
            )}

            {/* Success Result State */}
            {analysis && (
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
                
                {/* Score Indicator Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-brand-dark text-white rounded-lg gap-4">
                  <div>
                    <span className="text-[10px] font-mono text-brand-orange uppercase font-bold tracking-wider">এআই বিশ্লেষণ রিপোর্ট</span>
                    <h4 className="font-display font-bold text-lg mt-0.5">সোর্সিং সম্ভাব্যতা রিপোর্ট</h4>
                    <p className="text-xs text-slate-300 mt-1 max-w-sm">পণ্য: <span className="text-white font-semibold italic">"{productName}"</span> | টার্গেট বাজার: {targetMarket === "Bangladesh" ? "বাংলাদেশ" : "আন্তর্জাতিক"}</p>
                  </div>
                  <div className="text-center bg-white/10 px-4 py-2 rounded border border-white/10 shrink-0">
                    <span className="block text-2xl font-black font-mono text-emerald-400">
                      {analysis.sourcingFeasibilityScore}%
                    </span>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-slate-200 font-bold">অর্জনযোগ্য সুযোগ স্কোর</span>
                  </div>
                </div>

                {/* Key pricing grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-muted block">চায়না ফ্যাক্টরি প্রাইস</span>
                    <span className="text-sm font-black text-brand-dark mt-1 block tracking-tight font-sans">{analysis.chinaWholesalePriceCNY}</span>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-muted block">পার কেজি অনুমান কার্গো</span>
                    <span className="text-xs font-black text-brand-dark mt-1 block tracking-tight font-sans leading-tight">{analysis.cargoShippingEstUSDPerKg}</span>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-muted block">সর্বনিম্ন MOQ</span>
                    <span className="text-sm font-black text-brand-dark mt-1 block tracking-tight font-sans">{analysis.minimumOrderQuantity}</span>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-150 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-muted block">আনুমানিক নিট লাভ</span>
                    <span className="text-sm font-black text-emerald-600 mt-1 block tracking-tight font-sans">{analysis.estimatedProfitMarginPercent}</span>
                  </div>
                </div>

                {/* Second tier grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-accent block">প্রস্তাবিত রিটেইল বিক্রয় মূল্য</span>
                    <span className="text-sm font-black text-brand-accent mt-0.5 block tracking-tight font-sans">{analysis.optimalRetailPriceUSD}</span>
                    <span className="text-[9px] text-brand-muted block mt-1">টার্গেট বাজার বিবেচনা করে আনুমানিক ৩-৪ গুণ লাভজনক প্রফিট মার্জিনের প্রস্তাবনা।</span>
                  </div>
                  <div className="p-3 bg-orange-50 border border-orange-100 rounded-lg">
                    <span className="text-[10px] font-mono font-bold text-brand-orange block">শুল্ক খালাসের জটিলতা</span>
                    <span className="text-sm font-black text-brand-orange mt-0.5 block tracking-tight font-sans">{analysis.customsDutyComplexity}</span>
                    <span className="text-[9px] text-brand-muted block mt-1">যা আমাদের কেজি প্রতি ফ্ল্যাট রেট সিস্টেমে সম্পূর্ণ ঝামেলামুক্ত শুল্ক খালাস করা হবে।</span>
                  </div>
                </div>

                {/* Detailed comments (Verdict) */}
                <div className="p-4 bg-[#F9FAFB] border border-gray-200 rounded-lg text-xs leading-relaxed space-y-2">
                  <div className="font-semibold text-brand-dark flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide">
                    <Info className="w-3.5 h-3.5 text-blue-600" />
                    সোর্সিং বিশেষজ্ঞের চূড়ান্ত মতামত
                  </div>
                  <p className="text-brand-muted font-sans leading-relaxed">{analysis.feasibilityVerdict}</p>
                </div>

                {/* Tactical competitive advantage tip */}
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg text-xs leading-relaxed space-y-1.5">
                  <div className="font-bold text-emerald-800 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    প্রতিযোগীদের টেক্কা দেওয়ার বিশেষ ট্রিকস (ব্র্যান্ডিং টিপস)
                  </div>
                  <p className="text-emerald-950 font-sans leading-relaxed font-semibold">{analysis.competitiveEdgeTip}</p>
                </div>

                {/* Hunan verified count footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-brand-muted gap-4">
                  <span className="font-mono">
                    🏭 কোয়ালিফাইড ভেরিফাইড সাপ্লাইয়ার সংখ্যা: <span className="text-brand-dark font-bold font-mono">{analysis.recommendedFactoriesCount} টি ফ্যাক্টরি</span>
                  </span>
                  
                  {/* Action Button */}
                  <button
                    onClick={handleApplyBluePrint}
                    className="h-10 px-4 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                  >
                    হোয়াটসঅ্যাপে এই সোর্সিং ব্লুপ্রিন্ট কনফার্ম করুন
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
