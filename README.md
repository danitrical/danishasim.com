# My Personal Portfolio Website

Personal portfolio site for Danish Asim, built with Next.js (App Router) and Tailwind CSS. It showcases projects, experience, skills, certifications, and contact CTAs with a clean, glassy UI and subtle motion.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS

## Features

- Modular section-based layout (Hero, About, Experience, Skills, Projects, Certifications)
- Projects grid and dedicated `/projects` page
- Reusable UI components (Heading, Text, GlassCard, Reveal)
- Scroll-triggered reveal animations
- Responsive header with mobile sidebar navigation

## Getting Started

Install dependencies and run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run production server
npm run lint     # lint
```

## Project Structure

- `app/` - Next.js app routes, layout, global styles
- `components/` - UI + section components
- `data/` - project data, skills, and content
- `public/` - static assets (images, icons)

## Customization

- Update project entries in `data/projects.ts`
- Update social links in `data/social.ts`
- Edit section layouts in `components/section/`

## Deploy

Deploy to Vercel or any platform that supports Next.js. For Vercel, import the repo and deploy with default settings.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

