import { AlertTriangle, Sparkles, XCircle, CheckCircle2, Factory, Video, FileText } from "lucide-react";

export function ProblemSolution() {
  return (
    <section className="py-20 bg-white border-b border-gray-150">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight">
            সাধারণ চায়না আমদানিকারকদের ব্যর্থ হওয়ার মূল কারণ
          </h2>
          <p className="mt-4 font-sans text-lg text-brand-muted">
            অনলাইনে প্রোডাক্টের ছবি দেখা থেকে শুরু করে বাংলাদেশে নিজের কার্টুন হাতে পাওয়া পর্যন্ত প্রতিটি ধাপেই চমৎকার সব ব্ল্যাকহোল থাকে। আমরা সেই দূরত্ব ঘোচাতে প্রস্তুত করেছি এক বুলেটপ্রুফ সোর্সিং ব্রিজ।
          </p>
        </div>

        {/* Side-by-side Comparative Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          
          {/* Sourcing Problem Card */}
          <div className="bg-red-50/40 border border-red-200/50 rounded-2xl p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100/80 text-red-700 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider mb-6">
                <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                অনভিজ্ঞ সাপ্লাই চেইনের বড় ঝুঁকি
              </div>
              
              <h3 className="font-display font-extrabold text-2xl text-brand-dark mb-6 tracking-tight leading-snug">
                অবিশ্বস্ত সরবরাহকারী ও কাস্টমসের অতিরিক্ত খরচে লোকসান হচ্ছে?
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">আলীএক্সপ্রেস বা আলীবাবা ব্রোকারদের অতিরিক্ত চার্জ</h4>
                    <p className="text-xs text-brand-muted mt-0.5">সবচেয়ে প্রচলিত প্ল্যাটফর্মের সেলররা মূলত থার্ড-পার্টি দালাল হয়ে থাকে, যারা মূল ফ্যাক্টরি রেটে ২৫-৪০% পর্যন্ত বেশি চার্জ যুক্ত করে রাখে।</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">অপরীক্ষিত প্রোডাক্টের বড় লোকসান</h4>
                    <p className="text-xs text-brand-muted mt-0.5">ফ্যাক্টরি থেকে অনেক সময় ভুল সাইজ, নিম্নমানের উপাদান বা ত্রুটিপূর্ণ পণ্য যায় এবং আপনার কাছে এসে পৌঁছার আগে কেউ তা চেক করে না।</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">পোর্টে পৌঁছানোর পর কাস্টমসের অতিরিক্ত শুল্ক শক্</h4>
                    <p className="text-xs text-brand-muted mt-0.5">ওজনের গরমিল এবং কাস্টম ক্লিয়ারিংয়ের অপ্রত্যাশিত নিয়মের কারণে এয়ারপোর্ট বা পোর্টে পৌঁছে হঠাৎ বিপুল এক্সট্রা ফি দাবি করা হয়।</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-red-150 text-xs text-red-700 italic font-semibold">
              *ফলাফল: ৩৫% পর্যন্ত ড্যামেজ প্রোডাক্ট আসার হার, অনাকাঙ্ক্ষিত কাস্টমার রিটার্ন এবং বিজনেসে বড় লোকসান।*
            </div>
          </div>

          {/* Sourcing Solution Card */}
          <div className="bg-white border-2 border-brand-accent/15 rounded-2xl p-8 flex flex-col justify-between shadow-xl shadow-blue-100/20 relative overflow-hidden">
            {/* Ambient pattern */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-br from-blue-50/85 to-transparent pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100/80 text-brand-accent rounded-full font-mono text-[10px] font-bold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                আমাদের আধুনিক সোর্সিং স্ট্যান্ডার্ড
              </div>
              
              <h3 className="font-display font-extrabold text-2xl text-brand-dark mb-6 tracking-tight leading-snug">
                লাইভ কোয়ালিটি চেক, সম্পূর্ণ স্বচ্ছ মূল্য নির্ধারণ এবং ঝামেলামুক্ত পরিবহন।
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">খাঁটি চায়নিজ ফ্যাক্টরি ডিল (১৬৮৮ বা উইচ্যাটNative)</h4>
                    <p className="text-xs text-brand-muted mt-0.5">চায়নাতে আমাদের স্পেশাল অন-গ্রাউন্ড টিম কোনো মধ্যস্থতাকারী ছাড়াই সরাসরি ফ্যাক্টরি ও প্রোডাকশন হাউসে গিয়ে আলোচনা চূড়ান্ত করে।</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">কঠোর কোয়ালিটি কন্ট্রোল ও লাইভ ভিডিও রিপোর্ট</h4>
                    <p className="text-xs text-brand-muted mt-0.5">পণ্য লজিস্টিক সেন্টারে আসার পর আমরা কার্টন খুলে পরীক্ষা করি, প্রোডাক্ট কাউন্ট এবং কোয়ালিটি পরীক্ষা করে শিপিংয়ের জন্য প্রস্তুত করি।</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-brand-dark">কেজি প্রতি সম্পূর্ণ নির্দিষ্ট শুল্ক-ফ্ল্যাট রেট</h4>
                    <p className="text-xs text-brand-muted mt-0.5">কাস্টমস ও শুল্কের সব ঝামেলা উড়িয়ে দিয়ে একদম ফ্লাট রেট প্রদান করি। কাস্টমস ক্লিয়ারেন্স আমরা করে আপনার দোরগোড়ায় পণ্য পৌঁছে দেব।</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-accent/15 text-xs text-brand-accent italic font-bold">
              ✓ ফলাফল: ১% এরও কম ড্যামেজ প্রোডাক্ট আসার হার, নিরাপদ ড্রপশিপিং ও সর্বোচ্চ লাভজনক মার্চেন্ট মার্জিন।
            </div>
          </div>

        </div>

        {/* Dynamic Changsha, Hunan Callout Block */}
        <div className="mt-12 p-6 bg-slate-900 text-white rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-white/10 rounded-lg flex items-center justify-center text-brand-orange text-xl font-bold">
              CS
            </div>
            <div>
              <p className="text-xs font-mono text-brand-orange font-bold uppercase tracking-widest">হুনান, চাংশায় অন-গ্রাউন্ড চমৎকার টিম</p>
              <h4 className="text-base font-bold mt-1">আমাদের চাংশা লজিস্টিকস হারের দারুণ সুবিধাসমূহ</h4>
              <p className="text-xs text-gray-300 mt-0.5">উত্তর ও দক্ষিণ চীনের সংযোগস্থলে অবস্থিত চাংশা স্মার্ট গ্যাজেট, ইলেকট্রনিক্স এবং ট্রেন্ডিং কসমেটিকস ও এক্সেসরিজের প্রধান প্রোডাকশন হাব। এখানে আমরা দ্রুততম ডেলিভারি ও সুনির্দিষ্ট ফ্যাক্টরি ইন্সপেকশন নিশ্চিত করি।</p>
            </div>
          </div>
          <div className="flex gap-4 shrink-0 sm:mt-4 md:mt-0">
            <div className="text-center bg-white/5 border border-white/10 px-4 py-2 rounded">
              <span className="block text-lg font-bold font-mono text-emerald-400">১০০%</span>
              <span className="text-[10px] text-gray-300">লোকাল QC গ্যারান্টি</span>
            </div>
            <div className="text-center bg-white/5 border border-white/10 px-4 py-2 rounded">
              <span className="block text-lg font-bold font-mono text-emerald-400">০%</span>
              <span className="text-[10px] text-gray-300">গোপন বাইং কমিশন</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
