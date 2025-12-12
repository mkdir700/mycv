/**
 * Type definitions for CV Configuration
 *
 * These types define the structure of the cv.config.ts file
 */

export type IconName =
  | "Sparkles"
  | "Code2"
  | "Terminal"
  | "Wand2"
  | "LayoutTemplate"
  | "Globe2"
  | "DatabaseIcon"
  | "Download"
  | "Github"
  | "Linkedin"
  | "Mail";

export type ColorClass = string; // Tailwind color classes like "amber-500", "blue-500"

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  avatar: {
    url: string;
    alt: string;
  };
  email?: string;
  location?: string;
  website?: string;
}

export interface SocialLinks {
  github?: {
    url: string;
    username?: string;
    show: boolean;
  };
  linkedin?: {
    url: string;
    show: boolean;
  };
  twitter?: {
    url: string;
    username?: string;
    show: boolean;
  };
  email?: {
    address: string;
    show: boolean;
  };
}

export interface ResumeConfig {
  enabled: boolean;
  url: string;
  buttonText: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  show: boolean;
}

export interface SkillItem {
  label: string;
  icon: IconName;
  color: ColorClass;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  featured?: boolean;
  bullets: string[];
  tech: string[];
}

export interface ProjectLink {
  href: string;
  label: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  imageGradient: string;
  links: ProjectLink[];
}

export interface Contribution {
  repo: string;
  summary: string;
  stars: string;
  issues: string;
  url: string;
}

export interface ContributionsConfig {
  enabled: boolean;
  items: Contribution[];
}

export interface Article {
  title: string;
  category: string;
  previewGradient: string;
  summary: string;
  url: string;
  date: string;
}

export interface ThemeConfig {
  primaryColor: string;
  darkMode: {
    enabled: boolean;
    default: "light" | "dark" | "system";
  };
  font: {
    heading: string;
    body: string;
  };
}

export interface FeaturesConfig {
  showContributions: boolean;
  showBlog: boolean;
  showProjects: boolean;
  showSkills: boolean;
  showExperience: boolean;
  languageSwitcher: boolean;
  themeSwitcher: boolean;
}

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

export interface FooterConfig {
  text: string;
  showSocialLinks: boolean;
  showCopyright: boolean;
}

export interface CVConfig {
  personal: PersonalInfo;
  social: SocialLinks;
  resume: ResumeConfig;
  navigation: NavigationItem[];
  skills: SkillGroup[];
  experiences: Experience[];
  projects: Project[];
  contributions: ContributionsConfig;
  articles: Article[];
  theme: ThemeConfig;
  features: FeaturesConfig;
  seo: SEOConfig;
  footer: FooterConfig;
}
