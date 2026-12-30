import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import Contact from "@/components/ContactSection"; 

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="relative bg-black text-white selection:bg-blue-500/30">
      
      <div id="home">
        <HeroSection />
      </div>

      <div>
        <AboutSection />
      </div>

      <div id="experience" className="scroll-mt-28">
        <ExperienceSection />
      </div>

      <div id="projects" className="scroll-mt-28">
        <ProjectsSection />
      </div>

      <div>
        <Contact />
      </div>
    </main>
  );
}
