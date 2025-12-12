import {
  ArrowUpRight,
  Code2,
  Globe2,
  LayoutTemplate,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";

import { DatabaseIcon } from "@/components/icons";
import type {
  Article,
  Contribution,
  Experience,
  NavigationItem,
  Project,
  SkillGroup,
} from "@/lib/types/cv";

export const navigation: NavigationItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
];

export const skills: SkillGroup[] = [
  {
    title: "Core Technologies",
    items: [
      {
        label: "JavaScript",
        icon: <Sparkles className="h-4 w-4 text-amber-500" />,
      },
      {
        label: "TypeScript",
        icon: <Code2 className="h-4 w-4 text-blue-500" />,
      },
      { label: "Python", icon: <Terminal className="h-4 w-4 text-cyan-500" /> },
      { label: "Rust", icon: <Wand2 className="h-4 w-4 text-orange-500" /> },
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      {
        label: "React",
        icon: <LayoutTemplate className="h-4 w-4 text-sky-400" />,
      },
      {
        label: "Next.js",
        icon: <Globe2 className="h-4 w-4 text-slate-900 dark:text-white" />,
      },
      {
        label: "Node.js",
        icon: <Terminal className="h-4 w-4 text-emerald-600" />,
      },
      {
        label: "Tailwind CSS",
        icon: <Sparkles className="h-4 w-4 text-cyan-400" />,
      },
      { label: "GraphQL", icon: <Code2 className="h-4 w-4 text-pink-500" /> },
    ],
  },
  {
    title: "Tools & Infrastructure",
    items: [
      { label: "Docker", icon: <Terminal className="h-4 w-4 text-blue-600" /> },
      { label: "AWS", icon: <Globe2 className="h-4 w-4 text-orange-500" /> },
      { label: "PostgreSQL", icon: <DatabaseIcon /> },
      { label: "Redis", icon: <Sparkles className="h-4 w-4 text-red-500" /> },
      {
        label: "CI/CD",
        icon: <ArrowUpRight className="h-4 w-4 text-slate-500" />,
      },
      { label: "Figma", icon: <Wand2 className="h-4 w-4 text-purple-500" /> },
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "Senior Full Stack Engineer",
    company: "TechCorp Inc.",
    period: "2021 — Present",
    featured: true,
    bullets: [
      "Migrated a monolith to microservices with Node.js and Docker, cutting deployment time by 40%.",
      "Led 5 engineers building a new dashboard in Next.js that increased engagement by 25%.",
      "Introduced automated testing pipelines to reach 95% coverage.",
    ],
    tech: ["React", "Node.js", "AWS"],
  },
  {
    role: "Frontend Developer",
    company: "StartupX",
    period: "2019 — 2021",
    bullets: [
      "Built responsive, accessible UI for an e-commerce platform using Vue and SCSS.",
      "Partnered with design to optimize checkout and improve conversion.",
      "Mentored juniors and ran code reviews for consistency.",
    ],
    tech: ["Vue.js", "SASS", "Firebase"],
  },
];

export const projects: Project[] = [
  {
    title: "E-commerce Analytics Dashboard",
    description:
      "Real-time analytics for merchants: live sales tracking, inventory, and predictive AI reporting.",
    tags: ["Next.js", "Tailwind", "Supabase"],
    imageGradient: "from-slate-900 via-gray-700 to-emerald-700",
    links: [
      { href: "#", label: "Live" },
      { href: "#", label: "Code" },
    ],
  },
  {
    title: "AI Chatbot Interface",
    description:
      "Accessible, themeable chat UI for LLMs with streaming responses, markdown, and local history.",
    tags: ["React", "OpenAI API", "Zustand"],
    imageGradient: "from-emerald-900 via-gray-800 to-black",
    links: [
      { href: "#", label: "Live" },
      { href: "#", label: "Code" },
    ],
  },
];

export const contributions: Contribution[] = [
  {
    repo: "vercel/next.js",
    summary: "Fixed hydration mismatch in server components.",
    stars: "122k",
    issues: "42 issues",
  },
  {
    repo: "react-hook-form/react-hook-form",
    summary: "Improved TypeScript definitions for nested fields.",
    stars: "40.5k",
    issues: "12 issues",
  },
];

export const articles: Article[] = [
  {
    title: "Understanding React Server Components",
    category: "Engineering",
    previewGradient: "from-gray-800 to-black",
    summary: "How RSCs reshape the way we build and think about React apps.",
  },
  {
    title: "Why I switched from OOP to Functional Programming",
    category: "Career",
    previewGradient: "from-emerald-900 to-emerald-700",
    summary:
      "The benefits of immutability and pure functions in large codebases.",
  },
  {
    title: "Mastering CSS Grid in 2024",
    category: "Tutorial",
    previewGradient: "from-slate-900 via-gray-700 to-slate-900",
    summary: "Advanced layout techniques with minimal code.",
  },
];
