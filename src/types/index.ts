export interface PersonalInfo {
  name: string;
  fullName: string;
  title: string;
  subtitles: string[];
  bio: string;
  aboutText: string[];
  location: {
    city: string;
    state: string;
    country: string;
  };
  email: string;
  phone?: string;
  github: string;
  githubUsername: string;
  linkedin: string;
  resumePath: string;
  profileImage: string;
  availableForWork: boolean;
  availabilityStatus: string;
}

export interface HighlightStat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description: string;
}

export type SkillProficiency = "experienced" | "hands-on" | "familiar";

export interface SkillItem {
  name: string;
  proficiency: SkillProficiency;
  icon?: string;
  badge?: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  proficiencyLevel: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: {
    start: string;
    end: string;
    isCurrent: boolean;
  };
  summary: string;
  responsibilities: string[];
  keyAchievements: string[];
  techStack: string[];
}

export interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "Full Stack" | "SaaS Application" | "Backend / API" | "Frontend / Web";
  featured: boolean;
  description: string;
  problemStatement: string;
  myContribution: string;
  technicalImplementation: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  techStack: string[];
  keyFeatures: string[];
  liveUrl?: string;
  githubUrl?: string;
  isLiveDemoAvailable: boolean;
  isRepoPublic: boolean;
  previewImage?: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  university?: string;
  period: string;
  score: string;
  scoreLabel: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  duration?: string;
  issueDate: string;
  credentialUrl?: string;
  badgeName?: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

