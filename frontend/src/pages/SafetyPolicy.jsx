import PolicyLayout from "@/components/site/PolicyLayout";

export default function SafetyPolicy() {
  return (
    <PolicyLayout
      eyebrow="Safety Policy"
      title="Site Safety & Compliance Policy"
      updated="01 Feb 2026"
      intro="Safety is a non-negotiable engineering standard at Shivay Construction. This policy outlines the commitments we make on every site, every day."
      sections={[
        {
          heading: "Our Commitment",
          body: "Every employee, operator, subcontractor and visitor returns home safely. We design, plan and execute work to minimise risk — not just comply with minimum rules.",
        },
        {
          heading: "Personal Protective Equipment (PPE)",
          body: [
            "Helmets, safety shoes and high-visibility vests are mandatory on every site.",
            "Operators are provided gloves, goggles and hearing protection as per task.",
            "Visitors are provided PPE at the site office before entering active zones.",
          ],
        },
        {
          heading: "Machinery Safety",
          body: [
            "All machines undergo daily pre-start checks (engine oil, hydraulics, brakes, lights).",
            "Only trained and authorised operators drive our machinery.",
            "Reverse alarms, barricading and flagmen are deployed around active machinery.",
          ],
        },
        {
          heading: "Site Discipline",
          body: [
            "No alcohol or intoxicants permitted at any time on site.",
            "Smoking is restricted to designated zones only.",
            "Housekeeping is done at the end of every shift — sites are left safe overnight.",
          ],
        },
        {
          heading: "Training & Toolbox Talks",
          body: "Daily toolbox talks cover the specific risks of the day's work. New joiners undergo induction training within their first week.",
        },
        {
          heading: "Incident Reporting",
          body: "Any near-miss, injury or damage is reported within 24 hours to the site engineer and recorded in our safety register. Serious incidents are reported to statutory authorities as required.",
        },
        {
          heading: "Statutory Compliance",
          body: "We comply with the Building and Other Construction Workers (BOCW) Act, Factories Act where applicable, and all state-level labour laws. Workmen Compensation insurance is maintained for our direct employees.",
        },
      ]}
    />
  );
}
