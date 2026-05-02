import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";
import { SITE, NAV_LINKS, SERVICES, TEL_LINK } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#051322] text-white/75 pt-20 pb-8"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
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
            </div>
            <p className="mt-6 text-sm leading-relaxed max-w-md">
              Engineer-led construction & infrastructure firm headquartered in
              Chhindwara, MP. Delivering CC roads, highways, civil work, real
              estate and machinery rental across India.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-testid={`footer-social-${i}`}
                  className="h-10 w-10 flex items-center justify-center border border-white/15 hover:bg-[#FF6B1A] hover:border-[#FF6B1A] transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Navigate
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`footer-nav-${l.label.toLowerCase()}`}
                    className="hover:text-[#FF6B1A] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-white uppercase text-xs tracking-[0.22em]">
              Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="hover:text-[#FF6B1A] transition-colors"
                  >
                    {s.title}
                  </a>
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
