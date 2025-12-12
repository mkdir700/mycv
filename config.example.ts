/**
 * CV Configuration Example File
 *
 * Copy this file to config.ts and customize it with your own information.
 * This example shows all available configuration options.
 */

import type { CVConfig } from "@/lib/types/cv-config";

export const cvConfig: CVConfig = {
  // ============================================
  // PERSONAL INFORMATION
  // Replace with your own details
  // ============================================
  personal: {
    name: "Your Name",
    title: "Your Professional Title",
    bio: "A brief description about yourself and what you do. Keep it concise and engaging.",
    avatar: {
      url: "https://your-image-url.com/avatar.jpg", // Or use /avatar.jpg in public folder
      alt: "Your Name's portrait",
    },
    email: "your.email@example.com",
    location: "Your City, Country",
    website: "https://yourwebsite.com",
  },

  // ============================================
  // SOCIAL LINKS
  // Update with your social media profiles
  // ============================================
  social: {
    github: {
      url: "https://github.com/yourusername",
      username: "yourusername",
      show: true,
    },
    linkedin: {
      url: "https://linkedin.com/in/yourusername",
      show: true,
    },
    twitter: {
      url: "https://twitter.com/yourusername",
      username: "@yourusername",
      show: true,
    },
    email: {
      address: "your.email@example.com",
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
  // Customize navigation items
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
  // Add your technical skills organized by category
  // Available icons: Sparkles, Code2, Terminal, Wand2, LayoutTemplate, Globe2, DatabaseIcon
  // ============================================
  skills: [
    {
      title: "Core Technologies",
      items: [
        { label: "JavaScript", icon: "Sparkles", color: "amber-500" },
        { label: "TypeScript", icon: "Code2", color: "blue-500" },
        { label: "Python", icon: "Terminal", color: "cyan-500" },
      ],
    },
    {
      title: "Frameworks & Libraries",
      items: [
        { label: "React", icon: "LayoutTemplate", color: "sky-400" },
        { label: "Next.js", icon: "Globe2", color: "slate-900" },
        { label: "Node.js", icon: "Terminal", color: "emerald-600" },
      ],
    },
  ],

  // ============================================
  // WORK EXPERIENCE
  // List your work history (most recent first)
  // Set featured: true for your most important role
  // ============================================
  experiences: [
    {
      role: "Your Current Role",
      company: "Company Name",
      period: "2021 — Present",
      location: "City, Country or Remote",
      featured: true,
      bullets: [
        "Achievement or responsibility #1 with measurable impact",
        "Achievement or responsibility #2 with specific results",
        "Achievement or responsibility #3 highlighting leadership or technical skills",
      ],
      tech: ["React", "Node.js", "AWS"],
    },
    {
      role: "Previous Role",
      company: "Previous Company",
      period: "2019 — 2021",
      location: "City, Country",
      bullets: [
        "Key achievement or responsibility",
        "Another important contribution",
      ],
      tech: ["Vue.js", "Python", "PostgreSQL"],
    },
  ],

  // ============================================
  // PROJECTS
  // Showcase your best projects
  // ============================================
  projects: [
    {
      title: "Project Name",
      description:
        "Brief description of what the project does and the problem it solves.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      imageGradient: "from-slate-900 via-gray-700 to-emerald-700",
      links: [
        { href: "https://demo.example.com", label: "Live Demo" },
        {
          href: "https://github.com/yourusername/project",
          label: "Source Code",
        },
      ],
    },
    {
      title: "Another Project",
      description:
        "Description highlighting the key features and technologies used.",
      tags: ["React", "Node.js", "MongoDB"],
      imageGradient: "from-emerald-900 via-gray-800 to-black",
      links: [
        { href: "https://project.example.com", label: "Live Demo" },
        {
          href: "https://github.com/yourusername/another-project",
          label: "Source Code",
        },
      ],
    },
  ],

  // ============================================
  // OPEN SOURCE CONTRIBUTIONS
  // List your contributions to open source projects
  // ============================================
  contributions: {
    enabled: true,
    items: [
      {
        repo: "organization/repository",
        summary: "Brief description of your contribution.",
        stars: "10k",
        issues: "5 issues",
        url: "https://github.com/organization/repository",
      },
    ],
  },

  // ============================================
  // BLOG ARTICLES
  // Share your writing and thought leadership
  // ============================================
  articles: [
    {
      title: "Article Title",
      category: "Category",
      previewGradient: "from-gray-800 to-black",
      summary: "Brief summary of the article content.",
      url: "https://blog.example.com/article-slug",
      date: "2024-01-15",
    },
  ],

  // ============================================
  // THEME & STYLING
  // Customize the look and feel
  // ============================================
  theme: {
    primaryColor: "#53d22d", // Hex color code for accent color
    darkMode: {
      enabled: true,
      default: "system", // Options: 'light', 'dark', 'system'
    },
    font: {
      heading: "system-ui, sans-serif",
      body: "system-ui, sans-serif",
    },
  },

  // ============================================
  // FEATURES
  // Toggle features on/off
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
  // Important for search engines and social sharing
  // ============================================
  seo: {
    title: "Your Name - Your Title",
    description:
      "Brief professional description for search engines and social media previews.",
    keywords: ["Your Skills", "Your Specialties", "Your Technologies"],
    ogImage: "/opengraph-image.jpg", // Place in /public folder
  },

  // ============================================
  // FOOTER
  // Customize footer content
  // ============================================
  footer: {
    text: "Built with Next.js & Tailwind CSS",
    showSocialLinks: true,
    showCopyright: true,
  },
};
