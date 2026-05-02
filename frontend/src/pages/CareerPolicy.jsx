import PolicyLayout from "@/components/site/PolicyLayout";

export default function CareerPolicy() {
  return (
    <PolicyLayout
      eyebrow="Career Policy"
      title="Career & Recruitment Policy"
      updated="01 Feb 2026"
      intro="Our commitments to candidates and employees — from application to onboarding and beyond."
      sections={[
        {
          heading: "Equal Opportunity",
          body: "We hire and promote purely on merit, skill and work ethic. We do not discriminate based on gender, religion, caste, region or age for any role in our company.",
        },
        {
          heading: "Application Process",
          body: [
            "All applications must be submitted via the Career form on this website or via email.",
            "Applications are reviewed by our HR + engineering panel within 5–7 working days.",
            "Shortlisted candidates are called for a phone screen followed by an in-person meeting at our Chhindwara HQ or at a site location.",
          ],
        },
        {
          heading: "Applicant Data",
          body: "Resume links, phone numbers and cover notes are used solely for recruitment. Data is retained for up to 12 months — after which it is deleted unless the candidate has been hired or explicitly consented to longer retention.",
        },
        {
          heading: "Offer & Onboarding",
          body: [
            "A written offer letter specifies role, salary/rate, reporting location and joining date.",
            "New joiners complete a safety induction and are issued PPE before being deployed to any site.",
          ],
        },
        {
          heading: "Probation & Confirmation",
          body: "Standard probation is 3–6 months depending on role. Confirmation is based on performance, safety record and cultural fit.",
        },
        {
          heading: "Subcontractor Partners",
          body: [
            "Subcontractors must hold valid GST registration and worker safety compliance.",
            "All subcontractor workers must follow our Site Safety Policy without exception.",
            "Payment terms are defined in the partnership contract — typically milestone-linked.",
          ],
        },
        {
          heading: "Contact",
          body: "Career questions: rakeshchour701@gmail.com / +91 8878887207.",
        },
      ]}
    />
  );
}
