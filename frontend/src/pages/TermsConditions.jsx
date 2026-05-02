import PolicyLayout from "@/components/site/PolicyLayout";

export default function TermsConditions() {
  return (
    <PolicyLayout
      eyebrow="Terms & Conditions"
      title="Terms & Conditions"
      updated="01 Feb 2026"
      intro="These Terms govern your use of the Shivay Construction website and any services you enquire about, purchase or engage us for."
      sections={[
        {
          heading: "Acceptance of Terms",
          body: "By accessing this website or engaging Shivay Construction for any service, you agree to be bound by these Terms. If you do not agree, please discontinue use of the site or service.",
        },
        {
          heading: "Services",
          body: "Shivay Construction offers civil construction, CC roads, highway works, real-estate builder services, machinery on rent and subcontracting. All services are subject to the specific contract, BOQ, quotation and site survey agreed for a given project.",
        },
        {
          heading: "Quotations & Contracts",
          body: "Online quotations and estimates are indicative. Final rates, scope, timelines and terms are binding only once a signed written contract / BOQ is executed between Shivay Construction and the client.",
        },
        {
          heading: "Payments",
          body: [
            "Advance & milestone payments are defined in each project contract.",
            "GST is charged as per applicable law.",
            "Delayed payments beyond agreed milestones may attract interest and may pause site execution.",
          ],
        },
        {
          heading: "Client Responsibilities",
          body: [
            "Provide accurate site information, access and approvals.",
            "Obtain municipal / statutory permissions in the client's name where required.",
            "Release payments as per agreed milestones.",
            "Not interfere with site safety or QC procedures.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: "All content on this website — logos, text, photos, graphics — belongs to Shivay Construction. You may not reproduce or reuse it without prior written consent.",
        },
        {
          heading: "Limitation of Liability",
          body: "To the fullest extent permitted by law, Shivay Construction's liability for any claim is limited to the fees received from the client for the relevant project. We are not liable for indirect or consequential damages.",
        },
        {
          heading: "Governing Law & Jurisdiction",
          body: "These Terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of the courts of Chhindwara, Madhya Pradesh.",
        },
        {
          heading: "Changes",
          body: "We may update these Terms from time to time. The 'Last updated' date at the top reflects the latest version.",
        },
      ]}
    />
  );
}
