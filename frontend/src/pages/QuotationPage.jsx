import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MessageCircle, Send, Loader2, CheckCircle2, FileText } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { PROJECT_TYPES, WHATSAPP_LINK } from "@/lib/site-data";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BUDGETS = ["Under ₹5L", "₹5L – ₹15L", "₹15L – ₹50L", "₹50L – ₹1Cr", "₹1Cr+", "Not decided"];

export default function QuotationPage() {
  const [form, setForm] = useState({
    name: "", phone: "", project_type: "", budget: "", location: "", details: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.project_type) {
      toast.error("Please fill name, phone and project type");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/quotations`, form);
      setSubmitted(true);
      toast.success("Quotation request received!", {
        description: "Estimated quote will be shared on WhatsApp shortly.",
      });
    } catch {
      toast.error("Could not send. Please WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="quotation-page">
      <PageHeader
        eyebrow="Quotation System"
        title="Get an estimated quote — right in your WhatsApp."
        subtitle="Share a few project details. Our engineer will send an estimated quotation on your WhatsApp within hours."
        bgImage="https://images.unsplash.com/photo-1702228194672-146175b6a243?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Info side */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-[#FF6B1A]" />
                <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                  How it works
                </span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0A2540] leading-tight">
                Quick, transparent, no hidden costs.
              </h2>
              <ol className="mt-8 space-y-6">
                {[
                  { t: "Share your project details", d: "Fill the form with project type, location, rough budget and scope." },
                  { t: "Engineer reviews", d: "Our civil engineer reviews scope, BOQ basics, and site context." },
                  { t: "Quote on WhatsApp", d: "You receive an estimated quotation on WhatsApp — usually within 24 hours." },
                  { t: "Site visit & final BOQ", d: "If you proceed, we visit the site and share a final itemised BOQ + contract." },
                ].map((s, i) => (
                  <li key={s.t} className="flex items-start gap-4" data-testid={`quote-step-${i}`}>
                    <div className="h-10 w-10 bg-[#FF6B1A] text-white flex items-center justify-center font-display font-black shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-display font-bold text-[#0A2540]">{s.t}</div>
                      <p className="text-sm text-[#0A2540]/70 mt-1 leading-relaxed">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              {!submitted ? (
                <form onSubmit={onSubmit} data-testid="quotation-form"
                  className="bg-[#0A2540] text-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Name *</label>
                    <Input data-testid="quote-name" value={form.name} onChange={update("name")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Phone (WhatsApp) *</label>
                    <Input data-testid="quote-phone" value={form.phone} onChange={update("phone")} placeholder="+91 ..." className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Project Type *</label>
                    <Select value={form.project_type} onValueChange={(v) => setForm((f) => ({ ...f, project_type: v }))}>
                      <SelectTrigger data-testid="quote-project-type" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {PROJECT_TYPES.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Budget</label>
                    <Select value={form.budget} onValueChange={(v) => setForm((f) => ({ ...f, budget: v }))}>
                      <SelectTrigger data-testid="quote-budget" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                        <SelectValue placeholder="Approx" />
                      </SelectTrigger>
                      <SelectContent>
                        {BUDGETS.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Project Location</label>
                    <Input data-testid="quote-location" value={form.location} onChange={update("location")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Project Details</label>
                    <Textarea data-testid="quote-details" value={form.details} onChange={update("details")} rows={5} placeholder="Size, timeline, special requirements..." className="mt-2 rounded-none bg-white/5 border-white/15 text-white focus-visible:ring-[#FF6B1A]" />
                  </div>
                  <Button type="submit" disabled={loading} data-testid="quote-submit-btn"
                    className="md:col-span-2 rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-13 text-base">
                    {loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting...</>) : (<><Send className="mr-2 h-4 w-4" />Request Estimated Quote</>)}
                  </Button>
                  <p className="md:col-span-2 text-xs text-white/50">
                    <FileText className="inline h-3 w-3 mr-1" />
                    By submitting you accept our Quotation Policy. Estimated quotations are indicative and subject to site verification.
                  </p>
                </form>
              ) : (
                <div data-testid="quote-success" className="bg-[#0A2540] text-white p-10 md:p-14 text-center">
                  <div className="inline-flex h-20 w-20 items-center justify-center bg-[#FF6B1A] mb-6">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="font-display font-bold text-3xl md:text-4xl">Request received</h3>
                  <p className="mt-4 text-white/70 max-w-md mx-auto leading-relaxed">
                    Estimated quotation will be shared on your WhatsApp
                    within a few hours. For anything urgent, message us directly.
                  </p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-testid="quote-whatsapp-btn"
                    className="mt-8 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold h-12 px-6 transition-colors">
                    <MessageCircle className="h-4 w-4" /> Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
