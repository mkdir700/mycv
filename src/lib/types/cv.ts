import { ReactNode } from "react";

export type Skill = {
  label: string;
  icon: ReactNode;
};

export type SkillGroup = {
  title: string;
  items: Skill[];
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  tech: string[];
  featured?: boolean;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  imageGradient: string;
  links: { href: string; label: string }[];
};

export type Contribution = {
  repo: string;
  summary: string;
  stars: string;
  issues: string;
};

export type Article = {
  title: string;
  category: string;
  previewGradient: string;
  summary: string;
};

export type NavigationItem = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: string;
};
