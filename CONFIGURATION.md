# 📝 CV Website Configuration Guide

This guide will help you customize your CV website by editing the `config.ts` file.

## 🚀 Quick Start

1. **Copy the example configuration:**
   ```bash
   cp config.example.ts config.ts
   ```

2. **Edit `config.ts` with your information**

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **View your site at** `http://localhost:3000`

---

## 📋 Configuration Sections

### 1. Personal Information

```typescript
personal: {
  name: "Your Name",
  title: "Your Professional Title",
  bio: "A brief description about yourself...",
  avatar: {
    url: "https://your-image-url.com/avatar.jpg",
    alt: "Your Name's portrait",
  },
  email: "your.email@example.com",
  location: "Your City, Country",
  website: "https://yourwebsite.com",
}
```

**Tips:**
- Keep your bio under 200 characters for best display
- Use a square image (400x400px or larger) for the avatar
- You can place your avatar in `/public/avatar.jpg` and use `url: "/avatar.jpg"`

---

### 2. Social Links

```typescript
social: {
  github: {
    url: "https://github.com/yourusername",
    username: "yourusername",
    show: true, // Set to false to hide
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
}
```

**Tips:**
- Set `show: false` for any social link you don't want to display
- Make sure URLs are complete and valid

---

### 3. Resume Download

```typescript
resume: {
  enabled: true,
  url: "/your-resume.pdf",
  buttonText: "Download CV",
}
```

**Tips:**
- Place your PDF file in the `/public` folder
- Set `enabled: false` to hide the download button
- Recommended file size: under 2MB

---

### 4. Navigation

```typescript
navigation: [
  { label: "About", href: "#about", show: true },
  { label: "Skills", href: "#skills", show: true },
  { label: "Experience", href: "#experience", show: true },
  { label: "Projects", href: "#projects", show: true },
  { label: "Contributions", href: "#contributions", show: true },
  { label: "Blog", href: "#blog", show: true },
]
```

**Tips:**
- Set `show: false` to hide specific navigation items
- The `href` should match the section IDs in your page
- Order matters - items appear in the order listed

---

### 5. Skills

```typescript
skills: [
  {
    title: "Core Technologies",
    items: [
      { label: "JavaScript", icon: "Sparkles", color: "amber-500" },
      { label: "TypeScript", icon: "Code2", color: "blue-500" },
    ],
  },
]
```

**Available Icons:**
- `Sparkles` - For dynamic/modern technologies
- `Code2` - For programming languages
- `Terminal` - For CLI tools and backend
- `Wand2` - For creative/design tools
- `LayoutTemplate` - For frameworks
- `Globe2` - For web technologies
- `DatabaseIcon` - For databases

**Available Colors:**
Use any Tailwind color class:
- `blue-500`, `emerald-600`, `purple-500`, `amber-500`
- `red-500`, `pink-500`, `cyan-500`, `orange-500`
- `slate-900`, `gray-700`, etc.

---

### 6. Work Experience

```typescript
experiences: [
  {
    role: "Senior Developer",
    company: "Tech Company",
    period: "2021 — Present",
    location: "San Francisco, CA",
    featured: true, // Highlights this experience
    bullets: [
      "Achievement 1 with metrics",
      "Achievement 2 with impact",
      "Achievement 3 with results",
    ],
    tech: ["React", "Node.js", "AWS"],
  },
]
```

**Tips:**
- Use action verbs: "Built", "Led", "Improved", "Reduced"
- Include metrics when possible: "Increased by 40%", "Reduced by 2 hours"
- Set `featured: true` for your most important roles
- List 3-5 bullet points per role

---

### 7. Projects

```typescript
projects: [
  {
    title: "Project Name",
    description: "What the project does and its impact",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    imageGradient: "from-blue-900 via-purple-800 to-pink-900",
    links: [
      { href: "https://demo.com", label: "Live Demo" },
      { href: "https://github.com/you/project", label: "Source Code" },
    ],
  },
]
```

**Gradient Options:**
- `from-slate-900 via-gray-700 to-emerald-700`
- `from-emerald-900 via-gray-800 to-black`
- `from-purple-900 via-indigo-800 to-blue-900`
- `from-pink-900 via-rose-800 to-red-900`
- Create your own using Tailwind gradient classes!

---

### 8. Open Source Contributions

```typescript
contributions: {
  enabled: true, // Set to false to hide this section
  items: [
    {
      repo: "vercel/next.js",
      summary: "What you contributed",
      stars: "122k",
      issues: "42 issues",
      url: "https://github.com/vercel/next.js",
    },
  ],
}
```

---

### 9. Blog Articles

```typescript
articles: [
  {
    title: "Article Title",
    category: "Engineering", // or "Tutorial", "Career", etc.
    previewGradient: "from-gray-800 to-black",
    summary: "Brief summary of the article",
    url: "https://your-blog.com/article",
    date: "2024-01-15",
  },
]
```

---

### 10. Theme & Styling

```typescript
theme: {
  primaryColor: "#53d22d", // Your brand color
  darkMode: {
    enabled: true,
    default: "system", // 'light', 'dark', or 'system'
  },
  font: {
    heading: "system-ui, sans-serif",
    body: "system-ui, sans-serif",
  },
}
```

**Tips:**
- Use a color picker to find your perfect brand color
- `system` respects user's OS preference
- You can use Google Fonts by importing them in your CSS

---

### 11. Features Toggle

```typescript
features: {
  showContributions: true,
  showBlog: true,
  showProjects: true,
  showSkills: true,
  showExperience: true,
  languageSwitcher: true,
  themeSwitcher: true,
}
```

**Tips:**
- Set any feature to `false` to hide that section
- Useful for gradually building your site

---

### 12. SEO & Metadata

```typescript
seo: {
  title: "Your Name - Your Title",
  description: "Your professional description for search engines",
  keywords: ["Skill 1", "Skill 2", "Industry"],
  ogImage: "/opengraph-image.jpg", // 1200x630px recommended
}
```

**Tips:**
- Keep title under 60 characters
- Keep description under 160 characters
- Create an Open Graph image (1200x630px) for social sharing
- Place the image in `/public` folder

---

### 13. Footer

```typescript
footer: {
  text: "Built with Next.js & Tailwind CSS",
  showSocialLinks: true,
  showCopyright: true,
}
```

---

## 🎨 Customization Tips

### Choosing Colors

1. **Primary Color**: Pick a color that represents your brand
   - Use tools like [Coolors](https://coolors.co/) or [Adobe Color](https://color.adobe.com/)
   
2. **Gradients**: Combine complementary colors
   - Dark to light: `from-gray-900 to-gray-700`
   - Colorful: `from-purple-900 via-pink-800 to-red-900`

### Writing Effective Content

1. **Bio**: Focus on what makes you unique
2. **Experience**: Use the STAR method (Situation, Task, Action, Result)
3. **Projects**: Highlight the problem solved and impact
4. **Articles**: Write engaging summaries that make people want to click

### Images

1. **Avatar**: Professional headshot, square format
2. **OG Image**: Create a branded image with your name and title
3. **Optimize**: Use tools like [TinyPNG](https://tinypng.com/) to compress images

---

## 🔧 Advanced Configuration

### Adding Custom Sections

You can extend the configuration by:
1. Adding new fields to `cv-config.ts` types
2. Creating new components in `/src/components/cv/sections`
3. Importing and using them in `/src/app/[locale]/page.tsx`

### Internationalization

The site supports multiple languages. Edit translation files in `/messages`:
- `/messages/en.json` - English
- `/messages/pl.json` - Polish
- Add more languages by creating new JSON files

---

## 📚 Resources

- [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors)
- [Lucide Icons](https://lucide.dev/) - Icon library used
- [Next.js Documentation](https://nextjs.org/docs)
- [Open Graph Image Guide](https://www.opengraph.xyz/)

---

## 🆘 Troubleshooting

**Issue**: Changes not showing up
- **Solution**: Restart the dev server (`npm run dev`)

**Issue**: TypeScript errors
- **Solution**: Make sure all required fields are filled in `config.ts`

**Issue**: Images not loading
- **Solution**: Check that images are in `/public` folder and paths start with `/`

---

## 📞 Need Help?

If you encounter any issues:
1. Check this guide thoroughly
2. Review the `config.example.ts` file
3. Open an issue on GitHub
4. Check existing issues for solutions

---

**Happy customizing! 🎉**

