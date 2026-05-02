import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { NAV_LINKS, SITE, TEL_LINK } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleQuote = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header
      data-testid="main-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-black/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <a
            href="#home"
            data-testid="navbar-logo"
            className="flex items-center gap-2.5"
          >
            <div className="h-9 w-9 flex items-center justify-center bg-[#0A2540] text-white font-display font-black text-lg">
              S
            </div>
            <div className="leading-tight">
              <div
                className={`font-display font-bold text-base md:text-lg tracking-tight ${
                  scrolled ? "text-[#0A2540]" : "text-white"
                }`}
              >
                SHIVAY
              </div>
              <div
                className={`text-[10px] md:text-[11px] tracking-[0.25em] ${
                  scrolled ? "text-[#FF6B1A]" : "text-[#FF6B1A]"
                }`}
              >
                CONSTRUCTION
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`navbar-link-${l.label.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-[#FF6B1A] ${
                  scrolled ? "text-[#0A2540]/80" : "text-white/85"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={TEL_LINK}
              data-testid="navbar-call-link"
              className={`hidden lg:flex items-center gap-2 text-sm font-semibold ${
                scrolled ? "text-[#0A2540]" : "text-white"
              }`}
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Button
              data-testid="navbar-quote-btn"
              onClick={handleQuote}
              className="rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold px-5"
            >
              Get Quote
            </Button>
          </div>

          <button
            data-testid="navbar-mobile-toggle"
            className={`lg:hidden p-2 ${
              scrolled ? "text-[#0A2540]" : "text-white"
            }`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div
            data-testid="navbar-mobile-menu"
            className="lg:hidden bg-white border-t border-black/5 py-4 space-y-1"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`navbar-mobile-link-${l.label.toLowerCase()}`}
                className="block px-2 py-2.5 text-[#0A2540] font-medium hover:text-[#FF6B1A]"
              >
                {l.label}
              </a>
            ))}
            <Button
              data-testid="navbar-mobile-quote-btn"
              onClick={handleQuote}
              className="w-full rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold mt-2"
            >
              Get Quote
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
