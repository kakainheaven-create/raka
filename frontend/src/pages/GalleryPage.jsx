import PageHeader from "@/components/site/PageHeader";
import Gallery from "@/components/site/Gallery";

export default function GalleryPage() {
  return (
    <div data-testid="gallery-page">
      <PageHeader
        eyebrow="On-Site Gallery"
        title="Machines, roads and sites — in motion."
        subtitle="A visual walk through our ongoing and completed project sites."
        bgImage="https://images.unsplash.com/photo-1759579479871-19dfbc9c39ba?crop=entropy&cs=srgb&fm=jpg&w=1600&q=80"
      />
      <Gallery />
    </div>
  );
}
