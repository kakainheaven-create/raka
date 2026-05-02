import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { WHY_US } from "@/lib/site-data";

export default function WhyChooseUs() {
  return (
    <section
      data-testid="why-choose-us-section"
      className="relative py-20 md:py-32 bg-white overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#FF6B1A]/8 blur-3xl"
      />
      <div className="container mx-auto px-6 md:px-10 relative">
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#FF6B1A]" />
            <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
              Why Choose Us
            </span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
            The reasons contractors, builders & PWD teams keep calling us back.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 border border-black/10">
          {WHY_US.map((w, i) => {
            const Icon = Icons[w.icon] || Icons.ShieldCheck;
            return (
              <motion.div
                key={w.title}
                data-testid={`why-us-item-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group bg-white p-8 md:p-10 hover:bg-[#F8FAFC] transition-colors duration-300"
              >
                <div className="h-12 w-12 flex items-center justify-center border border-[#FF6B1A]/40 text-[#FF6B1A] group-hover:bg-[#FF6B1A] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-display font-bold text-xl text-[#0A2540]">
                  {w.title}
                </h3>
                <p className="mt-3 text-sm text-[#0A2540]/65 leading-relaxed">
                  {w.desc}
                </p>
                <div className="mt-6 text-[11px] tracking-[0.25em] text-[#0A2540]/40 font-semibold">
                  · {String(i + 1).padStart(2, "0")} /
                  {String(WHY_US.length).padStart(2, "0")}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
