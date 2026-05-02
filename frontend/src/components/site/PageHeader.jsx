import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ eyebrow, title, subtitle, breadcrumb, bgImage }) {
  return (
    <section
      data-testid="page-header"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0A2540] text-white overflow-hidden"
    >
      {bgImage && (
        <div className="absolute inset-0">
          <img src={bgImage} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/85 to-[#0A2540]/55" />
        </div>
      )}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="container mx-auto px-6 md:px-10 relative">
        <div className="flex items-center gap-2 text-xs font-medium text-white/55 mb-6">
          <Link to="/" className="hover:text-[#FF6B1A]" data-testid="breadcrumb-home">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white">{breadcrumb || title}</span>
        </div>
        {eyebrow && (
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-[#FF6B1A]" />
            <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
              {eyebrow}
            </span>
          </div>
        )}
        <h1 className="font-display font-black tracking-tight text-4xl md:text-5xl lg:text-6xl leading-[1.02] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-base md:text-lg text-white/70 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
