import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CareerTimeline } from "@/components/CareerTimeline";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CareerTimeline />
        <ProjectsSection />
        <CapabilitiesSection />
      </main>
      <ContactFooter />
    </div>
  );
}
