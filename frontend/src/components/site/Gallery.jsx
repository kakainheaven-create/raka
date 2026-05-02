import { motion } from "framer-motion";
import { GALLERY } from "@/lib/site-data";

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="py-20 md:py-32 bg-[#F8FAFC]"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#FF6B1A]" />
            <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
              On-Site Gallery
            </span>
          </div>
          <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
            Machines, roads & sites — in motion.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-3 md:gap-4">
          {GALLERY.map((src, i) => {
            const span =
              i === 0
                ? "col-span-2 row-span-2 aspect-square"
                : i === 3
                ? "col-span-2 aspect-[2/1]"
                : "aspect-square";
            return (
              <motion.div
                key={src}
                data-testid={`gallery-image-${i}`}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`group relative overflow-hidden bg-[#0A2540] ${span}`}
              >
                <img
                  src={src}
                  alt={`Shivay Construction site ${i + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
