import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutSection from "@/modules/home/AboutSection";
import HighlightsSection from "@/modules/home/HighlightsSection";
import EducationSection from "@/modules/home/EducationSection";
import { personalInfo } from "@/config/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `About ${personalInfo.name} — Full Stack Developer`,
  description: `Learn more about ${personalInfo.fullName}, a Full Stack Developer based in Mumbai with experience in React, Next.js, Node.js, Express, MongoDB, and PostgreSQL.`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-zinc-100">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <AboutSection />
        <HighlightsSection />
        <EducationSection />
      </main>
      <Footer />
    </div>
  );
}

