import { MapPin, Phone, Mail, ShieldAlert, Sparkles, MessageCircle } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/8617300000000", "_blank", "referrer");
  };

  return (
    <footer className="bg-brand-dark text-white border-t border-gray-800">
      
      {/* Upper Trust Badging Bar */}
      <div className="border-b border-gray-800 bg-[#0d131f]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16 py-6 text-center text-sm font-sans text-white uppercase font-bold flex flex-col md:flex-row items-center justify-center gap-4 md:gap-11">
          <span>🛡 কোনো লুকানো চার্জ নেই</span>
          <span className="hidden md:inline text-gray-700">|</span>
          <span>📦 সর্বনিম্ন অর্ডারের সুবিধা (Low MOQ)</span>
          <span className="hidden md:inline text-gray-700">|</span>
          <span>👥 ডেডিকেটেড চায়নিজ অন-গ্রাউন্ড প্রতিনিধি</span>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand section (5 columns) */}
          <div className="md:col-span-5 space-y-4 text-left font-sans">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-12 bg-brand-accent rounded flex items-center justify-center text-white font-bold text-[13px]">
                C2B
              </div>
              <span className="font-display font-extrabold text-lg tracking-tight text-white">
                C2B<span className="text-brand-accent font-medium"> Sourcing</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 font-sans max-w-sm leading-relaxed">
              আমরা বাংলাদেশী উদ্যোক্তা ও ড্রপশিপারদের সরাসরি চায়না প্রস্তুতকারকদের সাথে সংযুক্ত করি। স্বচ্ছ সোর্সিং ও দায়িত্বশীল কাস্টমস ক্লিয়ারেন্সের মাধ্যমে আমরা আপনার কার্গো ঝামেলা মুক্ত রাখি।
            </p>
            <div className="pt-2">
              <button
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded transition-all cursor-pointer font-sans"
              >
                <MessageCircle className="w-4 h-4" />
                লাইভ হোয়াটসঅ্যাপ ও কার্গো কন্সালটেশন
              </button>
            </div>
          </div>

          {/* Quick info columns (3 columns) */}
          <div className="md:col-span-3 space-y-4 text-left font-sans">
            <h4 className="text-sm font-sans tracking-wide text-white font-bold">চায়না ওয়্যারহাউজ ডিপো</h4>
            <ul className="space-y-3.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>
                  ১৮৮ শিয়াংফু ইস্ট রোড, উিউ ডিস্ট্রিক্ট, <br className="hidden sm:inline" />
                  চাংশা সিটি, হুনান প্রদেশ, চায়না
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>+86 173 0000 0000 (WeChat / Mobile)</span>
              </li>
            </ul>
          </div>

          {/* BD logistics columns (4 columns) */}
          <div className="md:col-span-4 space-y-4 text-left font-sans">
            <h4 className="text-sm font-sans tracking-wide text-white font-bold">বাংলাদেশ সার্ভিস হাব</h4>
            <ul className="space-y-3.5 text-xs text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>
                  হাউজ ৪২, রোড ১১, বনানী, <br className="hidden sm:inline" />
                  ঢাকা-১২১৩, বাংলাদেশ
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                <span className="font-mono">bd-sourcing@c2bsourcingbd.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>+880 1712 345678 (হোয়াটসঅ্যাপ সাপোর্ট)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Copy block */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© <span className="font-semibold text-gray-400 select-all tracking-normal" style={{ fontFamily: '"Inter", sans-serif' }}>{currentYear} C2B Sourcing B2B</span>. সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">ফ্যাক্টরি অডিট গাইডলাইন</span>
            <span className="text-gray-700">•</span>
            <span className="hover:text-white transition-colors cursor-pointer">ফ্ল্যাট রেট কাস্টমস ক্লিয়ারেন্স</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
