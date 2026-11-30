import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/common/SmoothScroll";
import { CommandMenu } from "@/components/common/CommandMenu";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { CursorGlow } from "@/components/animations/CursorGlow";
import { personalInfo } from "@/config/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://umairansari.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.fullName} | Full Stack Developer`,
    template: `%s | ${personalInfo.name}`,
  },
  description:
    "Full Stack Developer based in Mumbai, India. Specializing in building scalable web applications, SaaS platforms, and reliable backend systems using React, Next.js, Node.js, Express, MongoDB, and AWS.",
  keywords: [
    "Mohd Umair Anwar Ansari",
    "Umair Ansari",
    "Full Stack Developer",
    "MERN Stack Developer",
    "Software Developer",
    "Next.js Developer",
    "React.js Developer",
    "Node.js Backend Developer",
    "SaaS Application Developer",
    "Mumbai Developer",
  ],
  authors: [{ name: personalInfo.fullName, url: siteUrl }],
  creator: personalInfo.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${personalInfo.fullName} | Full Stack Developer`,
    description: personalInfo.bio,
    siteName: `${personalInfo.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.fullName} | Full Stack Developer`,
    description: personalInfo.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: personalInfo.fullName,
        jobTitle: personalInfo.title,
        description: personalInfo.bio,
        address: {
          "@type": "PostalAddress",
          addressLocality: personalInfo.location.city,
          addressRegion: personalInfo.location.state,
          addressCountry: personalInfo.location.country,
        },
        worksFor: {
          "@type": "Organization",
          name: "Stew Digital Solutions Pvt. Ltd.",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "M. H. Saboo Siddik College of Engineering",
          },
          {
            "@type": "EducationalOrganization",
            name: "St. Xavier Technical Institute",
          },
        ],
        sameAs: [personalInfo.github, personalInfo.linkedin].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${personalInfo.fullName} Portfolio`,
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <ScrollProgress />
          <CursorGlow />
          <SmoothScroll>
            {children}
            <CommandMenu />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
