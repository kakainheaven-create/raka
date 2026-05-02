import PageHeader from "@/components/site/PageHeader";
import About from "@/components/site/About";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import { motion } from "framer-motion";
import { Target, Eye, Gem, Award, Building, Users, MapPin, Briefcase } from "lucide-react";
import { SITE, STATS } from "@/lib/site-data";

const VALUES = [
  { icon: Target, title: "Mission", body: "Deliver engineered construction — on time, on spec, within budget — that stands the test of traffic, weather and decades." },
  { icon: Eye, title: "Vision", body: "To become Central India's most trusted name in road and infrastructure construction by 2030." },
  { icon: Gem, title: "Values", body: "Safety-first sites, transparent pricing, engineer-led decisions and contract discipline — always, every project." },
];

const MILESTONES = [
  { year: "2012", title: "Firm Founded", body: "Shivay Construction launched in Chhindwara, MP by Er. Rakesh Choure." },
  { year: "2016", title: "First Highway Contract", body: "Awarded a district-level CC road stretch — completed ahead of schedule." },
  { year: "2019", title: "Multi-State Expansion", body: "Began executing projects in Maharashtra and Goa as subcontractor for large firms." },
  { year: "2023", title: "Nanded Handover", body: "Completed Nanded District road infrastructure project — zero rework." },
  { year: "2025", title: "Nagpur Development Ongoing", body: "Executing Nagpur urban infrastructure project with full engineering supervision." },
];

export default function AboutPage() {
  return (
    <div data-testid="about-page">
      <PageHeader
        eyebrow="Our Story"
        title="An engineer-led infrastructure firm from the heart of MP."
        subtitle={`${SITE.name} is a professional construction & infrastructure company founded by ${SITE.owner}. We execute CC roads, highways, civil & real-estate projects across India with uncompromising quality.`}
        bgImage="https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      <About />

      {/* Mission / Vision / Values */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                What drives us
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#0A2540]">
              Mission. Vision. Values.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-testid={`value-card-${v.title.toLowerCase()}`}
                className="p-8 md:p-10 bg-[#F8FAFC] border border-black/5 hover:border-[#FF6B1A]/40 hover:shadow-xl transition-all"
              >
                <div className="h-12 w-12 flex items-center justify-center bg-[#FF6B1A] text-white">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display font-bold text-2xl text-[#0A2540]">
                  {v.title}
                </h3>
                <p className="mt-3 text-[#0A2540]/70 leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-[#F8FAFC] text-[#0A2540]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Our Journey
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#0A2540]">
              13 years. Built, brick by brick.
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-px bg-[#0A2540]/15" />
            <div className="space-y-10">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  data-testid={`milestone-${m.year}`}
                  className={`relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-start ${
                    i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
                  }`}
                >
                  <div className={`${i % 2 === 0 ? "md:text-right md:pr-10" : "md:pl-10"}`}>
                    <div className="font-display font-black text-4xl md:text-5xl text-[#FF6B1A]">
                      {m.year}
                    </div>
                    <h3 className="mt-2 font-display font-bold text-xl text-[#0A2540]">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#0A2540]/65 leading-relaxed">
                      {m.body}
                    </p>
                  </div>
                  <div className="hidden md:block" />
                  <div className="absolute left-0 md:left-1/2 top-1 md:-translate-x-1/2 h-4 w-4 bg-[#FF6B1A] border-4 border-[#F8FAFC]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0A2540] text-white">
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 border-t border-b border-white/10">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 ${i !== 0 ? "md:border-l border-white/10" : ""} ${
                i % 2 === 1 ? "border-l border-white/10 md:border-l" : ""
              }`}
            >
              <div className="font-display font-bold text-3xl md:text-5xl">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] md:text-xs uppercase tracking-[0.22em] text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[4/5] bg-[#0A2540] relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1706581324170-d847716c4512?crop=entropy&cs=srgb&fm=jpg&w=900&q=80"
                  alt="Leadership"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#0A2540] to-transparent p-8">
                  <div className="font-display font-bold text-2xl text-white">{SITE.owner}</div>
                  <div className="text-[#FF6B1A] text-sm mt-1">{SITE.role}</div>
                </div>
              </div>
            </div>
            <div className="md:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[#FF6B1A]" />
                <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                  Leadership
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0A2540] leading-tight">
                Led by a civil engineer who is on-site as often as in the office.
              </h2>
              <p className="mt-5 text-[#0A2540]/70 leading-relaxed">
                Er. Rakesh Choure brings over a decade of civil engineering
                field experience — overseeing every major pour, BOQ and
                handover personally. That accountability is what keeps our
                projects delivered on time, every time.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-5">
                {[
                  { icon: Award, label: "Civil Engineer, B.E." },
                  { icon: Briefcase, label: "12+ Years Experience" },
                  { icon: Building, label: "50+ Projects Delivered" },
                  { icon: MapPin, label: "4 States Served" },
                ].map((x) => (
                  <div key={x.label} className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-[#F8FAFC] flex items-center justify-center">
                      <x.icon className="h-4 w-4 text-[#FF6B1A]" />
                    </div>
                    <span className="text-sm font-semibold text-[#0A2540]">
                      {x.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </div>
  );
}
