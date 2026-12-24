# BoldWings

Website for BoldWings, an aviation and hospitality training academy.

**Live site:** https://aman0-007.github.io/boldwings/

![BoldWings](public/og-image.jpg)

## Pages

- **Home**: hero slideshow, featured courses, placements and testimonials
- **Team**: the mentors
- **Courses**: all courses, each with its own page and a PDF brochure
- **Life at BoldWings**: activities and a sample training day
- **Gallery**: photos with category filters, swipe and a slideshow
- **Contact**: enquiry form (opens the visitor's email app), campuses and a map

## Run it locally

Needs Node.js 22.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run lint` | Checks the code for problems |
| `npm run build` | Checks types and builds the site into `dist` |
| `npm run preview` | Serves the built site |

## Change the content

| To change | Edit |
| --- | --- |
| Email, phones, addresses, social links, opening hours, map | `src/site.ts` |
| Courses, fees, batch dates | `src/data/courses.ts` |
| Gallery photos | `src/data/gallery.ts` |
| Mentors | `src/pages/Team.tsx` |
| Placement cards | `src/components/PlacementHighlights.tsx` |
| Page titles and search descriptions | `src/seo.ts` |

The contact details, fees, batch dates and people shown are sample data. Replace them before using the site for
real enquiries.

## Publishing

Every push to `master` is checked, built and published by `.github/workflows/deploy.yml`.

In the repository, **Settings > Pages > Source** should be set to **GitHub Actions**.

## Built with

React, TypeScript, Vite, Tailwind CSS and Framer Motion. Photos are from [Unsplash](https://unsplash.com).
