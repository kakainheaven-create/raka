import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Truck, CheckCircle2, Clock, MapPin, Send, Loader2, Wrench } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const MACHINES = [
  {
    id: "jcb",
    name: "JCB Excavator",
    specs: ["3CX Backhoe", "Operator included", "Diesel provided on site"],
    rate: "On request",
    image:
      "https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&w=900&q=80",
  },
  {
    id: "mixer",
    name: "Concrete Mixer Machine",
    specs: ["10/7 drum size", "Diesel engine", "With operator"],
    rate: "On request",
    image:
      "https://images.pexels.com/photos/9500335/pexels-photo-9500335.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    id: "scraper",
    name: "Road Scraper",
    specs: ["Surface leveling", "Heavy duty", "With operator"],
    rate: "On request",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "road-equipment",
    name: "Road Construction Equipment",
    specs: ["Rollers, cutters, compactors", "As per site need", "Operator optional"],
    rate: "On request",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
  },
];

const MACHINE_OPTIONS = [
  "JCB on Rent",
  "Concrete Mixer",
  "Road Scraper",
  "Roller / Compactor",
  "Core Cutter",
  "Other",
];

const DURATIONS = ["Hourly", "Daily", "Weekly", "Monthly", "Project Duration"];

export default function MachineryRentalPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    machine: "",
    duration: "",
    location: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.machine || !form.duration || !form.location) {
      toast.error("Please fill all required fields");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/rental-inquiries`, form);
      toast.success("Rental inquiry sent!", {
        description: "We'll confirm availability & rates within hours.",
      });
      setForm({ name: "", phone: "", machine: "", duration: "", location: "", notes: "" });
    } catch {
      toast.error("Could not send. Please WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="machinery-rental-page">
      <PageHeader
        eyebrow="Machinery on Rent"
        title="JCBs, mixers & road equipment — ready to deploy."
        subtitle="Fully maintained fleet with trained operators. Hourly, daily, weekly or project-based contracts across MP & Maharashtra."
        bgImage="https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      {/* Machine cards */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MACHINES.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                data-testid={`machine-card-${m.id}`}
                className="group bg-white border border-black/5 overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="relative h-56 overflow-hidden bg-[#0A2540]">
                  <img
                    src={m.image}
                    alt={m.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 h-11 w-11 bg-[#FF6B1A] flex items-center justify-center">
                    <Truck className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0A2540]">
                    Available
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <h3 className="font-display font-bold text-xl md:text-2xl text-[#0A2540]">
                    {m.name}
                  </h3>
                  <ul className="mt-4 space-y-1.5 text-sm text-[#0A2540]/70">
                    {m.specs.map((sp) => (
                      <li key={sp} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5 shrink-0" />
                        {sp}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-5 border-t border-black/10 flex items-center justify-between">
                    <div className="text-xs text-[#0A2540]/55 uppercase tracking-[0.22em] font-semibold">
                      Rental Rate
                    </div>
                    <div className="font-display font-bold text-[#FF6B1A]">
                      {m.rate}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="py-16 bg-[#0A2540] text-white">
        <div className="container mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Wrench, label: "Fully Maintained Fleet" },
            { icon: Clock, label: "Same-day Deployment" },
            { icon: MapPin, label: "Across MP & Maharashtra" },
            { icon: CheckCircle2, label: "Trained Operators" },
          ].map((b) => (
            <div key={b.label} className="flex items-start gap-3">
              <div className="h-11 w-11 bg-[#FF6B1A] flex items-center justify-center shrink-0">
                <b.icon className="h-5 w-5" />
              </div>
              <div className="font-display font-semibold text-sm md:text-base leading-tight">
                {b.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry form */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Rental Inquiry
              </div>
              <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl text-[#0A2540]">
                Need a machine on site?
              </h2>
            </div>
            <form
              onSubmit={onSubmit}
              data-testid="rental-form"
              className="bg-[#0A2540] text-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Name *</label>
                <Input data-testid="rental-name" value={form.name} onChange={update("name")} placeholder="Your name"
                  className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Phone *</label>
                <Input data-testid="rental-phone" value={form.phone} onChange={update("phone")} placeholder="+91 ..."
                  className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Machine *</label>
                <Select value={form.machine} onValueChange={(v) => setForm((f) => ({ ...f, machine: v }))}>
                  <SelectTrigger data-testid="rental-machine" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                    <SelectValue placeholder="Select machine" />
                  </SelectTrigger>
                  <SelectContent>
                    {MACHINE_OPTIONS.map((m) => (<SelectItem key={m} value={m}>{m}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Duration *</label>
                <Select value={form.duration} onValueChange={(v) => setForm((f) => ({ ...f, duration: v }))}>
                  <SelectTrigger data-testid="rental-duration" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                    <SelectValue placeholder="How long?" />
                  </SelectTrigger>
                  <SelectContent>
                    {DURATIONS.map((m) => (<SelectItem key={m} value={m}>{m}</SelectItem>))}
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Site Location *</label>
                <Input data-testid="rental-location" value={form.location} onChange={update("location")} placeholder="City / site address"
                  className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 h-12 focus-visible:ring-[#FF6B1A]" />
              </div>
              <div className="md:col-span-2">
                <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Additional Notes</label>
                <Textarea data-testid="rental-notes" value={form.notes} onChange={update("notes")} rows={3}
                  className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 focus-visible:ring-[#FF6B1A]" />
              </div>
              <Button type="submit" disabled={loading} data-testid="rental-submit-btn"
                className="md:col-span-2 rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-13 text-base">
                {loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending...</>) : (<><Send className="mr-2 h-4 w-4" />Send Rental Inquiry</>)}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
