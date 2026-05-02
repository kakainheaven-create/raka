import { Link } from "react-router-dom";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";

export default function PolicyLayout({ title, eyebrow, updated, intro, sections }) {
  return (
    <div data-testid={`policy-${title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}>
      <PageHeader
        eyebrow={eyebrow || "Legal"}
        title={title}
        subtitle={intro}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 bg-[#F8FAFC] border border-black/5 p-6">
              <div className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#FF6B1A] mb-3">
                Sections
              </div>
              <ul className="space-y-2">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a
                      href={`#section-${i}`}
                      className="text-sm text-[#0A2540]/80 hover:text-[#FF6B1A] transition-colors flex items-start gap-2"
                    >
                      <span className="text-[#FF6B1A] font-bold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
              {updated && (
                <div className="mt-6 pt-6 border-t border-black/10 text-xs text-[#0A2540]/60">
                  Last updated: <strong>{updated}</strong>
                </div>
              )}
              <Link to="/contact">
                <Button className="mt-5 w-full rounded-none bg-[#0A2540] hover:bg-[#FF6B1A] text-white font-semibold text-sm h-11">
                  Questions? Contact Us
                </Button>
              </Link>
            </div>
          </aside>

          {/* Body */}
          <article className="lg:col-span-9 prose prose-slate max-w-none">
            {sections.map((s, i) => (
              <section
                key={s.heading}
                id={`section-${i}`}
                className="mb-10 scroll-mt-28"
              >
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-display font-black text-3xl text-[#FF6B1A]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-[#0A2540] leading-tight m-0">
                    {s.heading}
                  </h2>
                </div>
                {Array.isArray(s.body) ? (
                  <ul className="space-y-2 text-[#0A2540]/80 leading-relaxed text-[15px] pl-5">
                    {s.body.map((b, k) => (
                      <li key={k} className="list-disc">
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[#0A2540]/80 leading-relaxed text-[15px] whitespace-pre-line">
                    {s.body}
                  </p>
                )}
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
