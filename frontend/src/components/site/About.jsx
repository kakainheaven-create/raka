import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site-data";

const HIGHLIGHTS = [
  "Experienced civil engineering leadership",
  "Government & private project execution",
  "Multi-city project experience (Nagpur, Goa, Nanded)",
  "Quality-first approach with IS-grade materials",
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzc3NjkyOTg2fDA&ixlib=rb-4.1.0&q=85"
                alt="Construction site"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden md:block absolute -bottom-12 -right-6 w-60 h-72 overflow-hidden border-8 border-white shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1706581324170-d847716c4512?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwyfHxlbmdpbmVlcnMlMjBjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDB8fHx8MTc3NzY5Mjk5M3ww&ixlib=rb-4.1.0&q=85"
                alt="Engineers"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden md:flex absolute -top-6 -left-6 bg-[#FF6B1A] text-white px-6 py-5 flex-col">
              <div className="font-display font-black text-4xl leading-none">
                12+
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] mt-1">
                Years · Proven
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                About {SITE.name}
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl text-[#0A2540] leading-tight">
              An engineer-led infrastructure firm building India's next
              generation of roads and real estate.
            </h2>
            <p className="mt-6 text-[#0A2540]/70 leading-relaxed text-base md:text-lg">
              Shivay Construction is a professional construction and
              infrastructure company headquartered in Chhindwara, Madhya
              Pradesh. Founded by <strong>{SITE.owner}</strong>, we specialize
              in CC roads, highways, civil construction, real estate
              development and heavy-machinery rentals – delivering work with
              the precision and accountability of a top-tier infrastructure
              partner.
            </p>

            <ul className="mt-8 space-y-3">
              {HIGHLIGHTS.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-[#0A2540]"
                  data-testid={`about-highlight-${h.slice(0, 12).replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <CheckCircle2 className="h-5 w-5 text-[#FF6B1A] mt-0.5 shrink-0" />
                  <span className="font-medium">{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-5 pt-6 border-t border-black/10">
              <div className="h-14 w-14 bg-[#0A2540] text-white flex items-center justify-center font-display font-black text-lg">
                RC
              </div>
              <div>
                <div className="font-display font-bold text-[#0A2540]">
                  {SITE.owner}
                </div>
                <div className="text-sm text-[#0A2540]/60">{SITE.role}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
