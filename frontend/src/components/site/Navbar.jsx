import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { SITE, TEL_LINK } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Machinery", to: "/machinery-rental" },
  { label: "Real Estate", to: "/real-estate" },
  { label: "Careers", to: "/career" },
  { label: "Blog", to: "/blog" },
];

export const POLICIES = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Refund Policy", to: "/refund-policy" },
  { label: "Rental Policy", to: "/rental-policy" },
  { label: "Quotation Policy", to: "/quotation-policy" },
  { label: "Service Agreement", to: "/service-agreement" },
  { label: "Safety Policy", to: "/safety-policy" },
  { label: "Career Policy", to: "/career-policy" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobilePoliciesOpen, setMobilePoliciesOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobilePoliciesOpen(false);
  }, [pathname]);

  const solid = !(isHome && !scrolled);
  const isPolicyActive = POLICIES.some((p) => p.to === pathname);

  return (
    <header
      data-testid="main-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? "backdrop-blur-xl bg-white/95 border-b border-black/5 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link to="/" data-testid="navbar-logo" className="flex items-center gap-2.5">
            <div className="h-9 w-9 flex items-center justify-center bg-[#0A2540] text-white font-display font-black text-lg">
              S
            </div>
            <div className="leading-tight">
              <div className={`font-display font-bold text-base md:text-lg tracking-tight ${solid ? "text-[#0A2540]" : "text-white"}`}>
                SHIVAY
              </div>
              <div className="text-[10px] md:text-[11px] tracking-[0.25em] text-[#FF6B1A]">
                CONSTRUCTION
              </div>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-6">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`navbar-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `relative text-[13px] font-semibold transition-colors hover:text-[#FF6B1A] ${
                    solid ? "text-[#0A2540]/85" : "text-white/90"
                  } ${isActive ? "text-[#FF6B1A]" : ""}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-[#FF6B1A]" />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            {/* Policies dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                data-testid="navbar-policies-trigger"
                className={`flex items-center gap-1 text-[13px] font-semibold transition-colors hover:text-[#FF6B1A] focus:outline-none ${
                  solid ? "text-[#0A2540]/85" : "text-white/90"
                } ${isPolicyActive ? "text-[#FF6B1A]" : ""}`}
              >
                Policies <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-none border-black/10 w-60">
                {POLICIES.map((p) => (
                  <DropdownMenuItem key={p.to} asChild>
                    <Link
                      to={p.to}
                      data-testid={`navbar-policy-${p.label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}
                      className="cursor-pointer text-sm"
                    >
                      {p.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <NavLink
              to="/contact"
              data-testid="navbar-link-contact"
              className={({ isActive }) =>
                `relative text-[13px] font-semibold transition-colors hover:text-[#FF6B1A] ${
                  solid ? "text-[#0A2540]/85" : "text-white/90"
                } ${isActive ? "text-[#FF6B1A]" : ""}`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href={TEL_LINK} data-testid="navbar-call-link" className={`hidden 2xl:flex items-center gap-2 text-sm font-semibold ${solid ? "text-[#0A2540]" : "text-white"}`}>
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Link to="/quotation">
              <Button
                data-testid="navbar-quote-btn"
                className="rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold px-5 text-sm"
              >
                Get Quote
              </Button>
            </Link>
          </div>

          <button
            data-testid="navbar-mobile-toggle"
            className={`xl:hidden p-2 ${solid ? "text-[#0A2540]" : "text-white"}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div
            data-testid="navbar-mobile-menu"
            className="xl:hidden bg-white border-t border-black/5 py-3 max-h-[75vh] overflow-y-auto"
          >
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`navbar-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  `block px-3 py-2.5 font-semibold text-sm hover:text-[#FF6B1A] ${
                    isActive ? "text-[#FF6B1A]" : "text-[#0A2540]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => setMobilePoliciesOpen((v) => !v)}
              data-testid="navbar-mobile-policies-toggle"
              className="w-full flex items-center justify-between px-3 py-2.5 font-semibold text-sm text-[#0A2540] hover:text-[#FF6B1A]"
            >
              Policies
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobilePoliciesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {mobilePoliciesOpen && (
              <div className="pl-5 border-l-2 border-[#FF6B1A] ml-3 space-y-0.5">
                {POLICIES.map((p) => (
                  <NavLink
                    key={p.to}
                    to={p.to}
                    className="block px-3 py-2 text-[13px] text-[#0A2540]/80 hover:text-[#FF6B1A]"
                  >
                    {p.label}
                  </NavLink>
                ))}
              </div>
            )}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `block px-3 py-2.5 font-semibold text-sm hover:text-[#FF6B1A] ${
                  isActive ? "text-[#FF6B1A]" : "text-[#0A2540]"
                }`
              }
            >
              Contact
            </NavLink>
            <Link to="/quotation" className="block px-3 pt-2">
              <Button
                data-testid="navbar-mobile-quote-btn"
                className="w-full rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold"
              >
                Get Quote
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
