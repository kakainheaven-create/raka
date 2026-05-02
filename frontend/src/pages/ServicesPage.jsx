import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { SERVICES } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      <PageHeader
        eyebrow="What We Build"
        title="Five verticals. One standard: infrastructure-grade quality."
        subtitle="From CC roads and highways to civil work, real estate, machinery rentals and subcontracting — a full-stack construction partner."
        bgImage="https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10 space-y-20 md:space-y-28">
          {SERVICES.map((s, i) => {
            const Icon = Icons[s.icon] || Icons.HardHat;
            const reverse = i % 2 === 1;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                data-testid={`service-detail-${s.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0A2540]">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-5 left-5 h-12 w-12 bg-[#FF6B1A] flex items-center justify-center">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="absolute bottom-5 left-5 bg-white px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#0A2540]">
                      Service · {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <div className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A] mb-3">
                    Service {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl text-[#0A2540] leading-tight">
                    {s.title}
                  </h2>
                  <p className="mt-5 text-[#0A2540]/70 leading-relaxed text-base md:text-lg">
                    {s.blurb}
                  </p>
                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-start gap-2.5 text-[#0A2540]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                        <span className="text-sm font-medium">{it}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link to="/contact">
                      <Button
                        data-testid={`service-quote-btn-${s.id}`}
                        className="rounded-none bg-[#0A2540] hover:bg-[#FF6B1A] text-white font-semibold h-12 px-6"
                      >
                        Request Quote
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA band */}
      <section className="py-16 md:py-20 bg-[#0A2540] text-white">
        <div className="container mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-bold text-2xl md:text-4xl leading-tight">
              Have a site? Let's engineer it.
            </h3>
            <p className="mt-2 text-white/60">
              Site visits, BOQs and free first-call consultation.
            </p>
          </div>
          <Link to="/contact">
            <Button
              data-testid="services-cta-btn"
              className="rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-12 px-7"
            >
              Get a Free Site Visit
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
