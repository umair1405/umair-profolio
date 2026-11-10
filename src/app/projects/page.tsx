import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectsSection from "@/modules/home/ProjectsSection";
import { personalInfo } from "@/config/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Featured Projects & Case Studies — ${personalInfo.name}`,
  description: `Explore full-stack engineering case studies, SaaS platforms, backend architectures, and live projects built by ${personalInfo.fullName}.`,
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-zinc-100">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}

