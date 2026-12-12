import { Hero } from "@/components/hero";
import { ExperienceSection } from "@/components/experience";
import { ProjectsSection } from "@/components/projects";
import { CapabilitiesSection } from "@/components/capabilities";
import { RecognitionSection } from "@/components/recognition";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <div className="bg-canvas text-ink">
      <Hero />
      <ExperienceSection />
      <ProjectsSection />
      <CapabilitiesSection />
      <RecognitionSection />
      <Contact />
    </div>
  );
}
