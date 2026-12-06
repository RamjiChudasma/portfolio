import { HeroSection } from "@/components/hero-section";
import { CaseStudiesSection } from "@/components/case-studies";
import {
  AboutSection,
  ServicesSection,
  ContactSection,
  Footer,
} from "@/components/about-contact";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CaseStudiesSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </>
  );
}
