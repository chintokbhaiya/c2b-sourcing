import { useState } from "react";
import { Menu, X, MessageCircle, Anchor, Settings } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/8617300000000", "_blank", "referrer"); // Placeholder for partner number in China or BD agent
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F9FAFB]/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="h-9 w-12 bg-brand-accent rounded-md flex items-center justify-center text-white font-black text-xs shadow-lg shadow-blue-200/50 transition-transform hover:scale-105">
              C2B
            </div>
            <span className="font-display font-black text-2xl tracking-tighter uppercase text-brand-dark">
              C2B<span className="text-brand-accent"> Sourcing</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 font-sans">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
            >
              আমাদের সেবাসমূহ
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
            >
              সোর্সিং ধাপসমূহ
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse"></span>
              এআই লাভ ক্যালকুলেটর
            </button>
            <button
              onClick={() => scrollToSection("competitors")}
              className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
            >
              বাজার তুলনা
            </button>
            <button
              onClick={() => scrollToSection("rfq-form")}
              className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors cursor-pointer"
            >
              ফ্রি রিকোয়েস্ট (RFQ)
            </button>
          </nav>

          {/* WhatsApp CTA */}
          <div className="hidden md:block">
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 px-4 h-10 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-all shadow-sm group cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 transition-transform group-hover:scale-110" />
              হোয়াটসঅ্যাপে যোগাযোগ
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-dark hover:bg-gray-100 rounded-md transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-gray-200 bg-white relative">
          <div className="px-4 pt-2 pb-6 space-y-3 shadow-lg">
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-brand-muted hover:bg-gray-50 hover:text-brand-dark"
            >
              আমাদের সেবাসমূহ
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-brand-muted hover:bg-gray-50 hover:text-brand-dark"
            >
              সোর্সিং ধাপসমূহ
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-brand-accent hover:bg-gray-50"
            >
              এআই লাভ ক্যালকুলেটর
            </button>
            <button
              onClick={() => scrollToSection("competitors")}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-brand-muted hover:bg-gray-50 hover:text-brand-dark"
            >
              বাজার তুলনা
            </button>
            <button
              onClick={() => scrollToSection("rfq-form")}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-brand-muted hover:bg-gray-50 hover:text-brand-dark"
            >
              ফ্রি রিকোয়েস্ট (RFQ)
            </button>
            <div className="pt-2 border-t border-gray-150">
              <button
                onClick={openWhatsApp}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-sm transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                লাইভ হোয়াটসঅ্যাপ সাপোর্ট
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
