import { Link } from "react-router-dom";
import {
  Shield, FileText, Undo2, Truck, Receipt, Handshake, HardHat, Users, ArrowRight,
} from "lucide-react";
import PageHeader from "@/components/site/PageHeader";

const POLICIES = [
  { to: "/privacy-policy", title: "Privacy Policy", icon: Shield, desc: "How we collect, use and protect your data." },
  { to: "/terms", title: "Terms & Conditions", icon: FileText, desc: "Rules & terms governing use of our services and website." },
  { to: "/refund-policy", title: "Refund Policy", icon: Undo2, desc: "When & how advance payments or booking amounts are refunded." },
  { to: "/rental-policy", title: "Rental Policy", icon: Truck, desc: "Terms for renting JCBs, mixers and other machinery." },
  { to: "/quotation-policy", title: "Quotation Policy", icon: Receipt, desc: "Validity, revisions & scope of estimated quotations." },
  { to: "/service-agreement", title: "Service Agreement", icon: Handshake, desc: "Standard client–contractor agreement framework." },
  { to: "/safety-policy", title: "Safety Policy", icon: HardHat, desc: "Site safety standards, PPE and compliance commitments." },
  { to: "/career-policy", title: "Career Policy", icon: Users, desc: "Hiring, data retention and applicant commitments." },
];

export default function PoliciesIndex() {
  return (
    <div data-testid="policies-index">
      <PageHeader
        eyebrow="Legal & Policies"
        title="Policies that protect our clients, crew and partners."
        subtitle="Transparency is part of our engineering standard. Read the policies that govern our services, rentals and relationships."
      />
      <section className="py-16 md:py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {POLICIES.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              data-testid={`policy-link-${p.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}
              className="group bg-white border border-black/5 p-8 hover:border-[#FF6B1A] hover:shadow-lg transition-all flex items-start gap-5"
            >
              <div className="h-12 w-12 bg-[#0A2540] text-white flex items-center justify-center shrink-0 group-hover:bg-[#FF6B1A] transition-colors">
                <p.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-xl text-[#0A2540] group-hover:text-[#FF6B1A] transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-[#0A2540]/70 leading-relaxed">{p.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] font-bold text-[#FF6B1A]">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
