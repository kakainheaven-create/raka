import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { PROJECTS } from "@/lib/site-data";

export default function Projects() {
  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="relative py-20 md:py-32 bg-[#F8FAFC]"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Selected Projects
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
              Delivered across states.
              <br />
              Trusted by clients.
            </h2>
          </div>
          <p className="text-[#0A2540]/60 max-w-md text-base leading-relaxed">
            A snapshot of recent infrastructure & road projects executed by our
            engineering team across Maharashtra, Goa and MP.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => {
            const isOngoing = p.status === "Ongoing";
            return (
              <motion.article
                key={p.id}
                data-testid={`project-card-${p.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group bg-white border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${
                        isOngoing
                          ? "bg-[#FF6B1A] text-white"
                          : "bg-emerald-500 text-white"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-white ${
                          isOngoing ? "animate-pulse" : ""
                        }`}
                      />
                      {p.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A2540]">
                    {p.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-[#0A2540] leading-snug">
                    {p.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between text-sm text-[#0A2540]/60">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#FF6B1A]" />
                      {p.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#FF6B1A]" />
                      {p.year}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
