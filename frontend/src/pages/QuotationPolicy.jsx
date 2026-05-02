import PolicyLayout from "@/components/site/PolicyLayout";

export default function QuotationPolicy() {
  return (
    <PolicyLayout
      eyebrow="Quotation Policy"
      title="Quotation Policy"
      updated="01 Feb 2026"
      intro="How our estimated quotations are generated, what they include and their validity period."
      sections={[
        {
          heading: "What is an Estimated Quotation?",
          body: "An estimated quotation is a preliminary cost estimate based on the information you share (project type, size, location, budget, scope). It is indicative and not a binding contract.",
        },
        {
          heading: "Inclusions",
          body: [
            "High-level cost for materials, labour and equipment as per the scope you described.",
            "Estimated timeline and mobilisation duration.",
            "Applicable GST is shown as a separate line where indicated.",
          ],
        },
        {
          heading: "Exclusions (Typical)",
          body: [
            "Municipal / statutory approvals, NOCs and fees.",
            "Land cost, registration and stamp duty.",
            "Changes in scope, design or material quality requested after the estimate.",
            "Price escalations due to market fluctuations.",
          ],
        },
        {
          heading: "Validity",
          body: "Estimated quotations are valid for 15 days from the date of issue, unless otherwise stated. Post that, rates will be re-confirmed based on current material prices.",
        },
        {
          heading: "Site Visit & Final BOQ",
          body: "A final itemised BOQ (Bill of Quantities) is shared only after a physical site visit and finalisation of drawings / specifications. The final contract governs commercials — not the estimated quotation.",
        },
        {
          heading: "Confidentiality",
          body: "Shared quotations are for the named client's internal use only and should not be forwarded to third parties without our written consent.",
        },
      ]}
    />
  );
}
