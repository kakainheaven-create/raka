import PolicyLayout from "@/components/site/PolicyLayout";

export default function RefundPolicy() {
  return (
    <PolicyLayout
      eyebrow="Refund Policy"
      title="Refund & Cancellation Policy"
      updated="01 Feb 2026"
      intro="Terms covering booking amounts, advance payments and refund handling for our construction, real-estate and rental services."
      sections={[
        {
          heading: "Consultation Fees",
          body: "Site-visit consultations may be chargeable as mentioned in writing. These fees are non-refundable once the consultation / site visit has been performed.",
        },
        {
          heading: "Booking / Advance Payments",
          body: [
            "Booking advances reserve our schedule, engineering hours and material ordering.",
            "If the client cancels before mobilisation and before material ordering: 80% of the advance is refundable; 20% is retained as planning charges.",
            "After material ordering or mobilisation: advances are non-refundable, but credits may be adjusted against future projects at our discretion.",
          ],
        },
        {
          heading: "Machinery Rental",
          body: "Rental bookings cancelled at least 48 hours before scheduled deployment are refunded in full. Cancellations within 48 hours forfeit 50% of the booked rental as mobilisation charges. Once the machine is dispatched, charges are non-refundable.",
        },
        {
          heading: "Project Execution Disputes",
          body: "In case of scope, quality or delivery disputes, parties will first attempt resolution through discussion. If unresolved, refunds/adjustments will be governed by the signed contract and applicable Indian law.",
        },
        {
          heading: "Refund Processing",
          body: [
            "Eligible refunds are processed within 10 working days of approval.",
            "Refunds are made via NEFT / RTGS to the original payment source.",
            "Applicable GST adjustments will be made as per law.",
          ],
        },
        {
          heading: "Contact",
          body: "Refund queries: rakeshchour701@gmail.com / +91 8878887207 with the subject 'Refund Request'.",
        },
      ]}
    />
  );
}
