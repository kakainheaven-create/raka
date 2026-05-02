import PageHeader from "@/components/site/PageHeader";
import Projects from "@/components/site/Projects";
import { MapPin, Calendar, Building2 } from "lucide-react";
import { PROJECTS } from "@/lib/site-data";
import { motion } from "framer-motion";

export default function ProjectsPage() {
  const completed = PROJECTS.filter((p) => p.status === "Completed").length;
  const ongoing = PROJECTS.filter((p) => p.status === "Ongoing").length;

  return (
    <div data-testid="projects-page">
      <PageHeader
        eyebrow="Portfolio"
        title="Projects delivered across Maharashtra, Goa & MP."
        subtitle="A snapshot of recent infrastructure, road and real-estate projects executed by our engineering team."
        bgImage="https://images.unsplash.com/photo-1706633783585-c4d97777c7a8?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      {/* Summary strip */}
      <section className="bg-[#0A2540] text-white">
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-3 border-t border-b border-white/10">
          {[
            { label: "Completed", value: completed, icon: Building2 },
            { label: "Ongoing", value: ongoing, icon: Calendar },
            { label: "States", value: 3, icon: MapPin },
          ].map((x, i) => (
            <div
              key={x.label}
              className={`py-8 flex items-center gap-4 ${i !== 0 ? "border-l border-white/10" : ""}`}
            >
              <div className="h-11 w-11 bg-[#FF6B1A] hidden md:flex items-center justify-center">
                <x.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-3xl md:text-5xl">
                  {x.value}
                </div>
                <div className="mt-1 text-[11px] md:text-xs uppercase tracking-[0.22em] text-white/60">
                  {x.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Projects />

      {/* Project detail cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10 space-y-10">
          {PROJECTS.map((p, i) => {
            const isOngoing = p.status === "Ongoing";
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                data-testid={`project-detail-${p.id}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-t border-black/10 pt-10"
              >
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${
                          isOngoing
                            ? "bg-[#FF6B1A] text-white"
                            : "bg-emerald-500 text-white"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-7">
                  <div className="font-display font-black text-5xl md:text-7xl text-[#0A2540]/10">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-2 font-display font-bold text-2xl md:text-4xl text-[#0A2540] leading-tight">
                    {p.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#0A2540]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#FF6B1A]" />
                      {p.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#FF6B1A]" />
                      {p.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-4 w-4 text-[#FF6B1A]" />
                      {p.type}
                    </span>
                  </div>
                  <p className="mt-5 text-[#0A2540]/70 leading-relaxed">
                    Delivered under strict timelines with full engineering
                    supervision, IS-grade materials and transparent billing.
                    Project scope included planning, execution, QC and final
                    handover with as-built documentation.
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
