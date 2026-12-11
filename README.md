# Subhadip Datta — Portfolio Website

Modern, fast, and accessible portfolio built with **Astro** + **Tailwind CSS**, deployed on **GitHub Pages**.

## Features

- 🚀 **Astro 4** — Island architecture, partial hydration, blazing fast
- 🎨 **Tailwind CSS** — Utility-first styling with dark mode
- 📝 **MDX Blog** — Write posts in Markdown with components
- 💬 **Giscus Comments** — GitHub Discussions-powered comments
- 🔍 **SEO Optimized** — Meta tags, Open Graph, JSON-LD, sitemap, RSS
- ♿ **Accessible** — Semantic HTML, ARIA labels, focus management
- 🌙 **Dark Mode** — System preference + manual toggle (persisted)
- 📱 **Responsive** — Mobile-first, works on all devices

## Pages

- `/` — Home with hero, about, research interests, featured works, testimonials, blog preview
- `/profile` — Experience, education, publications, open-source tools, reviewer roles, testimonials
- `/works` — Project showcase (6 projects with images, tags, links)
- `/services` — BhuCognito Solutions services, engagement models, FAQ, trust metrics
- `/blog` — Blog index with category filtering
- `/blog/[slug]` — Individual blog posts with MDX, share buttons, comments
- `/contact` — Contact form (Formspree), direct email, social links

## Getting Started

### Prerequisites

- Node.js 18+
- npm/pnpm/yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```
Open http://localhost:4321

### Build

```bash
npm run build
```
Output in `./dist/`

### Preview Build

```bash
npm run preview
```

## Deployment

### GitHub Pages (Automatic)

1. Push to `main` branch
2. GitHub Actions workflow builds and deploys to GitHub Pages
3. Site live at `https://subhadipdatta.github.io`

### Manual Deploy

```bash
npm run build
# Deploy `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, etc.)
```

## Content Management

### Adding a Blog Post

1. Create `.mdx` file in `src/content/blog/`
2. Use front-matter template:

```mdx
---
title: "Your Post Title"
description: "One-sentence summary for SEO/social"
pubDate: 2026-12-15
author: "Subhadip Datta"
categories: ["Remote Sensing and GIS", "Tutorials"]
tags: ["Sentinel-1", "Python", "Google Earth Engine"]
readTime: "8 min"
coverImage: "/images/blog/your-post/cover.jpg"
coverAlt: "Description for accessibility"
draft: false
---

Your content here...
```

3. Add images to `public/images/blog/your-post/`
4. Commit and push — auto-deploys!

### Updating Content

Edit JSON files in `src/content/`:
- `works.json` — Projects showcase
- `services.json` — BhuCognito services
- `testimonials.json` — LinkedIn reviews
- `experience.json` — Work history
- `publications.json` — Publications
- `tools.json` — Open-source packages
- `education.json` — Education

### CV/Resume

Replace `public/cv.pdf` with your updated PDF.

### Profile Photo

Add `public/images/headshot.jpg` (recommended: 400x400px)

### Project Images

Add 6 images to `public/images/works/`:
- `urban-forests.jpg`
- `sentinel1-moisture.jpg`
- `bihar-water.jpg`
- `saranda-forest.jpg`
- `gait-biomass.jpg`
- `opensource-tools.jpg`

Recommended: 800x600px, WebP or JPEG.

## Configuration

### Site Config

Edit `src/utils/constants.ts` for:
- Site metadata
- Social links
- Navigation
- Email

### Giscus Comments

Update `src/components/Giscus.astro` with your repo/discussion IDs from [giscus.app](https://giscus.app).

### Formspree Contact Form

Update `formspreeId` in `src/pages/contact.astro` and `src/components/ContactForm.astro` with your Formspree form ID.

## Tech Stack

- **Framework**: Astro 4
- **Styling**: Tailwind CSS 3
- **Content**: MDX, JSON
- **Deployment**: GitHub Actions → GitHub Pages
- **Comments**: Giscus (GitHub Discussions)
- **Forms**: Formspree
- **Fonts**: Inter + Source Serif 4 (Google Fonts)
- **Icons**: Inline SVG

## License

MIT — Feel free to use as a template for your own portfolio!

---

Built with ❤️ by Subhadip Datta