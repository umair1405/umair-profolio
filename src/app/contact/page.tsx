import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/modules/contact/ContactSection";
import { personalInfo } from "@/config/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Contact ${personalInfo.name} — Full Stack Developer`,
  description: `Get in touch with ${personalInfo.fullName} for full stack engineering opportunities, software development, and technical collaborations.`,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-zinc-100">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

