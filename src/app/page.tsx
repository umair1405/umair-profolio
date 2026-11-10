import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/modules/home/HeroSection";
import HighlightsSection from "@/modules/home/HighlightsSection";
import AboutSection from "@/modules/home/AboutSection";
import SkillsSection from "@/modules/home/SkillsSection";
import ExperienceSection from "@/modules/home/ExperienceSection";
import ProjectsSection from "@/modules/home/ProjectsSection";
import EducationSection from "@/modules/home/EducationSection";
import GithubSection from "@/modules/home/GithubSection";
import ContactSection from "@/modules/contact/ContactSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#06080e] text-zinc-100 selection:bg-blue-600/30 selection:text-white">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection />
        <HighlightsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <GithubSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
