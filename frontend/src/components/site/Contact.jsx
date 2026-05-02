import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Mail, MessageCircle, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SITE, TEL_LINK, WHATSAPP_LINK, PROJECT_TYPES } from "@/lib/site-data";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    project_type: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.project_type) {
      toast.error("Please fill in your name, phone and project type");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 7) {
      toast.error("Please enter a valid phone number");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, form);
      toast.success("Thanks! We'll call you back within 24 hours.", {
        description: "Your inquiry has been received by our team.",
      });
      setForm({ name: "", phone: "", project_type: "", message: "" });
    } catch (err) {
      toast.error("Could not send. Try WhatsApp or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Get In Touch
              </span>
            </div>
            <h2 className="font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0A2540]">
              Start your project with an engineer who answers the phone.
            </h2>
            <p className="mt-5 text-[#0A2540]/70 leading-relaxed">
              Share a few details and our team will revert within 24 hours
              with a site visit plan or a quote.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href={TEL_LINK}
                data-testid="contact-phone-link"
                className="flex items-start gap-4 p-4 bg-[#F8FAFC] border border-black/5 hover:border-[#FF6B1A] transition-colors"
              >
                <div className="h-11 w-11 bg-[#0A2540] text-white flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#0A2540]/50 font-semibold">
                    Call / WhatsApp
                  </div>
                  <div className="font-display font-bold text-[#0A2540] text-lg">
                    {SITE.phone}
                  </div>
                </div>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                data-testid="contact-email-link"
                className="flex items-start gap-4 p-4 bg-[#F8FAFC] border border-black/5 hover:border-[#FF6B1A] transition-colors"
              >
                <div className="h-11 w-11 bg-[#0A2540] text-white flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#0A2540]/50 font-semibold">
                    Email
                  </div>
                  <div className="font-display font-bold text-[#0A2540] text-lg break-all">
                    {SITE.email}
                  </div>
                </div>
              </a>
              <div
                data-testid="contact-location"
                className="flex items-start gap-4 p-4 bg-[#F8FAFC] border border-black/5"
              >
                <div className="h-11 w-11 bg-[#0A2540] text-white flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#0A2540]/50 font-semibold">
                    Office
                  </div>
                  <div className="font-display font-bold text-[#0A2540] text-base">
                    {SITE.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 aspect-[16/9] w-full overflow-hidden border border-black/10">
              <iframe
                title="Chhindwara location"
                src="https://www.google.com/maps?q=Chhindwara,%20Madhya%20Pradesh%20480001&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="relative bg-[#0A2540] text-white p-8 md:p-12">
              <div className="absolute top-0 right-0 h-16 w-16 bg-[#FF6B1A]" />
              <h3 className="font-display font-bold text-2xl md:text-3xl leading-tight">
                Request a Quote
              </h3>
              <p className="mt-2 text-white/60 text-sm">
                Fill this form — or WhatsApp us directly. We respond within
                hours.
              </p>

              <form
                onSubmit={onSubmit}
                data-testid="lead-form"
                className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <div className="md:col-span-1">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">
                    Full Name *
                  </label>
                  <Input
                    data-testid="lead-name-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 focus-visible:ring-[#FF6B1A] focus-visible:border-[#FF6B1A] h-12"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">
                    Phone Number *
                  </label>
                  <Input
                    data-testid="lead-phone-input"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 ..."
                    className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 focus-visible:ring-[#FF6B1A] focus-visible:border-[#FF6B1A] h-12"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">
                    Project Type *
                  </label>
                  <Select
                    value={form.project_type}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, project_type: v }))
                    }
                  >
                    <SelectTrigger
                      data-testid="lead-project-type-select"
                      className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus:ring-[#FF6B1A]"
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROJECT_TYPES.map((p) => (
                        <SelectItem
                          key={p}
                          value={p}
                          data-testid={`lead-project-option-${p.slice(0, 10).replace(/\s+/g, "-").toLowerCase()}`}
                        >
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">
                    Message (optional)
                  </label>
                  <Textarea
                    data-testid="lead-message-input"
                    value={form.message}
                    onChange={update("message")}
                    rows={4}
                    placeholder="Tell us about your project, timeline, site location..."
                    className="mt-2 rounded-none bg-white/5 border-white/15 text-white placeholder:text-white/30 focus-visible:ring-[#FF6B1A] focus-visible:border-[#FF6B1A]"
                  />
                </div>
                <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 mt-2">
                  <Button
                    type="submit"
                    disabled={loading}
                    data-testid="lead-submit-btn"
                    className="flex-1 rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-13 px-6 text-base disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit Inquiry
                      </>
                    )}
                  </Button>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="lead-whatsapp-btn"
                    className="inline-flex items-center justify-center gap-2 h-13 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Chat
                  </a>
                </div>
              </form>

              <p className="mt-6 text-xs text-white/40">
                By submitting, you agree to be contacted by Shivay Construction
                about your project inquiry.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
