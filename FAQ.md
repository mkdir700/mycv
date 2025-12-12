# ❓ Frequently Asked Questions (FAQ)

## General Questions

### What is this project?

This is a professional CV/portfolio website template built with Next.js. It features a simple configuration system that lets you customize your entire website by editing a single file (`config.ts`).

### Do I need to know how to code?

Basic knowledge is helpful, but not required! You mainly need to:
- Edit a configuration file (similar to filling out a form)
- Run a few terminal commands
- Deploy to a hosting platform

The configuration file is well-documented with examples.

### Is this free to use?

Yes! This is an open-source project. You can fork it, customize it, and use it for your personal CV website.

---

## Configuration Questions

### Where do I configure my CV content?

All configuration is in the `config.ts` file in the root directory. If it doesn't exist, create it from the example:

```bash
cp config.example.ts config.ts
```

### What if I make a mistake in the configuration?

TypeScript will catch most errors before you even run the site. You can also run:

```bash
npm run validate-config
```

This will check your configuration and provide helpful error messages.

### Can I hide sections I don't need?

Yes! Use the `features` section in your config:

```typescript
features: {
  showContributions: false,  // Hide contributions section
  showBlog: false,           // Hide blog section
  showProjects: true,        // Show projects section
  // ... etc
}
```

### How do I change the color scheme?

Edit the `theme` section in `config.ts`:

```typescript
theme: {
  primaryColor: "#your-hex-color",
  darkMode: {
    enabled: true,
    default: "dark"  // or "light" or "system"
  }
}
```

---

## Content Questions

### How do I add my photo?

Two options:

1. **Use a URL** (recommended for external images):
   ```typescript
   avatar: {
     url: "https://your-image-url.com/photo.jpg",
     alt: "Your Name"
   }
   ```

2. **Use a local file**:
   - Place your image in `/public/avatar.jpg`
   - Update config:
     ```typescript
     avatar: {
       url: "/avatar.jpg",
       alt: "Your Name"
     }
     ```

### How do I add my resume PDF?

1. Place your PDF in `/public/resume.pdf`
2. Update config:
   ```typescript
   resume: {
     enabled: true,
     url: "/resume.pdf",
     buttonText: "Download CV"
   }
   ```

### What icons are available for skills?

Available icons:
- `Sparkles` - For dynamic/modern tech
- `Code2` - For programming languages
- `Terminal` - For CLI tools
- `Wand2` - For creative tools
- `LayoutTemplate` - For frameworks
- `Globe2` - For web technologies
- `DatabaseIcon` - For databases

See [Lucide Icons](https://lucide.dev) for the full library.

### How do I add more projects?

Add to the `projects` array in `config.ts`:

```typescript
projects: [
  {
    title: "Your Project",
    description: "What it does",
    tags: ["Tech1", "Tech2"],
    imageGradient: "from-blue-900 to-purple-900",
    links: [
      { href: "https://demo.com", label: "Live Demo" },
      { href: "https://github.com/you/project", label: "Code" }
    ]
  },
  // Add more projects here
]
```

---

## Technical Questions

### What technologies does this use?

- **Framework**: Next.js 15 (React 19)
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **UI Components**: Shadcn/ui
- **Icons**: Lucide
- **Database**: PostgreSQL (via Drizzle ORM)
- **Auth**: NextAuth (optional)
- **Payments**: Stripe (optional)

### Do I need a database?

For a basic CV website, you don't need a database. The database is only required if you want to use:
- Authentication features
- Payment features
- Dynamic content management

You can use dummy values in `.env.local` for development.

### How do I deploy this?

**Recommended: Vercel**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

**Other options:**
- Netlify
- AWS Amplify
- Any Node.js hosting

See [QUICKSTART.md](./QUICKSTART.md) for detailed deployment instructions.

### Can I use a custom domain?

Yes! Most hosting providers (Vercel, Netlify, etc.) allow you to add custom domains. Check their documentation for instructions.

---

## Customization Questions

### Can I add custom sections?

Yes, but this requires some coding:

1. Create a new component in `/src/components/cv/sections/`
2. Add configuration types in `/src/lib/types/cv-config.ts`
3. Update `config.ts` with your new section data
4. Import and use the component in `/src/app/[locale]/page.tsx`

### Can I change the layout?

Yes! The layout is defined in `/src/app/[locale]/page.tsx`. You can:
- Reorder sections
- Change spacing
- Modify the grid layout
- Add new sections

### How do I add more languages?

1. Create a new JSON file in `/messages/` (e.g., `fr.json` for French)
2. Copy content from `en.json` and translate
3. Update `/src/i18n/routing.ts`:
   ```typescript
   locales: ["en", "pl", "fr"],  // Add your language
   ```

---

## Troubleshooting

### My changes aren't showing up

1. **Restart the dev server**:
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```

2. **Clear browser cache**: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

3. **Check for errors**: Look at the terminal and browser console

### I'm getting TypeScript errors

1. **Check required fields**: Make sure all required fields in the config are filled
2. **Validate your config**:
   ```bash
   npm run validate-config
   ```
3. **Check types**: Ensure icon names and color classes are valid

### Images aren't loading

1. **Check the path**: 
   - External URLs should start with `https://`
   - Local files should start with `/` and be in `/public/`

2. **Check file exists**: Make sure the file is actually in the `/public/` folder

3. **Check file size**: Large images may take time to load

### Build fails

1. **Check for errors**:
   ```bash
   npm run typecheck
   npm run lint
   ```

2. **Clear cache and rebuild**:
   ```bash
   rm -rf .next
   npm run build
   ```

3. **Check environment variables**: Make sure all required env vars are set

---

## Performance Questions

### How do I optimize images?

1. **Use appropriate sizes**:
   - Avatar: 400x400px
   - OG Image: 1200x630px

2. **Compress images**: Use tools like [TinyPNG](https://tinypng.com)

3. **Use WebP format**: Better compression than JPEG/PNG

### How do I improve SEO?

1. **Fill out SEO config**:
   ```typescript
   seo: {
     title: "Your Name - Your Title",
     description: "Compelling description",
     keywords: ["skill1", "skill2"],
     ogImage: "/og-image.jpg"
   }
   ```

2. **Create an Open Graph image**: 1200x630px with your name and title

3. **Use descriptive content**: Write clear, keyword-rich descriptions

4. **Submit to search engines**: Use Google Search Console

---

## Support Questions

### Where can I get help?

1. **Documentation**:
   - [QUICKSTART.md](./QUICKSTART.md)
   - [CONFIGURATION.md](./CONFIGURATION.md)
   - [README.CONFIG.md](./README.CONFIG.md)

2. **GitHub Issues**: Open an issue for bugs or questions

3. **Community**: Check existing issues for solutions

### How do I report a bug?

1. Go to the GitHub repository
2. Click "Issues" → "New Issue"
3. Describe the bug with:
   - What you expected
   - What actually happened
   - Steps to reproduce
   - Your environment (OS, Node version, etc.)

### Can I contribute?

Yes! Contributions are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

---

## License Questions

### Can I use this for commercial purposes?

Check the LICENSE.md file for specific terms. Generally, open-source licenses allow commercial use.

### Do I need to credit the original author?

Check the LICENSE.md file. Many open-source licenses require attribution.

### Can I modify the code?

Yes! That's the whole point. Fork it, customize it, make it yours.

---

**Still have questions?** Open an issue on GitHub or check the documentation!

