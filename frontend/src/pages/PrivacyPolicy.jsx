import PolicyLayout from "@/components/site/PolicyLayout";

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      eyebrow="Privacy Policy"
      title="Privacy Policy"
      updated="01 Feb 2026"
      intro="How Shivay Construction collects, uses, stores and protects the personal data you share with us through this website, forms and field visits."
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "Contact information: name, phone number, email address shared via forms.",
            "Project information: project type, location, budget, timeline, scope details.",
            "Career information: resume link, experience details and cover notes.",
            "Technical data: IP address, browser, device type and pages visited.",
          ],
        },
        {
          heading: "How We Use It",
          body: [
            "To respond to your enquiries, quotations and rental requests.",
            "To share project updates, BOQ, invoices and contract documents.",
            "To shortlist candidates for open roles and contact applicants.",
            "To improve our services, website performance and user experience.",
          ],
        },
        {
          heading: "Data Sharing",
          body: "We do NOT sell your data. We share it only with (a) our engineering, site and HR staff strictly on a need-to-know basis, (b) payment / legal partners when required to execute a contract, and (c) law enforcement if legally obligated.",
        },
        {
          heading: "Data Retention",
          body: "Lead & quotation data is retained for up to 3 years. Career applications are retained for up to 1 year unless you request earlier deletion. Contract & financial records are retained as per Indian tax and corporate law requirements (typically 7 years).",
        },
        {
          heading: "Your Rights",
          body: [
            "Request access to the personal data we hold about you.",
            "Request corrections to inaccurate data.",
            "Request deletion (subject to statutory record-keeping obligations).",
            "Opt out of marketing communications at any time.",
          ],
        },
        {
          heading: "Security",
          body: "We protect your data using reasonable administrative, technical and physical safeguards. While no system is 100% secure, we review and update our controls on an ongoing basis.",
        },
        {
          heading: "Contact",
          body: "For privacy requests or concerns, write to rakeshchour701@gmail.com with the subject line 'Privacy Request'. We respond within 7 working days.",
        },
      ]}
    />
  );
}
