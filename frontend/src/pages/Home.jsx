import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import Projects from "@/components/site/Projects";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Testimonials from "@/components/site/Testimonials";
import Gallery from "@/components/site/Gallery";
import Contact from "@/components/site/Contact";

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <Contact />
    </div>
  );
}
