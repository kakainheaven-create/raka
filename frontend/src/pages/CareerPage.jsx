import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase, CheckCircle2, Send, Loader2, MapPin, Clock, Info, ArrowRight,
} from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const JOBS = [
  {
    id: "site-engineer",
    title: "Site Engineer",
    location: "Chhindwara / Nagpur",
    type: "Full-time",
    exp: "2–5 years",
    blurb:
      "Supervise daily site execution, QC checks, BOQ verification and subcontractor coordination for road + civil projects.",
  },
  {
    id: "jcb-operator",
    title: "JCB / Excavator Operator",
    location: "MP / MH project sites",
    type: "Full-time",
    exp: "3+ years",
    blurb:
      "Operate JCB 3CX backhoe and excavator for road-cutting, foundation and earthworks on active project sites.",
  },
  {
    id: "foreman",
    title: "Site Foreman",
    location: "Chhindwara",
    type: "Full-time",
    exp: "5+ years",
    blurb:
      "Lead masons + labour teams, track daily productivity, ensure safety compliance and daily site reports.",
  },
  {
    id: "labor",
    title: "Skilled Labor (Mason, Carpenter, Bar-bender)",
    location: "Chhindwara & project sites",
    type: "Full-time / Contract",
    exp: "1+ year",
    blurb:
      "Hands-on skilled workers for brickwork, shuttering, bar-bending and finishing. Safety gear provided.",
  },
  {
    id: "contractor",
    title: "Subcontractor / Partner",
    location: "Open",
    type: "Partnership",
    exp: "Own crew",
    blurb:
      "Independent subcontractors with their own team & machines — partner with us on large highway and civil projects.",
  },
];

const ROLE_AUTO_REPLY = {
  "Site Engineer": {
    tone: "positive",
    title: "Great fit for our Site Engineer role",
    body: "Your profile looks aligned. Please share your resume link and we'll set up a site visit + technical interview within 3–5 days. Must-have: DCE / B.E. Civil + 2+ years of road or civil site exposure.",
  },
  "JCB / Excavator Operator": {
    tone: "positive",
    title: "Operators are in active demand",
    body: "We're hiring trained JCB operators for MP & MH sites. Please submit this form — our site foreman will contact you within 48 hours with deployment details.",
  },
  "Site Foreman": {
    tone: "positive",
    title: "Foreman role · Chhindwara HQ",
    body: "We're looking for foremen who can lead 10–30 person crews on road + civil sites. Fill the form; we'll interview in 1 week.",
  },
  "Skilled Labor (Mason, Carpenter, Bar-bender)": {
    tone: "positive",
    title: "Walk-in / On-site joining",
    body: "Skilled labour openings are ongoing. Drop your phone number — our site foreman will call with joining dates, site location and daily rates.",
  },
  "Subcontractor / Partner": {
    tone: "partnership",
    title: "Subcontractor partnership",
    body: "Partnering with subcontractors who have their own crew + machinery. Share your GST, past-work sample and capacity in the form. We'll schedule a partnership meeting.",
  },
  "Other": {
    tone: "neutral",
    title: "We'll take a look",
    body: "Submit the form with details and our HR team will revert within 5 working days if there's a fit.",
  },
};

const EXPERIENCE = ["Fresher", "1–2 years", "2–5 years", "5+ years", "10+ years"];

export default function CareerPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", role: "", experience: "",
    resume_link: "", cover_note: "",
  });
  const [loading, setLoading] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.role) {
      toast.error("Please fill name, phone and role");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/careers`, form);
      toast.success("Application received!", {
        description: "Our team will reach out within 5 working days.",
      });
      setForm({ name: "", phone: "", email: "", role: "", experience: "", resume_link: "", cover_note: "" });
    } catch {
      toast.error("Could not submit. Please WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  const autoReply = form.role ? ROLE_AUTO_REPLY[form.role] : null;

  return (
    <div data-testid="career-page">
      <PageHeader
        eyebrow="Careers"
        title="Build India's infrastructure. Build your career."
        subtitle="Engineers, operators, foremen, skilled labour and subcontractor partners — we're always hiring good people who take pride in their work."
        bgImage="https://images.unsplash.com/photo-1706581324170-d847716c4512?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />

      {/* Jobs list */}
      <section className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#FF6B1A]" />
              <span className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Open Positions
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-[#0A2540]">
              Now hiring.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {JOBS.map((j, i) => (
              <motion.div
                key={j.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-testid={`job-${j.id}`}
                className="group bg-white border border-black/5 p-6 md:p-8 hover:border-[#FF6B1A] hover:shadow-lg transition-all"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-7">
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#FF6B1A] font-semibold mb-2">
                      <Briefcase className="h-4 w-4" />
                      {j.type}
                    </div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-[#0A2540]">
                      {j.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#0A2540]/70 leading-relaxed">
                      {j.blurb}
                    </p>
                  </div>
                  <div className="md:col-span-3 flex flex-col gap-2 text-sm text-[#0A2540]/70">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#FF6B1A]" />{j.location}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#FF6B1A]" />{j.exp}</span>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end">
                    <a href="#apply-form" onClick={() => setForm((f) => ({ ...f, role: j.title.split(" /")[0].includes("Labor") ? "Skilled Labor (Mason, Carpenter, Bar-bender)" : j.title }))}>
                      <Button
                        data-testid={`apply-btn-${j.id}`}
                        className="rounded-none bg-[#0A2540] hover:bg-[#FF6B1A] text-white font-semibold h-11 px-5"
                      >
                        Apply <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply form + auto-reply */}
      <section id="apply-form" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs uppercase tracking-[0.28em] font-semibold text-[#FF6B1A]">
                Apply Now
              </div>
              <h2 className="mt-3 font-display font-bold text-3xl md:text-5xl text-[#0A2540]">
                Submit your application
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Form */}
              <form
                onSubmit={onSubmit}
                data-testid="career-form"
                className="lg:col-span-3 bg-[#0A2540] text-white p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <div>
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Full Name *</label>
                  <Input data-testid="career-name" value={form.name} onChange={update("name")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Phone *</label>
                  <Input data-testid="career-phone" value={form.phone} onChange={update("phone")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Email</label>
                  <Input data-testid="career-email" type="email" value={form.email} onChange={update("email")} className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Role *</label>
                  <Select value={form.role} onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}>
                    <SelectTrigger data-testid="career-role" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(ROLE_AUTO_REPLY).map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Experience</label>
                  <Select value={form.experience} onValueChange={(v) => setForm((f) => ({ ...f, experience: v }))}>
                    <SelectTrigger data-testid="career-experience" className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12">
                      <SelectValue placeholder="Years" />
                    </SelectTrigger>
                    <SelectContent>
                      {EXPERIENCE.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Resume Link (Google Drive / Dropbox)</label>
                  <Input data-testid="career-resume" value={form.resume_link} onChange={update("resume_link")} placeholder="https://..." className="mt-2 rounded-none bg-white/5 border-white/15 text-white h-12 focus-visible:ring-[#FF6B1A]" />
                  <p className="mt-1 text-[11px] text-white/45">Upload resume to Drive/Dropbox and share the link.</p>
                </div>
                <div className="md:col-span-2">
                  <label className="text-[11px] uppercase tracking-[0.22em] font-semibold text-white/60">Cover Note</label>
                  <Textarea data-testid="career-cover" value={form.cover_note} onChange={update("cover_note")} rows={4} placeholder="Brief about yourself, projects worked on, availability..." className="mt-2 rounded-none bg-white/5 border-white/15 text-white focus-visible:ring-[#FF6B1A]" />
                </div>
                <Button type="submit" disabled={loading} data-testid="career-submit-btn" className="md:col-span-2 rounded-none bg-[#FF6B1A] hover:bg-[#e95e12] text-white font-semibold h-13 text-base">
                  {loading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting...</>) : (<><Send className="mr-2 h-4 w-4" />Submit Application</>)}
                </Button>
              </form>

              {/* Auto-reply panel */}
              <aside className="lg:col-span-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={form.role || "empty"}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    data-testid="career-auto-reply"
                    className="bg-[#F8FAFC] border border-black/5 p-8 sticky top-28"
                  >
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#FF6B1A]">
                      <Info className="h-4 w-4" />
                      Instant Reply
                    </div>
                    {!autoReply ? (
                      <>
                        <h3 className="mt-4 font-display font-bold text-xl text-[#0A2540]">
                          Select a role to see an instant guidance.
                        </h3>
                        <p className="mt-3 text-sm text-[#0A2540]/70 leading-relaxed">
                          As soon as you pick a role from the form, we'll show
                          you the specific next-step for that position — no waiting.
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="mt-4 font-display font-bold text-xl text-[#0A2540]">
                          {autoReply.title}
                        </h3>
                        <p className="mt-3 text-sm text-[#0A2540]/80 leading-relaxed">
                          {autoReply.body}
                        </p>
                        <ul className="mt-5 space-y-2 text-sm text-[#0A2540]/80">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5" />
                            Fill the form with accurate details
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5" />
                            Our HR contacts you within 3–5 days
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#FF6B1A] mt-0.5" />
                            Shortlisted: in-person meet at Chhindwara HQ
                          </li>
                        </ul>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
