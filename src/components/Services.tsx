import { SERVICES_DATA } from "../data";
import { Search, ShieldAlert, Truck, ChevronRight } from "lucide-react";

export function Services() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="h-12 w-12 rounded-xl bg-blue-50 text-brand-accent flex items-center justify-center mb-6 border border-blue-100/50">
            <Search className="w-5 h-5 text-brand-accent" />
          </div>
        );
      case 1:
        return (
          <div className="h-12 w-12 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center mb-6 border border-orange-100/50">
            <ShieldAlert className="w-5 h-5 text-brand-orange" />
          </div>
        );
      default:
        return (
          <div className="h-12 w-12 rounded-xl bg-green-50 text-emerald-600 flex items-center justify-center mb-6 border border-green-100/50">
            <Truck className="w-5 h-5 text-emerald-600" />
          </div>
        );
    }
  };

  const scrollToRFQ = () => {
    const element = document.getElementById("rfq-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-20 bg-[#F9FAFB] border-b border-gray-150 relative">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-bold text-brand-accent tracking-widest uppercase">সম্পূর্ণ ওয়ান-স্টপ সিস্টেম</p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-brand-dark tracking-tight mt-1">
              ওয়ান-স্টপ আমদানির সহজ সমাধান
            </h2>
            <p className="font-sans text-brand-muted mt-2">
              আমরা কোনো প্রকার থার্ড-পার্টি সাহায্য ছাড়াই সম্পূর্ণ সোর্সিং প্রক্রিয়াটি আমাদের নিজস্ব দুই দেশের টিমের মাধ্যমে সম্পন্ন করি। ভাষা ও চায়নিজ মুদ্রা পেমেন্টের অতিরিক্ত ঝামেলা আপনাকে পোহাতে হবে না।
            </p>
          </div>
          <button 
            onClick={scrollToRFQ}
            className="group inline-flex items-center gap-1.5 self-start text-sm font-bold text-brand-accent hover:text-blue-700 transition-colors cursor-pointer"
          >
            একটি কোটেশন রিকোয়েস্ট পাঠান
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SERVICES_DATA.map((service, index) => (
            <div 
              key={service.id}
              className="bg-white border border-gray-100 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-gray-200"
            >
              <div>
                {/* Header Icon Block */}
                {getIcon(index)}

                <h3 className="font-display font-bold text-lg text-brand-dark mb-3">
                  {service.title}
                </h3>

                <p className="text-xs text-brand-muted leading-relaxed mb-6 font-sans">
                  {service.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3 mb-6">
                  {service.bulletPoints.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-orange mt-1.5 shrink-0" />
                      <span className="text-xs text-brand-dark font-sans leading-tight">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Estimate Tag */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-brand-muted uppercase tracking-wider">
                  প্রয়োজনীয় সময়
                </span>
                <span className="text-xs font-semibold text-brand-accent bg-blue-50 px-2.5 py-1 rounded">
                  {service.durationEstimate}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Sourcing warning node */}
        <div className="mt-12 text-center p-4 bg-amber-50 border border-amber-200/80 rounded-lg max-w-4xl mx-auto">
          <p className="text-xs text-amber-900 font-sans leading-relaxed">
            💡 <span className="font-bold">ড্রপশিপারদের জন্য বিশেষ পরামর্শ:</span> আপনি চাইলে ১৬৮৮-এর একাধিক ভিন্ন বিক্রেতা থেকে পছন্দমতো অল্প অল্প পণ্য কিনে আমাদের হুনান ওয়্যারহাউজে একত্রিত (Consolidation) করতে পারেন। আমরা সেই সব প্রোডাক্ট রি-প্যাক করে একক কার্গো ব্যাচে রূপান্তর করে বাংলাদেশে পাঠাবো, যা আপনার আন্তর্জাতিক ডেলিভারি ও ট্যাক্সেশনের ঝামেলা অনেকাংশে কমিয়ে দেবে।
          </p>
        </div>

      </div>
    </section>
  );
}
