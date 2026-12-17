# Hema Lakshmi R — Portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

    npm ci
    npm run dev
    npm run build    # single self-contained dist/index.html

## Deploy

In the repository, set **Settings → Pages → Source** to **GitHub Actions**.
Every push to `main` then builds and publishes the site.

## Edit content

| What | Where |
| --- | --- |
| Contact, LinkedIn, resume link, availability | `src/data/profile.ts` |
| Sample candidate chat | `src/data/candidateChat.ts` |
| Section content | `src/sections/` |

To add a resume, put the PDF in `public/` and set `resumeUrl` to `./<filename>.pdf`.

## Photo

Add it as `src/assets/profile.jpg` (or `.jpeg`, `.png`, `.webp`), commit and push. The badge picks it up automatically; until then it shows initials.
