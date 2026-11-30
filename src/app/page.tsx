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
import { TechMarquee } from "@/components/animations/TechMarquee";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { ThreeBackground } from "@/components/animations/ThreeBackground";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#000000] text-zinc-100 selection:bg-sky-500/25 selection:text-white overflow-x-hidden">
      {/* 3D WebGL Moving Background & Ambient Lighting */}
      <ThreeBackground />
      <AnimatedBackground />

      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection />
        <TechMarquee />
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
