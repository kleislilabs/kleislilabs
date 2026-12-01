# KleisliLabs website (kleislilabs.com)

Marketing site, blog and AI readiness self-assessment for KleisliLabs. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS 4 and Markdown posts.

## Pages

| Route | What it is |
|---|---|
| `/` | Home: offer, services, latest posts |
| `/about` | What we do, how we work, principles, team (static server page) |
| `/contact` | Book a 30-minute call (Cal.com) or email from a template |
| `/ai-readiness` | Ten-question self-assessment with an indicative score |
| `/blog`, `/blog/[slug]` | Markdown posts with citation pills and hover previews |
| `/sitemap.xml` | Generated from post frontmatter (`src/app/sitemap.ts`) |
| `/.well-known/security.txt` | Security contact (update `Expires` yearly) |

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000 (Turbopack)
npm run lint
npm run build      # runs the citation prebuild, then next build
npm start          # serve the production build
```

## Project structure

```
kleislilabs/
├── posts/                      # Markdown posts (slug = file name)
├── public/
│   ├── previews/               # Citation preview JSON per post (build output, committed)
│   ├── logos/                  # Logo SVGs used by the site
│   ├── blog_assets/            # Post images
│   ├── robots.txt
│   └── .well-known/security.txt
├── brand/                      # Logo pack and about-us draft (not served)
├── scripts/
│   └── build-citation-previews.mjs
└── src/
    ├── app/                    # Routes, layouts, sitemap, API routes
    ├── components/
    │   ├── about/ ai-readiness/ blog/ home/ layout/
    │   ├── ui/                 # shadcn-style primitives (button, input, toast, logo...)
    │   └── CalCta.tsx          # Cal.com booking button (loads the embed on click)
    └── lib/
        ├── config.ts           # Site name, URL, navigation, social
        ├── seo.ts              # Metadata and JSON-LD helpers
        ├── posts.ts, post-service.ts
        ├── pdf-generator.ts    # Assessment summary (imported on demand)
        └── citations/, rehype-citations.ts
```

## Environment

Create `.env.local` (not committed). Every variable is optional for local development.

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, Open Graph, sitemap. Defaults to `https://kleislilabs.com`. |
| `RESEND_API_KEY` | Sending assessment emails through Resend. |
| `NOTIFICATION_EMAIL` | Inbox that receives assessment leads. |
| `GOOGLE_SHEETS_URL` | Optional webhook that stores assessment leads. |
| `FIRECRAWL_API_KEY` | Optional. Lets the prebuild fetch citation metadata. Without it, the prebuild reuses `public/previews/*.json`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_YANDEX_VERIFICATION`, `NEXT_PUBLIC_YAHOO_VERIFICATION` | Search console verification tags. |

## Writing a post

1. Add `posts/your-slug.md`. The file name becomes the URL.
2. Add frontmatter. `title` becomes the page H1 and the search-result title, so write it as the phrase a reader would search for (the site appends ` | KleisliLabs`; keep the whole title near 60 characters). `excerpt` becomes the meta description (140 to 155 characters).

```markdown
---
title: "Outsource AI development or hire in-house?"
date: "2025-07-28"
excerpt: "One or two sentences that work as a search-result description."
tags: ["AI", "Outsourcing"]
author: "Full Name"
---
```

3. Start the body with the first paragraph or an `##` heading. Do not repeat the title as `# Title`: the page already renders it as the only H1.
4. Cite sources with footnote lines and reference them in the text as `[^1]`:

```
[^1]: https://example.com/page
```

Consecutive citations on the same domain collapse into one pill such as `example.com +1`.

5. If you rename a post, add a permanent redirect in `next.config.ts` (see `/blog/invoice-processing`).

## Citation previews

- `npm run build` runs `scripts/build-citation-previews.mjs` first. It reads each post's `[^n]: URL` lines and writes `public/previews/[slug].json` (title, description, site logo).
- The post page does not inline this JSON. `CitationPreviewInit` fetches `/previews/[slug].json` the first time a reader hovers, taps or focuses a citation.
- To refresh one post: delete its JSON file and run `npm run build` with `FIRECRAWL_API_KEY` set.

## Content rules

The site targets EU B2B buyers, so claims must be verifiable.

- Do not publish client names, counts, savings, funding outcomes, uptime or accuracy figures unless a dated source exists and the client has agreed in writing.
- Write in British English with active voice. Avoid hype words such as transform, unlock, seamless, cutting-edge and revolutionise.
- Describe the assessment as an indicative self-assessment. It produces one total score and the same general guidance for every respondent.
- Keep the assessment copy in `src/app/ai-readiness/page.tsx` in line with the categories in `src/components/ai-readiness/assessment-questions.ts`.

## Conventions

- **Accessibility target:** WCAG 2.2 AA. Colour tokens live in `src/app/globals.css`. Body text needs 4.5:1, focus rings and input borders 3:1. Do not add infinite animations. Use `dark:` classes for theming, not a `mounted` check.
- **Loading:** third-party and heavy code loads on interaction. Cal.com is imported inside the click handler, the PDF generator inside the download handler, and the assessment form and results via `next/dynamic`. Keep new heavy dependencies out of the initial bundle.
- **Metadata:** every route sets its own title, description and Open Graph fields. Client pages (`/contact`, `/ai-readiness`) do it in a `layout.tsx` next to the page.
- **Structured data:** `Organization` (layout), `BlogPosting` and `BreadcrumbList` (posts). Add `legalName`, address, VAT ID or `sameAs` only after the owner confirms them.

## Deployment

Pushes to `main` trigger `.github/workflows/main.yml`, which calls a Vercel deploy hook. After a deploy that changes URLs, resubmit `/sitemap.xml` in Search Console.

## Pull requests

State what changed, why, and the evidence (build output or screenshots). Check `npm run lint` and `npm run build` pass. For visual changes, check light and dark mode and a 320 px wide viewport.

## Related docs

- `AI_ASSESSMENT_IMPLEMENTATION_SUMMARY.md`: assessment design notes (parts predate the current copy)
- `SETUP_ASSESSMENT_BACKEND.md`: email and lead storage setup
