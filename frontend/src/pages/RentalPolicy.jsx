import PolicyLayout from "@/components/site/PolicyLayout";

export default function RentalPolicy() {
  return (
    <PolicyLayout
      eyebrow="Rental Policy"
      title="Machinery Rental Policy"
      updated="01 Feb 2026"
      intro="Terms that apply when you rent JCBs, concrete mixers, scrapers, rollers and other equipment from Shivay Construction."
      sections={[
        {
          heading: "Booking",
          body: [
            "A rental booking is confirmed only after the booking advance is received and a written (email / WhatsApp) confirmation is issued.",
            "Minimum rental period: 4 hours for hourly contracts; 1 day for daily contracts.",
          ],
        },
        {
          heading: "Operator & Fuel",
          body: [
            "All machines are deployed with a trained operator by default.",
            "Diesel / fuel is to be provided by the client on site unless specifically agreed otherwise.",
            "Lubricants and minor consumables are covered by Shivay Construction.",
          ],
        },
        {
          heading: "Site Conditions & Safety",
          body: [
            "Client must ensure safe access, clearance and necessary permissions at the site.",
            "No operator is permitted to work beyond safe working hours or in unsafe site conditions.",
            "Client is responsible for providing drinking water and rest space to the operator.",
          ],
        },
        {
          heading: "Damages",
          body: "Any damage to the machine due to client-side negligence, unauthorised operation, unsafe site conditions or misuse will be charged to the client at actuals, including downtime.",
        },
        {
          heading: "Cancellation & Refunds",
          body: "Cancellations 48 hours before deployment are refunded in full. Later cancellations are subject to 50% mobilisation retention. Once the machine is dispatched, charges are non-refundable. See our Refund Policy.",
        },
        {
          heading: "Liability",
          body: "Shivay Construction's liability is limited to the fees received for the specific rental. We are not liable for consequential or indirect losses arising from delays, weather or third-party causes.",
        },
        {
          heading: "Billing",
          body: "Invoices are raised on completion (or weekly for long-duration rentals). GST is applicable. Payments are due within 7 working days of invoice date.",
        },
      ]}
    />
  );
}
