import { motion } from "motion/react";
import { ArrowRight, Globe, CheckCircle, ShieldCheck, MapPin, Warehouse } from "lucide-react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F9FAFB] via-white to-[#F9FAFB] pt-16 pb-24 md:pt-24 md:pb-32 border-b border-gray-150">
      {/* Subtle Grid Styling */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="relative z-10 max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Live Presence Tag */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100/80 text-brand-accent text-xs font-semibold tracking-wide font-mono"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              চায়না টু বাংলাদেশ লজিস্টিকস ব্রিজ
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-dark leading-[1.12]"
              id="hero-heading"
            >
              সরাসরি চায়না সোর্সিং <br />
              <span className="text-brand-accent">&amp; ঝামেলামুক্ত কার্গো শিপিং।</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-lg text-brand-muted max-w-xl leading-relaxed"
            >
              আমরা চায়নাতে আপনার বিশ্বস্ত প্রতিনিধি। হুনানের চাংশায় সরাসরি ফ্যাক্টরি পর্যায়ে সোর্সিং, লাইভ কোয়ালিটি যাচাই থেকে শুরু করে কাস্টমস ক্লিয়ারেন্স ও হোম ডেলিভারি—সবকিছু আমরাই হ্যান্ডেল করব, যাতে আপনি খুচরা বিক্রিতে পূর্ণ মনোযোগ দিতে পারেন।
            </motion.p>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollToSection("rfq-form")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-brand-accent hover:bg-blue-700 text-white font-bold text-base transition-all duration-150 shadow-md transform hover:-y-0.5 cursor-pointer"
              >
                ফ্রি কোটেশন নিন
                <ArrowRight className="w-5 h-5 text-white/90" />
              </button>
              
              <button
                onClick={() => scrollToSection("process")}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-md border border-gray-300 hover:border-brand-dark bg-white hover:bg-gray-50 text-brand-dark font-semibold text-base transition-all duration-150 cursor-pointer"
              >
                কাজের পদ্ধতি দেখুন
              </button>
            </motion.div>

            {/* Core Values */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 grid grid-cols-3 gap-6 border-t border-gray-200 w-full max-w-lg"
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-semibold text-brand-dark">গোপন ফি নেই</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-semibold text-brand-dark">লাইভ ভিডিও QC</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-xs font-semibold text-brand-dark">ডোর-টু-ডোর ডেলিভারি</span>
              </div>
            </motion.div>

          </div>

          {/* Sourcing Visual Blueprint (Right Column) - Artistic Flair */}
          <div className="lg:col-span-5 relative mt-12 lg:mt-0 px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square max-w-[400px] mx-auto bg-gray-200 rounded-3xl overflow-hidden shadow-2xl border-8 border-white group"
            >
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ 
                  backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80')",
                  filter: "grayscale(100%)",
                  mixBlendMode: "multiply",
                  opacity: 0.85
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 text-white text-left">
                <p className="text-[10px] uppercase tracking-widest font-bold text-brand-orange mb-1">অন-গ্রাউন্ড লজিস্টিকস</p>
                <p className="text-2xl font-display font-extrabold tracking-tight">চাংশা ওয়্যারহাউজ, হুনান</p>
                <p className="text-xs text-gray-300 mt-1">সরাসরি ফ্যাক্টরি অডিট সার্ভিস</p>
              </div>
            </motion.div>

            {/* Float Badge 1 - Live QC badge with -rotate-3 */}
            <motion.div 
              initial={{ opacity: 0, x: -20, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: -3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-6 -left-4 bg-white p-5 rounded-2xl shadow-xl max-w-[220px] border border-gray-100/60 text-left"
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-[9px] font-bold uppercase tracking-wider text-brand-muted">চায়না ডিপো স্ট্যাটাস</span>
              </div>
              <p className="text-xs font-extrabold leading-tight text-brand-dark mb-1">
                ৯৯.৮% সফলতার হার
              </p>
              <p className="text-[10px] text-brand-muted leading-relaxed">
                প্যাকেজিংয়ের আগে ত্রুটিযুক্ত প্রোডাক্ট চায়নাতেই ফিল্টার করে সমাধান করা হয়।
              </p>
            </motion.div>

            {/* Float Badge 2 - Bangladesh delivery tag */}
            <motion.div 
              initial={{ opacity: 0, x: 20, rotate: 0 }}
              animate={{ opacity: 1, x: 0, rotate: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -top-6 -right-2 bg-white px-4 py-3.5 rounded-xl shadow-lg border border-gray-100 flex items-center gap-2.5 max-w-[200px] text-left"
            >
              <div className="h-7 w-7 bg-blue-50 text-brand-accent rounded flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-mono font-bold text-brand-accent tracking-wider">ঢাকা কাস্টমস ক্লিয়ারেন্স</p>
                <p className="text-[11px] font-bold text-brand-dark">হোম ডেলিভারি সহজ সমাধান</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
