import PageHeader from "@/components/site/PageHeader";
import Contact from "@/components/site/Contact";

export default function ContactPage() {
  return (
    <div data-testid="contact-page">
      <PageHeader
        eyebrow="Get In Touch"
        title="Start your project with an engineer who answers the phone."
        subtitle="Share a few details and our team will revert within 24 hours with a site visit plan or a quote."
        bgImage="https://images.unsplash.com/photo-1761896171748-ca4e9c81b5de?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />
      <Contact />
    </div>
  );
}
