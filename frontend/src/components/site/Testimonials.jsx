import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site-data";

export default function Testimonials() {
  return (
    <section
      data-testid="testimonials-section"
      className="py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#FF6B1A]" />
            <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
              Voices of Clients
            </span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
            Trusted by contractors,
            <br />
            builders and homeowners.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              data-testid={`testimonial-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="relative p-8 md:p-10 bg-[#F8FAFC] border border-black/5 hover:border-[#FF6B1A]/40 hover:shadow-xl transition-all duration-500"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-[#FF6B1A]/20" />
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, k) => (
                  <Star
                    key={k}
                    className="h-4 w-4 fill-[#FF6B1A] text-[#FF6B1A]"
                  />
                ))}
              </div>
              <blockquote className="text-[#0A2540] leading-relaxed text-base md:text-lg font-medium">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-black/10">
                <div className="font-display font-bold text-[#0A2540]">
                  {t.name}
                </div>
                <div className="text-sm text-[#0A2540]/60 mt-0.5">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
