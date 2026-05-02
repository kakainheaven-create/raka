import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import { SITE, SERVICES, TEL_LINK } from "@/lib/site-data";

const COMPANY_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Gallery", to: "/gallery" },
  { label: "Career", to: "/career" },
  { label: "Contact", to: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Refund Policy", to: "/refund-policy" },
];

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#051322] text-white/75 pt-20 pb-8"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="h-10 w-10 flex items-center justify-center bg-[#FF6B1A] text-white font-display font-black text-lg">
                S
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-lg tracking-tight text-white">
                  SHIVAY
                </div>
                <div className="text-[11px] tracking-[0.25em] text-[#FF6B1A]">
                  CONSTRUCTION
                </div>
              </div>
            </Link>
            <p className="mt-6 text-sm leading-relaxed max-w-md">
              Engineer-led construction & infrastructure firm headquartered in
              Chhindwara, MP. CC roads, highways, civil work, real estate and
              machinery rental across India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-testid={`footer-social-${i}`}
                  className="h-10 w-10 flex items-center justify-center border border-white/15 hover:bg-[#FF6B1A] hover:border-[#FF6B1A] transition-colors"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Company
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    data-testid={`footer-company-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="hover:text-[#FF6B1A] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="hover:text-[#FF6B1A] transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mt-8 font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Legal
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              {LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    data-testid={`footer-legal-${l.label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}
                    className="hover:text-[#FF6B1A] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Contact
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                <span>{SITE.location}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                <a
                  href={TEL_LINK}
                  data-testid="footer-phone"
                  className="hover:text-[#FF6B1A] transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                <a
                  href={`mailto:${SITE.email}`}
                  data-testid="footer-email"
                  className="hover:text-[#FF6B1A] transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <div>
            © {new Date().getFullYear()} Shivay Construction. All rights
            reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Founder: {SITE.owner}</span>
            <span className="hidden md:inline">·</span>
            <span>GST Compliant · IS-Grade Materials</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
