import { MetadataRoute } from "next";
import { personalInfo } from "@/config/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalInfo.fullName} — Full Stack Developer`,
    short_name: "Umair Ansari",
    description: personalInfo.bio,
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/images/profile.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

