# 🚀 Quick Start Guide

Get your personal CV website up and running in 5 minutes!

## Step 1: Fork or Clone This Repository

### Option A: Use as Template (Recommended)
1. Click the "Use this template" button at the top of the repository
2. Name your new repository (e.g., `my-cv-website`)
3. Clone your new repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/my-cv-website.git
   cd my-cv-website
   ```

### Option B: Fork
1. Click the "Fork" button at the top right
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/mycv.git
   cd mycv
   ```

---

## Step 2: Install Dependencies

```bash
npm install
```

---

## Step 3: Set Up Your Configuration

### Create your config file:
```bash
cp config.example.ts config.ts
```

### Edit `config.ts` with your information:

**Minimum required changes:**
1. **Personal Info** (lines 15-28):
   - Change `name`, `title`, `bio`
   - Update `avatar.url` with your photo
   - Add your `email`, `location`, `website`

2. **Social Links** (lines 33-56):
   - Update all URLs to your profiles
   - Set `show: false` for any you don't want to display

3. **Skills** (lines 76-115):
   - Replace with your actual skills
   - Keep the icon and color format

4. **Experience** (lines 120-149):
   - Add your work history
   - Use bullet points for achievements

5. **Projects** (lines 154-188):
   - Showcase your best work
   - Include live demo and code links

---

## Step 4: Add Your Assets

### Required Files:

1. **Avatar Image** (Optional - you can use a URL instead)
   - Place in `/public/avatar.jpg`
   - Recommended size: 400x400px
   - Update config: `avatar.url: "/avatar.jpg"`

2. **Resume PDF** (Optional)
   - Place in `/public/resume.pdf`
   - Update config: `resume.url: "/resume.pdf"`

3. **Open Graph Image** (Optional but recommended)
   - Place in `/public/opengraph-image.jpg`
   - Recommended size: 1200x630px
   - Used for social media previews

---

## Step 5: Set Up Environment Variables

### Create `.env.local` file:
```bash
cp .env.example .env.local
```

### Edit `.env.local` with your values:

**Required for basic functionality:**
```env
# Database (use Neon, Supabase, or any PostgreSQL)
DATABASE_URL="postgresql://..."

# App URL
APP_URL="http://localhost:3000"

# NextAuth Secret (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET="your-secret-here"

# GitHub OAuth (optional - for authentication features)
GITHUB_ID="your-github-oauth-id"
GITHUB_SECRET="your-github-oauth-secret"

# Stripe (optional - for payment features)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET_KEY="whsec_..."
STRIPE_SUBSCRIPTION_PRICE_ID="price_..."
```

**Note:** If you're just building a CV site without authentication or payments, you can use dummy values for now.

---

## Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Step 7: Customize Further (Optional)

### Hide Sections You Don't Need

In `config.ts`, set features to `false`:

```typescript
features: {
  showContributions: false,  // Hide if you don't have open source contributions
  showBlog: false,           // Hide if you don't have a blog
  showProjects: true,        // Keep your projects
  showSkills: true,
  showExperience: true,
  languageSwitcher: false,   // Hide if you only use one language
  themeSwitcher: true,
}
```

### Change Theme Colors

```typescript
theme: {
  primaryColor: "#your-color-hex",  // Your brand color
  darkMode: {
    enabled: true,
    default: "dark",  // or "light" or "system"
  },
}
```

### Add Translations (Optional)

Edit language files in `/messages`:
- `/messages/en.json` - English
- `/messages/pl.json` - Polish

---

## Step 8: Deploy to Vercel

### Quick Deploy:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Add environment variables
6. Click "Deploy"

### Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

---

## 🎨 Customization Checklist

- [ ] Updated personal information
- [ ] Added your avatar image
- [ ] Updated social links
- [ ] Added your skills
- [ ] Added work experience
- [ ] Added projects
- [ ] Added resume PDF (optional)
- [ ] Created Open Graph image (optional)
- [ ] Set up environment variables
- [ ] Customized theme colors
- [ ] Hidden unused sections
- [ ] Tested on mobile and desktop
- [ ] Deployed to production

---

## 📚 Next Steps

- Read the full [Configuration Guide](./CONFIGURATION.md) for detailed options
- Check out [Tailwind CSS docs](https://tailwindcss.com) for styling
- Explore [Lucide Icons](https://lucide.dev) for more icon options
- Set up custom domain on Vercel

---

## 🆘 Common Issues

### "Module not found" errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### Changes not showing up
```bash
# Restart the dev server
# Press Ctrl+C, then run:
npm run dev
```

### TypeScript errors in config
- Make sure all required fields are filled
- Check that icon names match available options
- Verify color classes are valid Tailwind colors

### Database connection errors
- Check your `DATABASE_URL` in `.env.local`
- Run migrations: `npm run db:push`

---

## 🎉 You're Done!

Your CV website is now ready. Share it with the world! 🌍

**Need more help?** Check the [Configuration Guide](./CONFIGURATION.md) or open an issue on GitHub.

