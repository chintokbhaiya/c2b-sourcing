import { useState, useEffect, FormEvent } from "react";
import { RFQSubmission } from "../types";
import { 
  ClipboardCheck, 
  Send, 
  CheckCircle, 
  RotateCcw, 
  User, 
  Scale, 
  Compass, 
  ShoppingBag,
  Clock,
  Shield,
  Loader2,
  FileCheck2,
  CheckCircle2,
  Check
} from "lucide-react";

export function RFQSection() {
  const [productName, setProductName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [estimatedWeight, setEstimatedWeight] = useState(5);
  const [productQty, setProductQty] = useState("১০০");
  const [shippingMethod, setShippingMethod] = useState<'air' | 'sea'>('air');
  const [contactChannel, setContactChannel] = useState<'whatsapp' | 'email'>('whatsapp');
  const [contactValue, setContactValue] = useState("");
  const [additionalRequests, setAdditionalRequests] = useState("");

  const [submission, setSubmission] = useState<RFQSubmission | null>(null);
  const [activeTab, setActiveTab] = useState<'form' | 'tracking'>('form');

  // Load existing submission from LocalStorage if user wants to play around with it
  useEffect(() => {
    const saved = localStorage.getItem("sinosourcing_rfq");
    if (saved) {
      try {
        setSubmission(JSON.parse(saved));
        setActiveTab('tracking');
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !contactValue.trim()) return;

    const newRfq: RFQSubmission = {
      id: "RFQ-" + Math.floor(1000 + Math.random() * 9000),
      productName,
      estimatedWeightKg: Number(estimatedWeight),
      quantity: productQty,
      shippingMethod,
      destinationCountry: "Bangladesh",
      contactChannel,
      contactValue,
      productRefUrl: productUrl,
      additionalRequests,
      status: 'submitted',
      submittedAt: new Date().toLocaleDateString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    localStorage.setItem("sinosourcing_rfq", JSON.stringify(newRfq));
    setSubmission(newRfq);
    setActiveTab('tracking');
  };

  // Simulated live status progression helper
  const [simulatedProgress, setSimulatedProgress] = useState(1);
  const [progressLogs, setProgressLogs] = useState<string[]>([]);

  useEffect(() => {
    if (!submission) return;

    setSimulatedProgress(1);
    setProgressLogs(["কোটেশন রিকোয়েস্ট সফলভাবে সিস্টেমে জমা হয়েছে।"]);

    const timer1 = setTimeout(() => {
      setSimulatedProgress(2);
      setProgressLogs(prev => [
        ...prev,
        "চায়না চাংশা অন-গ্রাউন্ড প্রতিনিধির কাছে রিকোয়েস্ট পাঠানো হয়েছে।"
      ]);
    }, 4500);

    const timer2 = setTimeout(() => {
      setSimulatedProgress(3);
      setProgressLogs(prev => [
        ...prev,
        "প্রোডাক্টের বিবরণ অনুযায়ী কাস্টম ফ্যাক্টরি ডেটাবেস সার্চ করা হচ্ছে: \"" + submission.productName + "\"",
        "১৬৮৮ এবং তাওবাও থেকে নির্ভরযোগ্য ৪.২ স্টারের বেশি রেটিংপ্রাপ্ত প্রস্তুতকারক ফিল্টার করা হচ্ছে।"
      ]);
    }, 10000);

    const timer3 = setTimeout(() => {
      setSimulatedProgress(4);
      setProgressLogs(prev => [
        ...prev,
        "উৎপাদকদের কাছ থেকে সরাসরি পাইকারি দাম পাওয়া গিয়েছে।",
        "বাংলাদেশে ডোর-টু-ডোর শুল্কসহ অনুমানিক এয়ার কার্গো চার্জ প্রস্তুত করা হয়েছে।"
      ]);
    }, 16000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [submission]);

  const handleReset = () => {
    localStorage.removeItem("sinosourcing_rfq");
    setSubmission(null);
    setProgressLogs([]);
    setSimulatedProgress(1);
    
    // Clear form
    setProductName("");
    setProductUrl("");
    setEstimatedWeight(5);
    setProductQty("১০০");
    setContactValue("");
    setAdditionalRequests("");
    
    setActiveTab('form');
  };

  return (
    <section id="rfq-form" className="py-20 bg-gray-50 border-b border-gray-150">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-mono font-bold text-brand-accent tracking-widest uppercase">আপনার সোর্সিং ব্লুপ্রিন্ট</p>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mt-1">
            সরাসরি ফ্রি সোর্সিং কোটেশন পাঠান
          </h2>
          <p className="font-sans text-brand-muted mt-2">
            আমাদের কোনো রকম অতিরিক্ত অগ্রিম ফি বা কমিশন নেই। আপনার কাঙ্ক্ষিত পণ্যের বিবরণ আমাদের পাঠান, আমাদের স্পেশাল অন-গ্রাউন্ড টিম অডিট সম্পন্ন করে কেজি প্রতি নির্দিষ্ট অল-ইনক্লুসিভ দামে কোটেশন সরাসরি আপনার হোয়াটসঅ্যাপ অথবা ইমেলে সেন্ড করবে।
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Section Navigation Tabs (Simulated Interactive Dashboard) */}
          {submission && (
            <div className="flex gap-2 justify-center mb-8">
              <button
                onClick={() => setActiveTab('form')}
                className={`px-4 py-2 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                  activeTab === 'form'
                    ? "bg-white border-gray-300 text-brand-dark shadow-xs"
                    : "bg-transparent border-transparent text-brand-muted hover:text-brand-dark"
                }`}
              >
                কোটেশন রিকোয়েস্ট ফর্ম
              </button>
              <button
                onClick={() => setActiveTab('tracking')}
                className={`px-4 py-2 text-xs font-semibold rounded-md border transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'tracking'
                    ? "bg-brand-dark border-brand-dark text-white shadow-md font-bold"
                    : "bg-transparent border-transparent text-brand-muted hover:text-brand-dark"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                লাইভ ট্র্যাকিং রুম ({submission.id})
              </button>
            </div>
          )}

          {/* Form Tab */}
          {activeTab === 'form' && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-5 mb-6">
                <div className="h-10 w-10 rounded-full bg-blue-50 text-brand-accent flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-brand-dark">সরাসরি চায়না ফ্যাক্টরি কোটেশন (RFQ)</h3>
                  <p className="text-xs text-brand-muted mt-0.5">অনুমানিক সময়সীমা: সম্পূর্ণ সঠিক সোর্সিং ও কাস্টমস ডিক্লেয়ারেশন রেট পেতে আমাদের চায়না হাউজ ২৪ থেকে ৪৮ ঘণ্টার মধ্যে কোটেশন নিশ্চিত করবে।</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Product spec block row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      কাঙ্ক্ষিত প্রোডাক্টের নাম কী? *
                    </label>
                    <div className="relative">
                      <ShoppingBag className="absolute left-3 top-2.5 h-4 w-4 text-brand-muted" />
                      <input
                        type="text"
                        required
                        placeholder="যেমন: Ergonomic Desk, Wireless Earbuds বা কসমেটিকস সামগ্রী"
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      প্রোডাক্ট রেফারেন্স লিংক (১৬৮৮/তাওবাও বা শপের লিংক)
                    </label>
                    <input
                      type="url"
                      placeholder="যেমন: আলিবাবা বা চীন দেশের কোনো রেফারেন্স লিংক"
                      value={productUrl}
                      onChange={(e) => setProductUrl(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-xs focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                    />
                  </div>
                </div>

                {/* Logistics configuration row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Weight slider & selector */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-black text-brand-dark uppercase tracking-wider select-none">
                        প্রোডাক্ট কার্গোর আনুমানিক ওজন *
                      </label>
                      <span className="text-xs font-bold text-brand-accent font-mono bg-blue-50 px-2 py-0.5 rounded">
                        {estimatedWeight} কেজি (KG)
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Scale className="w-4 h-4 text-brand-muted shrink-0" />
                      <input
                        type="range"
                        min="1"
                        max="200"
                        value={estimatedWeight}
                        onChange={(e) => setEstimatedWeight(Number(e.target.value))}
                        className="w-full accent-brand-accent cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
                      />
                    </div>
                    <span className="text-[10px] text-brand-muted mt-1 block leading-normal font-sans">
                      ২০০ কেজির বেশি ওজনের কার্গোর ক্ষেত্রে সি ফ্রেইট (Sea Freight) রিকমেন্ড করা হয়।
                    </span>
                  </div>

                  {/* Order Quantity */}
                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      অর্ডারের পরিমাণ (কত পিস?)
                    </label>
                    <input
                      type="text"
                      placeholder='যেমন: ১০০, ৫০০ বা "জানি না"'
                      value={productQty}
                      onChange={(e) => setProductQty(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                    />
                    <span className="text-[10px] text-brand-muted mt-1 block leading-normal font-sans">
                      পরিমাণ উল্লেখ করা বাধ্যতামূলক নয়; ফাঁকা থাকলে বা না জানলে <span className="font-semibold text-brand-accent">"১০০"</span> বা <span className="font-semibold text-brand-accent">"জানি না"</span> লিখে দিন।
                    </span>
                  </div>

                  {/* Shipping preference */}
                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      শিপিংয়ের বা কার্গোর মাধ্যম
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setShippingMethod('air')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-all cursor-pointer ${
                          shippingMethod === 'air'
                            ? "border-brand-accent bg-blue-50 text-brand-accent"
                            : "border-gray-200 bg-[#F9FAFB] hover:bg-gray-100 text-brand-muted"
                        }`}
                      >
                        ⚡ এয়ার কার্গো (৮-১২ দিন)
                      </button>
                      <button
                        type="button"
                        onClick={() => setShippingMethod('sea')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-all cursor-pointer ${
                          shippingMethod === 'sea'
                            ? "border-brand-accent bg-blue-50 text-brand-accent"
                            : "border-gray-200 bg-[#F9FAFB] hover:bg-gray-100 text-brand-muted"
                        }`}
                      >
                        🚢 সি ফ্রেইট (২৫-৩৫ দিন)
                      </button>
                    </div>
                  </div>

                </div>

                {/* Communication contact block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  
                  {/* Contact style selecting */}
                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      আপনি কোথায় কোটেশন রিপোর্ট পেতে চান? *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setContactChannel('whatsapp')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-all cursor-pointer ${
                          contactChannel === 'whatsapp'
                            ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                            : "border-gray-200 bg-[#F9FAFB] hover:bg-gray-100 text-brand-muted"
                        }`}
                      >
                        💬 হোয়াটসঅ্যাপে
                      </button>
                      <button
                        type="button"
                        onClick={() => setContactChannel('email')}
                        className={`py-2 px-3 text-xs font-semibold rounded-md border text-center transition-all cursor-pointer ${
                          contactChannel === 'email'
                            ? "border-blue-600 bg-blue-50 text-blue-800"
                            : "border-gray-200 bg-[#F9FAFB] hover:bg-[#F3F4F6] text-brand-muted"
                        }`}
                      >
                        ✉ ইমেলে
                      </button>
                    </div>
                  </div>

                  {/* Value input */}
                  <div>
                    <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-2">
                      {contactChannel === 'whatsapp' ? "হোয়াটসঅ্যাপ নম্বর (কান্ট্রি কোড সহ) *" : "আপনার সক্রিয় ইমেল অ্যাড্রেস *"}
                    </label>
                    <input
                      type={contactChannel === 'whatsapp' ? "tel" : "email"}
                      required
                      placeholder={contactChannel === 'whatsapp' ? "যেমন: +৮৮০১৭১২৩৪৫৬৭৮" : "যেমন: name@business.com"}
                      value={contactValue}
                      onChange={(e) => setContactValue(e.target.value)}
                      className="w-full px-3 py-2.5 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-sm focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                    />
                  </div>

                </div>

                {/* Additional queries */}
                <div>
                  <label className="block text-xs font-black text-brand-dark uppercase tracking-wider mb-1.5">
                    অতিরিক্ত নির্দেশনাবলী / কাস্টমাইজেশন (যদি থাকে)
                  </label>
                  <textarea
                    placeholder="যেমন: নিজের লোগো স্টিকার বসানো, বা বিশেষ প্যাকেজিং কাস্টমাইজেশন বা কোয়ালিটি চেকিং রিকোয়েস্ট।"
                    rows={2}
                    value={additionalRequests}
                    onChange={(e) => setAdditionalRequests(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F9FAFB] border border-gray-200 rounded-md text-brand-dark font-sans text-xs focus:outline-none focus:ring-1 focus:ring-brand-accent focus:bg-white"
                  />
                </div>

                {/* Form Action Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-brand-accent hover:bg-blue-700 text-white font-bold text-sm tracking-wider transition-all duration-150 shadow shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>কোটেশন রিকোয়েস্ট পাঠান (Submit RFQ)</span>
                    <Send className="w-4 h-4 text-white/90" />
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* Tracking Simulator Tab */}
          {activeTab === 'tracking' && submission && (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
              
              {/* Header metadata tracker element */}
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-lg gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-800 font-bold tracking-widest uppercase">সোর্সিং প্রসেস লগ</span>
                    <h4 className="font-display font-extrabold text-sm text-brand-dark">কোটেশন টিকিট নম্বর: {submission.id}</h4>
                    <p className="text-xs text-brand-muted mt-0.5 font-sans">সোর্সিং প্রোডাক্ট: <span className="font-semibold text-brand-dark">"{submission.productName}"</span> ({submission.estimatedWeightKg} কেজি, {submission.quantity ? `পরিমাণ: ${submission.quantity}, ` : ""}{submission.shippingMethod === 'air' ? 'এয়ার কার্গো' : 'সি কার্গো'} এর মাধ্যমে)</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold font-mono tracking-wider shrink-0 uppercase">
                  চলতি কাজ
                </div>
              </div>

              {/* Progress visual steps */}
              <div className="relative pt-4 pb-2">
                <div className="absolute top-[2.2rem] left-0 right-0 h-1 bg-gray-100 z-0" />
                <div 
                  className="absolute top-[2.2rem] left-0 h-1 bg-brand-accent transition-all duration-1000 z-0" 
                  style={{ width: `${((simulatedProgress - 1) / 3) * 100}%` }}
                />

                <div className="relative z-10 grid grid-cols-4 gap-2 text-center select-none font-sans">
                  
                  {/* Step 1 */}
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${
                      simulatedProgress >= 1 
                        ? "bg-brand-accent border-brand-accent text-white" 
                        : "bg-white border-gray-300 text-brand-muted"
                    }`}>
                      {simulatedProgress >= 2 ? <Check className="w-4 h-4" /> : "১"}
                    </div>
                    <span className="text-[10px] font-bold text-brand-dark mt-2 block">জমা হয়েছে</span>
                    <span className="text-[9px] text-brand-muted hidden sm:inline">{submission.submittedAt}</span>
                  </div>

                  {/* Step 2 */}
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${
                      simulatedProgress >= 2 
                        ? "bg-brand-accent border-brand-accent text-white" 
                        : "bg-white border-gray-300 text-brand-muted"
                    }`}>
                      {simulatedProgress >= 3 ? <Check className="w-4 h-4" /> : "২"}
                    </div>
                    <span className="text-[10px] font-bold text-brand-dark mt-2 block">অ্যাসাইনমেন্ট</span>
                    <span className="text-[9px] text-brand-muted hidden sm:inline">প্রতিনিধি কানেকশন</span>
                  </div>

                  {/* Step 3 */}
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${
                      simulatedProgress >= 3 
                        ? "bg-brand-accent border-brand-accent text-white" 
                        : "bg-white border-gray-300 text-brand-muted"
                    }`}>
                      {simulatedProgress >= 4 ? <Check className="w-4 h-4" /> : "৩"}
                    </div>
                    <span className="text-[10px] font-bold text-brand-dark mt-2 block">১৬৮৮ অডিট</span>
                    <span className="text-[9px] text-brand-muted hidden sm:inline">দর কষাকষি</span>
                  </div>

                  {/* Step 4 */}
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2 ${
                      simulatedProgress >= 4 
                        ? "bg-emerald-600 border-emerald-600 text-white" 
                        : "bg-white border-gray-300 text-brand-muted animate-pulse"
                    }`}>
                      {simulatedProgress >= 4 ? <Check className="w-4 h-4" /> : "৪"}
                    </div>
                    <span className="text-[10px] font-bold text-brand-dark mt-2 block">চূড়ান্ত কোটেশন</span>
                    <span className="text-[9px] text-brand-muted hidden sm:inline">হোয়াটসঅ্যাপ সেন্ড</span>
                  </div>

                </div>
              </div>

              {/* Logger Box */}
              <div className="p-4 bg-slate-900 text-slate-100 rounded-lg font-mono text-[11px] leading-relaxed space-y-1.5 shadow-inner">
                <div className="flex justify-between text-[10px] text-slate-400 border-b border-white/10 pb-2 mb-2 uppercase tracking-wider font-bold">
                  <span>লাইভ প্রগ্রেস লগ কনসোল</span>
                  <span className="animate-pulse text-emerald-400">● লাইভ ডিল কানেকশন</span>
                </div>
                {progressLogs.map((log, index) => (
                  <div key={index} className="flex gap-2 items-start text-left">
                    <span className="text-brand-orange">»</span>
                    <p className="text-gray-300 font-sans">{log}</p>
                  </div>
                ))}
                {simulatedProgress < 4 && (
                  <div className="text-slate-400 animate-pulse mt-3 flex items-center gap-1 font-sans">
                    <Loader2 className="w-3 h-3 animate-spin text-brand-accent" />
                    <span>ফ্যাক্টরি ডিরেক্টরি রেজিষ্ট্রেশন ফাইল খুঁজছে... চায়না এজেন্টের কলব্যাকের অপেক্ষায়।</span>
                  </div>
                )}
              </div>

              {/* Informative node */}
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-lg text-xs leading-relaxed flex gap-3 font-sans">
                <Clock className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-brand-dark">পরবর্তী কার্যক্রম কী হবে?</h5>
                  <p className="text-brand-muted mt-0.5">আমরা ইতিমধ্যে চায়না হুনান অঞ্চলের রেজিস্ট্রি ফ্যাক্টরিগুলোতে আপনার প্রকিউরমেন্ট রিকোয়েস্ট পাঠিয়েছি। আমাদের অন-গ্রাউন্ড প্রতিনিধিরা সরাসরি উইচ্যাটের মাধ্যমে কারখানার কর্মকর্তাদের সাথে আলোচনা সম্পন্ন করে আগামী ২৪ ঘণ্টার মধ্যে আপনার <span className="font-bold capitalize">{submission.contactChannel === "whatsapp" ? "হোয়াটসঅ্যাপে" : "ইমেলে"}</span> সম্পূর্ণ প্রাইস শিট রেডি করে পাঠাবে। দয়া করে অপেক্ষা করুন।</p>
                </div>
              </div>

              {/* Form Controls for simulation resetting */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between pt-4 border-t border-gray-150 font-sans">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-bold text-brand-muted hover:text-brand-dark hover:bg-gray-100 rounded transition-all cursor-pointer flex items-center gap-1.5 self-start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  রিসেট করে নতুন কোটেশন তৈরি করুন
                </button>
                <button
                  onClick={() => {
                    const trackingMsg = `হ্যালো C2B Sourcing, আমি আমার কোটেশন টিকেট ট্র্যাকিং করছি। টিকিট আইডি: "${submission.id}"। প্রোডাক্টের নাম: "${submission.productName}"। কার্গো ওজন: ${submission.estimatedWeightKg} কেজি। পরিমাণ: ${submission.quantity || "নির্দিষ্ট নয়"}। দয়া করে আপডেট জানাবেন।`;
                    window.open(`https://wa.me/8617300000000?text=${encodeURIComponent(trackingMsg)}`, "_blank", "referrer");
                  }}
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded transition-all shadow cursor-pointer flex items-center gap-1.5 self-end"
                >
                  হোয়াটসঅ্যাপে প্রতিনিধির সাথে কথা বলুন
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
