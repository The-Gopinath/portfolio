# Gopinath S — Personal Portfolio

A clean, responsive, recruiter-focused engineering portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Visual design tokens, typography pairing, and UX/accessibility patterns follow recommendations from [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Quick Personalization Checklist

1. **Update URLs** in `src/data/portfolio.ts`:
   - `socials`: LinkedIn, GitHub, LeetCode, and HackerRank profile URLs.
   - `projects`: `githubUrl` (and optional `liveUrl`) for each of the 3 featured projects.
   - `certifications`: `verifyUrl` for AWS CLF-C02, AWS Academy Cloud Foundations, and C++ certification.
2. **Add Resume PDF**: Place your resume at `public/resume.pdf` so the **Download Resume** button serves it directly.
3. **Optional Portrait Photo**: Save a square, high-resolution portrait at `src/assets/profile.jpg`, then uncomment the import line at the top of `src/components/Hero.tsx` and assign `profilePhoto`.

## Deployment

Configured at root path `/` so it deploys directly to **Vercel**, **Netlify**, or **Cloudflare Pages** (`npm run build`, output directory: `dist`).
