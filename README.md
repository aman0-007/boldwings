<div align="center">

<img src="public/logo.png" alt="BoldWings logo" width="120" />

# BoldWings

**Where your dreams take flight**

A fast, responsive website for an aviation and hospitality training academy.

[![Deploy](https://github.com/aman0-007/boldwings/actions/workflows/deploy.yml/badge.svg)](https://github.com/aman0-007/boldwings/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-f9df54.svg)](LICENSE)

[**View the live site**](https://aman0-007.github.io/boldwings/)

</div>

![BoldWings on a laptop and a phone](.github/assets/social-preview.jpg)

> [!NOTE]
> **This site uses dummy data.** The contact details, addresses, fees, batch dates, mentors, student placements,
> testimonials and salary figures are made up for demonstration. They do not describe real people, results or offers,
> and airline and hotel names do not imply any partnership.

## About

BoldWings helps students prepare for careers in cabin crew, ground staff, airport operations and hotel management.
The site presents its courses, mentors and campus life, and makes it easy to send an enquiry from any device.

## Screenshots

| Home | Courses |
| --- | --- |
| ![Home page](.github/assets/home.jpg) | ![Courses page](.github/assets/courses.jpg) |
| **Life at BoldWings** | **Gallery** |
| ![Life at BoldWings page](.github/assets/life.jpg) | ![Gallery page](.github/assets/gallery.jpg) |

### On a phone

![Home, course, life and gallery pages on a phone](.github/assets/mobile.jpg)

## Pages

- **Home**: hero slideshow, featured courses, placements and testimonials
- **Team**: the mentors
- **Courses**: all courses, each with its own page and a PDF brochure
- **Life at BoldWings**: activities and a sample training day
- **Gallery**: photos with category filters, swipe and a slideshow
- **Contact**: enquiry form (opens the visitor's email app), campuses and a map

## Run it locally

Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/aman0-007/boldwings.git
cd boldwings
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

All of these hold dummy data for now. Replace it before using the site for real enquiries.

## Project structure

```text
.github/       Publishing workflow and README images
build/         Creates the course brochure PDFs
public/        Logo and link preview image
src/
  components/  Shared parts such as the header, hero and cards
  data/        Courses and gallery photos
  pages/       One file per page
  seo.ts       Page titles and descriptions
  site.ts      Contact details and menu
```

## Publishing

Every push to `master` is checked, built and published to GitHub Pages by
[`deploy.yml`](.github/workflows/deploy.yml). The build also creates a page file for every route, a sitemap and the
brochures.

## Built with

[React](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Vite](https://vite.dev),
[Tailwind CSS](https://tailwindcss.com) and [Framer Motion](https://motion.dev).

## License

The code is available under the [MIT License](LICENSE). The license does not cover the BoldWings name and logo, or the
airline and hotel names and logos, which belong to their owners. Photos are from [Unsplash](https://unsplash.com) and
follow the [Unsplash License](https://unsplash.com/license).
