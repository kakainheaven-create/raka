import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";

const CATEGORIES = ["All", "Construction Tips", "Road Projects", "Real Estate Advice", "Machinery Guide"];

const POSTS = [
  {
    id: "cc-road-quality",
    title: "How we ensure CC Road lasts 20+ years",
    category: "Road Projects",
    excerpt: "From grade of cement to proper curing, here's the real checklist site engineers should follow on every CC road pour.",
    author: "Er. Rakesh Choure",
    date: "12 Feb 2026",
    image: "https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  },
  {
    id: "choose-right-plot",
    title: "5 things to check before buying a plot in Chhindwara",
    category: "Real Estate Advice",
    excerpt: "Clear title, zoning, access road, water table and legal dues — the buyer's checklist that saves lakhs.",
    author: "Shivay Team",
    date: "04 Feb 2026",
    image: "https://images.pexels.com/photos/9514329/pexels-photo-9514329.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "jcb-daily-checks",
    title: "Daily checks every JCB operator must do",
    category: "Machinery Guide",
    excerpt: "Engine oil, hydraulic lines, bucket pins and safety gear — the 10-minute morning drill that prevents downtime.",
    author: "Site Foreman Desk",
    date: "28 Jan 2026",
    image: "https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  },
  {
    id: "rcc-mix-ratio",
    title: "M20 vs M25: which mix for your home?",
    category: "Construction Tips",
    excerpt: "A practical guide to concrete mix design for residential construction — and where engineers commonly overspend.",
    author: "Er. Rakesh Choure",
    date: "18 Jan 2026",
    image: "https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  },
  {
    id: "highway-subcontract",
    title: "Working as a subcontractor on highway projects",
    category: "Road Projects",
    excerpt: "What large infra companies actually look for when empanelling subcontractors — BOQ discipline, safety and timelines.",
    author: "Shivay Team",
    date: "10 Jan 2026",
    image: "https://images.unsplash.com/photo-1633286715930-804b9dddf462?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  },
  {
    id: "turnkey-home",
    title: "Turnkey vs self-build home construction",
    category: "Construction Tips",
    excerpt: "Cost, timeline and quality trade-offs — when to pick a turnkey package vs managing contractors yourself.",
    author: "Shivay Team",
    date: "02 Jan 2026",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? POSTS : POSTS.filter((p) => p.category === active);

  return (
    <div data-testid="blog-page">
      <PageHeader
        eyebrow="Insights"
        title="Construction tips, road projects & real-estate wisdom."
        subtitle="Notes from our engineers, site foremen and project desk — written for owners, operators and fellow contractors."
        bgImage="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-16 md:py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                data-testid={`blog-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                className={`px-4 py-2 text-[12px] uppercase tracking-[0.18em] font-semibold transition-colors ${
                  active === c
                    ? "bg-[#0A2540] text-white"
                    : "bg-white border border-black/10 text-[#0A2540] hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                data-testid={`blog-post-${p.id}`}
                className="group bg-white border border-black/5 overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-[#FF6B1A] text-white text-[10px] font-bold uppercase tracking-[0.22em] px-2.5 py-1">
                    {p.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-lg md:text-xl text-[#0A2540] leading-snug group-hover:text-[#FF6B1A] transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#0A2540]/70 leading-relaxed line-clamp-3">
                    {p.excerpt}
                  </p>
                  <div className="mt-5 pt-5 border-t border-black/10 flex items-center justify-between text-xs text-[#0A2540]/60">
                    <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" />{p.author}</span>
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{p.date}</span>
                  </div>
                  <button className="mt-5 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.22em] font-bold text-[#FF6B1A]">
                    Read More <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#0A2540]/60">
              No posts in this category yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
