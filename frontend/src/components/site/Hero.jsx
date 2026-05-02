import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, STATS } from "@/lib/site-data";

const HERO_BG =
  "https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxoaWdod2F5JTIwY29uc3RydWN0aW9uJTIwc3Vuc2V0fGVufDB8fHx8MTc3NzY5Mjk4Nnww&ixlib=rb-4.1.0&q=85";

export default function Hero() {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#051322] text-white"
    >
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Highway construction"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051322] via-[#0A2540]/85 to-[#0A2540]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051322] via-transparent to-transparent" />
      </div>

      {/* Decorative vertical labels */}
      <div className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[11px] tracking-[0.4em] text-white/40 font-medium">
        EST · 2012 · CHHINDWARA · MP
      </div>
      <div className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] tracking-[0.4em] text-[#FF6B1A]/80 font-medium">
        CIVIL / HIGHWAY / REAL ESTATE
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6 md:px-10 pb-24 pt-32 md:pt-40 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-[#FF6B1A]" />
          <span className="text-xs md:text-sm uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
            Infrastructure · Civil · Real Estate
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          data-testid="hero-heading"
          className="font-display font-black tracking-tight text-4xl sm:text-5xl lg:text-7xl xl:text-8xl leading-[0.95] max-w-5xl"
        >
          Building Roads.
          <br />
          <span className="text-[#FF6B1A]">Building Trust.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed"
        >
          Expert in CC Roads, Highways & Real Estate Development. An
          engineer-led construction firm from Chhindwara, executing government
          & private infrastructure with uncompromising quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link to="/quotation">
            <Button
              data-testid="hero-get-quote-btn"
              className="group rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-12 md:h-14 px-7 text-sm md:text-base"
            >
              Get Quote
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/career">
            <Button
              data-testid="hero-hire-us-btn"
              variant="outline"
              className="rounded-none bg-transparent border-white/30 text-white hover:bg-white hover:text-[#0A2540] h-12 md:h-14 px-7 text-sm md:text-base font-semibold"
            >
              <Briefcase className="mr-2 h-4 w-4" />
              Hire Us
            </Button>
          </Link>
          <Link
            to="/contact"
            data-testid="hero-contact-now-btn"
            className="inline-flex items-center gap-2 h-12 md:h-14 px-2 text-white/85 hover:text-[#FF6B1A] text-sm md:text-base font-semibold"
          >
            <Phone className="h-4 w-4" />
            Contact Now · {SITE.phone}
          </Link>
        </motion.div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        data-testid="hero-stats-strip"
        className="relative border-t border-white/10 bg-[#0A2540]/70 backdrop-blur-xl"
      >
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 md:py-8 ${
                i !== 0 ? "md:border-l border-white/10" : ""
              } ${i % 2 === 1 ? "border-l border-white/10 md:border-l" : ""}`}
            >
              <div className="font-display font-bold text-3xl md:text-5xl text-white">
                {s.value}
              </div>
              <div className="mt-1 text-[11px] md:text-xs uppercase tracking-[0.22em] text-white/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
