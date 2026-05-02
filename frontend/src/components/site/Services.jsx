import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-20 md:py-32 bg-[#F8FAFC] text-[#0A2540] overflow-hidden"
    >
      {/* subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #0A2540 1px, transparent 1px), linear-gradient(to bottom, #0A2540 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="container mx-auto px-6 md:px-10 relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                What we do
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
              Five verticals. One standard:
              <br />
              <span className="text-[#FF6B1A]">infrastructure-grade quality.</span>
            </h2>
          </div>
          <p className="text-[#0A2540]/65 max-w-md text-base leading-relaxed">
            From CC roads and highways to commercial civil work, property
            development, machinery rentals and subcontracting – everything you
            need to build, move and maintain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = Icons[s.icon] || Icons.HardHat;
            const featured = i === 0;
            return (
              <motion.div
                key={s.id}
                data-testid={`service-card-${s.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={`group relative overflow-hidden border border-black/5 bg-white hover:border-[#FF6B1A]/50 hover:shadow-xl transition-all duration-300 ${
                  featured ? "md:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative ${featured ? "h-64 lg:h-80" : "h-44"} overflow-hidden bg-[#0A2540]`}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 h-11 w-11 bg-[#FF6B1A] flex items-center justify-center">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>

                <div className="p-6 md:p-7">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-[#0A2540] leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#0A2540]/65 leading-relaxed">
                    {s.blurb}
                  </p>
                  <ul className="mt-5 space-y-1.5">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-center gap-2 text-[13px] text-[#0A2540]/80"
                      >
                        <span className="h-1.5 w-1.5 bg-[#FF6B1A]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between pt-5 border-t border-black/10">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#0A2540]/55 font-semibold">
                      Service · {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-[#FF6B1A] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
