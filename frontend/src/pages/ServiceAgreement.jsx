import PolicyLayout from "@/components/site/PolicyLayout";

export default function ServiceAgreement() {
  return (
    <PolicyLayout
      eyebrow="Service Agreement"
      title="Service Agreement Framework"
      updated="01 Feb 2026"
      intro="The standard framework that governs the working relationship between Shivay Construction and the client for any engaged construction / civil / rental project."
      sections={[
        {
          heading: "Scope of Work",
          body: "A written Scope of Work, along with drawings, BOQ and specifications, forms the binding description of work. Any change must be documented as a variation order, with agreed cost and time impact.",
        },
        {
          heading: "Timelines",
          body: [
            "Project duration is defined in working days, excluding monsoons and force-majeure events.",
            "Delays caused by client decisions, approvals, payment or material supply will extend the schedule pro-rata.",
          ],
        },
        {
          heading: "Quality Standards",
          body: [
            "All work conforms to IS codes and agreed specifications.",
            "Material testing (where required) is performed at NABL-approved labs.",
            "QC records are shared with the client at agreed intervals.",
          ],
        },
        {
          heading: "Payment Milestones",
          body: [
            "Standard payment terms: booking advance, 3–5 milestone payments during execution, final 5–10% at handover + defect liability.",
            "All payments via RTGS / NEFT / cheque. Cash is discouraged and subject to limits.",
          ],
        },
        {
          heading: "Defect Liability Period (DLP)",
          body: "A standard DLP of 6 months applies from the date of handover for civil work. Any genuine defect due to workmanship (excluding wear, abuse or third-party action) is rectified at no cost.",
        },
        {
          heading: "Force Majeure",
          body: "Neither party is liable for delays caused by events beyond reasonable control — natural disasters, government restrictions, strikes, pandemics, etc.",
        },
        {
          heading: "Dispute Resolution",
          body: "Disputes are first resolved through good-faith discussion. If unresolved within 30 days, arbitration will be conducted under Indian Arbitration & Conciliation Act, seat: Chhindwara, MP.",
        },
        {
          heading: "Termination",
          body: "Either party may terminate with written notice. Work completed up to the termination date will be measured and billed. Advances above completed work are refunded as per our Refund Policy.",
        },
      ]}
    />
  );
}
