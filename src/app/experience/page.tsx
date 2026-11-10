import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ExperienceSection from "@/modules/home/ExperienceSection";
import SkillsSection from "@/modules/home/SkillsSection";
import { personalInfo } from "@/config/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Work Experience & Technical Stack — ${personalInfo.name}`,
  description: `Professional background and responsibilities of ${personalInfo.fullName} at Stew Digital Solutions Pvt. Ltd., covering React, Next.js, Node.js, Express, databases, and AWS.`,
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-zinc-100">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <ExperienceSection />
        <SkillsSection />
      </main>
      <Footer />
    </div>
  );
}

