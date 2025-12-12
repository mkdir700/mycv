<a href="https://next-starter-skolaczk.vercel.app/">
<img src="/public/opengraph-image.jpg" alt="thumbnail">
</a>
<p align="center">
  <a href="#-features"><strong>Features</strong></a> ·
  <a href="#-configuration-system"><strong>Configuration</strong></a> ·
  <a href="#-deployment"><strong>Deployment</strong></a> ·
  <a href="#-getting-started"><strong>Getting started</strong></a> ·
  <a href="#%EF%B8%8F-scripts-overview"><strong>Scripts overview</strong></a> ·
  <a href="#-contribution"><strong>Contribution</strong></a> ·
  <a href="#%EF%B8%8F-support"><strong>Support</strong></a>
</p>

> **🎯 Personal CV Website Template** - Fork this repository and customize your professional CV website in minutes using our simple configuration system!

## 🎉 Features

### 🎯 CV-Specific Features
- ⚙️ **Single-File Configuration** - Edit `config.ts` to customize your entire CV website
- 📝 **Type-Safe Config** - TypeScript ensures your configuration is always valid
- 🎨 **Easy Customization** - No code changes needed, just update your data
- 🔄 **Hot Reload** - See changes instantly during development
- 📱 **Fully Responsive** - Looks great on all devices
- 🌓 **Dark Mode** - Built-in theme switcher
- 🌍 **Multi-language** - i18n support out of the box
- 🎭 **Professional Sections** - Skills, Experience, Projects, Blog, Contributions
- 📄 **Resume Download** - Let visitors download your CV as PDF
- 🔗 **Social Links** - GitHub, LinkedIn, Twitter, Email integration

### 🛠️ Technical Features
- 🚀 Next.js 15 (App router)
- ⚛️ React 19
- 📘 Typescript
- 🎨 Tailwind CSS 4 - Class sorting, merging and linting
- 🛠️ Shadcn/ui - Customizable UI components
- 🔍 Zod - Schema validation library
- 🧪 Jest & React Testing Library - Configured for unit testing
- 🎭 Playwright - Configured for e2e testing
- 📈 Absolute Import & Path Alias - Import components using `@/` prefix
- 💅 Prettier - Code formatter
- 🧹 Eslint - Code linting tool
- 🐶 Husky & Lint Staged - Run scripts on your staged files before they are committed
- 🔹 Icons - From Lucide
- 🌑 Dark mode - With next-themes
- 📝 Commitlint - Lint your git commits
- 🤖 Github actions - Lint your code on PR
- ⚙️ T3-env - Manage your environment variables
- 🗺️ Sitemap & robots.txt
- 💯 Perfect Lighthouse score
- 🌐 I18n with next-intl

## ⚙️ Configuration System

This template features a **powerful configuration system** that lets you customize your entire CV website by editing a single file: `config.ts`

### 📚 Documentation

- **[Quick Start Guide](./QUICKSTART.md)** - Get your CV site running in 5 minutes
- **[Configuration Guide](./CONFIGURATION.md)** - Detailed documentation of all options
- **[Configuration System Overview](./README.CONFIG.md)** - Learn how the config system works

### 🎯 Quick Configuration

1. **Copy the example config:**
   ```bash
   cp config.example.ts config.ts
   ```

2. **Edit `config.ts` with your information:**
   ```typescript
   export const cvConfig: CVConfig = {
     personal: {
       name: "Your Name",
       title: "Your Title",
       bio: "Your bio...",
       // ... more fields
     },
     skills: [ /* your skills */ ],
     experiences: [ /* your work history */ ],
     projects: [ /* your projects */ ],
     // ... and more
   }
   ```

3. **Run the dev server:**
   ```bash
   npm run dev
   ```

That's it! Your personalized CV website is ready. 🎉

### 🎨 What You Can Configure

- ✅ Personal information (name, title, bio, avatar)
- ✅ Social links (GitHub, LinkedIn, Twitter, Email)
- ✅ Skills with custom icons and colors
- ✅ Work experience with achievements
- ✅ Projects with live demos and source code links
- ✅ Open source contributions
- ✅ Blog articles
- ✅ Theme colors and dark mode
- ✅ SEO metadata
- ✅ Feature toggles (show/hide sections)
- ✅ Resume download button
- ✅ Footer content

See the [Configuration Guide](./CONFIGURATION.md) for all available options.

## 🚀 Deployment
Easily deploy your Next.js app with <a href="https://vercel.com/">Vercel</a> by clicking the button below:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Skolaczk/next-starter)

## 🎯 Getting started
### 1. Clone this template in one of three ways

1. Using this repository as template

   ![use-this-template-button](https://github.com/Skolaczk/next-starter/assets/76774237/f25c9a29-41de-4865-aa38-c032b9346169)

2. Using `create-next-app`

   ```bash
   npx create-next-app -e https://github.com/Skolaczk/next-starter my-project-name
   ```

3. Using `git clone`

   ```bash
   git clone https://github.com/Skolaczk/next-starter my-project-name
   ```
### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables
Create `.env` file and set env variables from `.env.example` file.

### 4. Prepare husky
It is required if you want husky to work

```bash
npm run prepare
```

### 5. Run the dev server

You can start the server using this command:

```bash
npm run dev
```

and open http://localhost:3000/ to see this app.

## 📁 Project structure

```bash
.
├── .github                         # GitHub folder
├── .husky                          # Husky configuration
├── prisma                          # Prisma schema and migrations
├── public                          # Public assets folder
└── src
    ├── __tests__                   # Unit and e2e tests
    ├── actions                     # Server actions
    ├── app                         # Next JS App (App Router)
    ├── components                  # React components
    ├── lib                         # Functions and utilities
    ├── styles                      # Styles folder
    └── env.mjs                     # Env variables config file
```

## ⚙️ Scripts overview
The following scripts are available in the `package.json`:
- `dev`: Run development server
- `build`: Build the app
- `start`: Run production server
- `preview`: Run `build` and `start` commands together
- `lint`: Lint the code using Eslint
- `lint:fix`: Fix linting errors
- `format:check`: Checks the code for proper formatting
- `format:write`: Fix formatting issues
- `typecheck`: Type-check TypeScript without emitting files
- `test`: Run unit tests
- `test:watch`: Run unit tests in watch mode
- `e2e`: Run end-to-end tests
- `e2e:ui`: Run end-to-end tests with UI
- `postbuild`: Generate sitemap
- `prepare`: Install Husky for managing Git hooks

## 🤝 Contribution
To contribute, please follow these steps:
1. Fork the repository.
2. Create a new branch.
3. Make your changes, and commit them.
4. Push your changes to the forked repository.
5. Create a pull request.

## ❤️ Support

If you liked the project, I will appreciate if you leave a star. 🌟😊
