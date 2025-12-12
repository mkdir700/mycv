import {
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  Globe2,
  LayoutTemplate,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";

import { DatabaseIcon } from "@/components/icons";
import type { CVConfig } from "@/lib/types/cv-config";

/**
 * CV Configuration File
 *
 * This is the main configuration file for your CV website.
 * Fork this repository and modify this file to customize your personal CV site.
 *
 * All the content, styling, and personal information can be configured here.
 */
export const cvConfig: CVConfig = {
  // ============================================
  // PERSONAL INFORMATION
  // ============================================
  personal: {
    name: "Jane Doe",
    title: "Senior Full Stack Engineer",
    bio: "Building scalable, accessible, and performant web applications with modern tech. Passionate about open source and developer experience.",
    avatar: {
      url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
      alt: "Portrait of Jane Doe",
    },
    email: "jane.doe@example.com",
    location: "San Francisco, CA",
    website: "https://janedoe.dev",
  },

  // ============================================
  // SOCIAL LINKS
  // ============================================
  social: {
    github: {
      url: "https://github.com/janedoe",
      username: "janedoe",
      show: true,
    },
    linkedin: {
      url: "https://linkedin.com/in/janedoe",
      show: true,
    },
    twitter: {
      url: "https://twitter.com/janedoe",
      username: "@janedoe",
      show: true,
    },
    email: {
      address: "jane.doe@example.com",
      show: true,
    },
  },

  // ============================================
  // RESUME/CV DOWNLOAD
  // ============================================
  resume: {
    enabled: true,
    url: "/resume.pdf", // Place your PDF in the /public folder
    buttonText: "Download CV",
  },

  // ============================================
  // NAVIGATION
  // ============================================
  navigation: [
    { label: "About", href: "#about", show: true },
    { label: "Skills", href: "#skills", show: true },
    { label: "Experience", href: "#experience", show: true },
    { label: "Projects", href: "#projects", show: true },
    { label: "Contributions", href: "#contributions", show: true },
    { label: "Blog", href: "#blog", show: true },
  ],

  // ============================================
  // SKILLS
  // ============================================
  skills: [
    {
      title: "Core Technologies",
      items: [
        { label: "JavaScript", icon: "Sparkles", color: "amber-500" },
        { label: "TypeScript", icon: "Code2", color: "blue-500" },
        { label: "Python", icon: "Terminal", color: "cyan-500" },
        { label: "Rust", icon: "Wand2", color: "orange-500" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      items: [
        { label: "React", icon: "LayoutTemplate", color: "sky-400" },
        { label: "Next.js", icon: "Globe2", color: "slate-900" },
        { label: "Node.js", icon: "Terminal", color: "emerald-600" },
        { label: "Tailwind CSS", icon: "Sparkles", color: "cyan-400" },
        { label: "GraphQL", icon: "Code2", color: "pink-500" },
      ],
    },
    {
      title: "Tools & Platforms",
      items: [
        { label: "Docker", icon: "DatabaseIcon", color: "blue-600" },
        { label: "AWS", icon: "Globe2", color: "orange-400" },
        { label: "PostgreSQL", icon: "DatabaseIcon", color: "blue-700" },
        { label: "Git", icon: "Code2", color: "red-500" },
      ],
    },
  ],

  // ============================================
  // WORK EXPERIENCE
  // ============================================
  experiences: [
    {
      role: "Senior Full Stack Engineer",
      company: "TechCorp Inc.",
      period: "2021 — Present",
      location: "San Francisco, CA",
      featured: true,
      bullets: [
        "Migrated a monolith to microservices with Node.js and Docker, cutting deployment time by 40%.",
        "Led 5 engineers building a new dashboard in Next.js that increased engagement by 25%.",
        "Introduced automated testing pipelines to reach 95% coverage.",
      ],
      tech: ["React", "Node.js", "AWS", "Docker"],
    },
    {
      role: "Frontend Developer",
      company: "StartupX",
      period: "2019 — 2021",
      location: "Remote",
      bullets: [
        "Built responsive, accessible UI for an e-commerce platform using Vue and SCSS.",
        "Partnered with design to optimize checkout and improve conversion.",
        "Mentored juniors and ran code reviews for consistency.",
      ],
      tech: ["Vue.js", "SASS", "Firebase"],
    },
  ],

  // ============================================
  // PROJECTS
  // ============================================
  projects: [
    {
      title: "E-commerce Analytics Dashboard",
      description:
        "Real-time analytics for merchants: live sales tracking, inventory, and predictive AI reporting.",
      tags: ["Next.js", "Tailwind", "Supabase", "TypeScript"],
      imageGradient: "from-slate-900 via-gray-700 to-emerald-700",
      links: [
        { href: "https://demo.example.com", label: "Live Demo" },
        { href: "https://github.com/janedoe/project", label: "Source Code" },
      ],
    },
    {
      title: "AI Chatbot Interface",
      description:
        "Accessible, themeable chat UI for LLMs with streaming responses, markdown, and local history.",
      tags: ["React", "OpenAI API", "Zustand", "WebSocket"],
      imageGradient: "from-emerald-900 via-gray-800 to-black",
      links: [
        { href: "https://chatbot.example.com", label: "Live Demo" },
        { href: "https://github.com/janedoe/chatbot", label: "Source Code" },
      ],
    },
    {
      title: "Developer Portfolio Template",
      description:
        "Modern, responsive portfolio template with dark mode, animations, and CMS integration.",
      tags: ["Next.js", "Framer Motion", "Contentful"],
      imageGradient: "from-purple-900 via-indigo-800 to-blue-900",
      links: [
        { href: "https://portfolio.example.com", label: "Live Demo" },
        { href: "https://github.com/janedoe/portfolio", label: "Source Code" },
      ],
    },
  ],

  // ============================================
  // OPEN SOURCE CONTRIBUTIONS
  // ============================================
  contributions: {
    enabled: true,
    items: [
      {
        repo: "vercel/next.js",
        summary: "Fixed hydration mismatch in server components.",
        stars: "122k",
        issues: "42 issues",
        url: "https://github.com/vercel/next.js",
      },
      {
        repo: "react-hook-form/react-hook-form",
        summary: "Improved TypeScript definitions for nested fields.",
        stars: "40.5k",
        issues: "12 issues",
        url: "https://github.com/react-hook-form/react-hook-form",
      },
      {
        repo: "tailwindlabs/tailwindcss",
        summary: "Added new utility classes for container queries.",
        stars: "78k",
        issues: "8 issues",
        url: "https://github.com/tailwindlabs/tailwindcss",
      },
    ],
  },

  // ============================================
  // BLOG ARTICLES
  // ============================================
  articles: [
    {
      title: "Understanding React Server Components",
      category: "Engineering",
      previewGradient: "from-gray-800 to-black",
      summary: "How RSCs reshape the way we build and think about React apps.",
      url: "https://blog.example.com/react-server-components",
      date: "2024-01-15",
    },
    {
      title: "Why I switched from OOP to Functional Programming",
      category: "Career",
      previewGradient: "from-emerald-900 to-emerald-700",
      summary:
        "The benefits of immutability and pure functions in large codebases.",
      url: "https://blog.example.com/oop-to-fp",
      date: "2023-11-20",
    },
    {
      title: "Mastering CSS Grid in 2024",
      category: "Tutorial",
      previewGradient: "from-slate-900 via-gray-700 to-slate-900",
      summary: "Advanced layout techniques with minimal code.",
      url: "https://blog.example.com/css-grid-2024",
      date: "2023-10-05",
    },
  ],

  // ============================================
  // THEME & STYLING
  // ============================================
  theme: {
    primaryColor: "#53d22d", // Main accent color (green)
    darkMode: {
      enabled: true,
      default: "system", // 'light' | 'dark' | 'system'
    },
    font: {
      heading: "system-ui, sans-serif",
      body: "system-ui, sans-serif",
    },
  },

  // ============================================
  // FEATURES
  // ============================================
  features: {
    showContributions: true,
    showBlog: true,
    showProjects: true,
    showSkills: true,
    showExperience: true,
    languageSwitcher: true,
    themeSwitcher: true,
  },

  // ============================================
  // SEO & METADATA
  // ============================================
  seo: {
    title: "Jane Doe - Full Stack Engineer",
    description:
      "Senior Full Stack Engineer specializing in React, Next.js, and Node.js. Building scalable web applications with modern technologies.",
    keywords: [
      "Full Stack Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Web Development",
    ],
    ogImage: "/opengraph-image.jpg", // Place in /public folder
  },

  // ============================================
  // FOOTER
  // ============================================
  footer: {
    text: "Built with Next.js & Tailwind CSS",
    showSocialLinks: true,
    showCopyright: true,
  },
};
