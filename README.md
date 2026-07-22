# Carlton Ayebare — Developer Portfolio

A responsive, content-driven portfolio for software developer Carlton Ayebare. It uses verified material from the included CV and clearly labels the one editable project placeholder. The visual system is intentionally restrained: warm white, deep green, strong typography, square edges and light motion.

## Stack

- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 plus a custom design system in `app/globals.css`
- Framer Motion, Lucide React, React Hook Form and Zod
- ESLint and Prettier

## Run locally

Requires a current Node.js LTS release (Node 20.9+; Node 22 or 24 recommended) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Production checks:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

On Windows PowerShell, replace the `cp` command with `Copy-Item .env.example .env.local`.

## Content and structure

- `data/site-config.ts`: name, title, biography, contact details, social links, availability, CV and site URL
- `data/projects.ts`: project case studies and categories
- `data/experience.ts`: education, virtual experience and leadership
- `data/skills.ts` and `data/services.ts`: capabilities and client services
- `components/sections`: homepage sections
- `components/ui`: reusable animated section, buttons, headings, social links and project cards
- `app/projects/[slug]`: statically generated detail pages
- `app/api/contact`: validated form proxy
- `public/projects`: local lightweight project artwork

## Personalise the site

1. Update all values in `data/site-config.ts`. Keep full `https://` URLs for GitHub and LinkedIn.
2. Replace `public/favicon.svg` and `public/og-image.svg` with branded assets (if switching to PNG/JPG, update `app/layout.tsx`).
3. The hero currently uses a designed initials panel because no photograph was supplied. Add a photo under `public/profile/` and update `components/sections/hero.tsx` if desired.
4. Replace the included CV at `public/Ayebare-Carlton-Turibarungi-CV.pdf` if your CV changes.
5. Replace project SVGs in `public/projects/` with real screenshots, retaining filenames or updating each project’s `image` field. Prefer WebP or AVIF around 1600px wide.
6. Replace the `Identity Verification System` placeholder in `data/projects.ts`, or remove it until the content is verified.

### Add a project

Duplicate an object in `data/projects.ts`, give it a unique URL-safe `slug`, add its local image and complete every field. The project card, filter, sitemap, static route, metadata and next-project navigation update automatically.

### Add experience

Add an object to `data/experience.ts`. Describe only verifiable responsibilities and contributions; technology tags are optional.

## Contact form

The form validates in the browser and again in the API route. Delivery is intentionally disabled until an endpoint is configured—no secret or key is committed.

For Formspree, create a form and add this to `.env.local` and to Vercel’s environment variables:

```env
CONTACT_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

The API route can also forward to another JSON-compatible form endpoint. If using Resend instead, replace the forwarding request in `app/api/contact/route.ts` with the Resend SDK and keep its API key server-only.

## Deploy to Vercel

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repository and keep the detected Next.js defaults.
3. Add `CONTACT_FORM_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` under Project Settings → Environment Variables.
4. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the final production URL and redeploy so canonical, sitemap and social metadata are correct.

For a custom domain, open Project Settings → Domains, add the domain and follow Vercel’s DNS records. Set the preferred domain as primary, update `NEXT_PUBLIC_SITE_URL` and redeploy.

## Notes

- External source/demo links are omitted until real URLs are supplied, so the shipped UI contains no knowingly broken placeholder links.
- The included PDF is copied into `public/` for the Download CV link. Keep the root copy only if you want it as source material.
- Motion respects `prefers-reduced-motion`; navigation and forms are keyboard accessible; metadata, JSON-LD, robots and sitemap are included.
