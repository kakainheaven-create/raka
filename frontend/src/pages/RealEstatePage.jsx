import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Home, CheckCircle2, Send, Loader2, MapPin, IndianRupee } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const PROPERTIES = [
  {
    id: "plot-chhindwara",
    title: "Premium Plot · Chhindwara",
    location: "Chhindwara, MP",
    price: "On request",
    tag: "For Sale",
    specs: ["2400 sq.ft.", "Corner plot", "Clear title"],
    image:
      "https://images.pexels.com/photos/9514329/pexels-photo-9514329.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "house-package",
    title: "Ready-to-move 3BHK House",
    location: "Chhindwara, MP",
    price: "On request",
    tag: "Turnkey",
    specs: ["3BHK · 1800 sq.ft.", "Premium finish", "Civil + Interior"],
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "commercial-shop",
    title: "Commercial Shop Space",
    location: "Nagpur, MH",
    price: "On request",
    tag: "For Sale",
    specs: ["Ground floor", "Main road facing", "450 sq.ft."],
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
  },
];

const PACKAGES = [
  {
    name: "Essential",
    tag: "Foundation + Structure",
    features: [
      "RCC foundation & structural work",
      "Brickwork, plaster, basic plumbing",
      "Electrical conduiting",
      "Site supervision",
    ],
  },
  {
    name: "Premium",
    tag: "Fully Finished Home",
    features: [
      "Everything in Essential",
      "Flooring, tiles, paint",
      "Modular kitchen base",
      "Bathroom fit-out + fittings",
    ],
    highlight: true,
  },
  {
    name: "Luxury",
    tag: "Turnkey + Interiors",
    features: [
      "Everything in Premium",
      "Designer interiors",
      "Imported finishes",
      "Furniture + false ceiling",
    ],
  },
];

const INTERESTS = [
  "Buy Plot",
  "Buy Ready House",
  "Sell Property",
  "House Construction",
  "Investment Consultation",
  "Other",
];

export default function RealEstatePage() {
  const [form, setForm] = useState({
    name: "", phone: "", interest: "", budget: "", location: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.interest) {
      toast.error("Please fill name, phone and interest");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/real-estate-inquiries`, form);
      toast.success("Thanks! Our property consultant will call you back.");
      setForm({ name: "", phone: "", interest: "", budget: "", location: "", message: "" });
    } catch {
      toast.error("Could not send. Please WhatsApp us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="real-estate-page">
      <PageHeader
        eyebrow="Real Estate · Builder"
        title="Buy. Sell. Build. With one trusted builder."
        subtitle="Plots, ready-to-move homes, turnkey construction packages and investment consulting — across Chhindwara & nearby cities."
        bgImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Listings */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Properties Available
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#0A2540]">
              Currently listed.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROPERTIES.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                data-testid={`property-${p.id}`}
                className="bg-white border border-black/5 overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                  <span className="absolute top-4 left-4 bg-[#FF6B1A] text-white text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1.5">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-[#0A2540]">{p.title}</h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-[#0A2540]/60">
                    <MapPin className="h-4 w-4 text-[#FF6B1A]" /> {p.location}
                  </div>
                  <ul className="mt-4 space-y-1 text-sm text-[#0A2540]/70">
                    {p.specs.map((s) => (<li key={s} className="flex gap-2"><span className="h-1.5 w-1.5 bg-[#FF6B1A] mt-2" />{s}</li>))}
                  </ul>
                  <div className="mt-5 pt-5 border-t border-black/10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-display font-bold text-[#FF6B1A]">
                      <IndianRupee className="h-4 w-4" /> {p.price}
                    </span>
                    <a
                      href="#real-estate-form"
                      className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#0A2540] hover:text-[#FF6B1A]"
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Construction packages */}
      <section className="py-20 md:py-28 bg-[#F8FAFC] text-[#0A2540]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                House Construction Packages
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#0A2540]">
              Build your home. Three clear tiers.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                data-testid={`package-${pkg.name.toLowerCase()}`}
                className={`relative p-8 md:p-10 border transition-all ${
                  pkg.highlight
                    ? "border-[#FF6B1A] bg-white shadow-2xl"
                    : "border-black/10 bg-white hover:border-[#FF6B1A]/50"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 bg-[#FF6B1A] text-white text-[10px] font-bold uppercase tracking-[0.22em] px-3 py-1.5">
                    Popular
                  </div>
                )}
                <Home className="h-6 w-6 text-[#FF6B1A]" />
                <h3 className="mt-4 font-display font-bold text-2xl text-[#0A2540]">{pkg.name}</h3>
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#0A2540]/55 mt-1 font-semibold">
                  {pkg.tag}
                </div>
                <ul className="mt-6 space-y-2.5">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#0A2540]/80">
                      <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="real-estate-form" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Property Inquiry
              </div>
              <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl text-[#0A2540]">
                Let's find or build your next property.
              </h2>
            </div>
            <form
              onSubmit={onSubmit}
              data-testid="real-estate-form-el"
              className="bg-[#0A2540] text-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Name *</label>
                <Input data-testid="re-name" value={form.name} onChange={update("name")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Phone *</label>
                <Input data-testid="re-phone" value={form.phone} onChange={update("phone")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Interest *</label>
                <Select value={form.interest} onValueChange={(v) => setForm((f) => ({ ...f, interest: v }))}>
                  <SelectTrigger data-testid="re-interest" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                    <SelectValue placeholder="What are you looking for?" />
                  </SelectTrigger>
                  <SelectContent>{INTERESTS.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Budget (optional)</label>
                <Input data-testid="re-budget" value={form.budget} onChange={update("budget")} placeholder="e.g. ₹25L - ₹40L" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Preferred Location</label>
                <Input data-testid="re-location" value={form.location} onChange={update("location")} placeholder="City / area" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Message</label>
                <Textarea data-testid="re-message" value={form.message} onChange={update("message")} rows={3} className="mt-2 rounded-none bg-white/5 border-white/15 text-white focus-visible:ring-[#FF6B1A]" />
              </div>
              <Button type="submit" disabled={loading} data-testid="re-submit-btn" className="md:col-span-2 rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-13 text-base">
                {loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending...</>) : (<><Send className="mr-2 h-4 w-4" />Send Inquiry</>)}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
