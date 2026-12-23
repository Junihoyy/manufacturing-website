# INDUSTRAK — Manufacturing Website

A responsive company website concept for a precision manufacturing business. It introduces the company, its capabilities, industries, products, production process, quality approach, and contact/quote flow.

> **Demo content:** Company facts, people, milestones, and other business details currently shown on the site are fictional sample content. Replace them with verified information before using this as a real company website.

## Features

- Manufacturing-focused landing page with capability, process, industry, product, quality, news, and quote sections.
- Company profile page with vision, mission, values, milestones, facilities, and leadership.
- Responsive layouts and optimized local images using Next.js Image.
- Built with the Next.js App Router, React, TypeScript, and Tailwind CSS.

## Getting started

### Requirements

- Node.js 20.9 or later
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |

## Project structure

```text
src/
  app/                 App Router pages and global styles
  components/          Reusable page sections and UI components
public/
  images/              Site imagery
```

The main page is at `src/app/page.tsx`; the company profile is at `src/app/about/page.tsx`. Most homepage sections are composed from components in `src/components/`.

## Customize the site

1. Replace the sample company copy and data in the page components under `src/app/` and `src/components/`.
2. Replace the images in `public/images/` with assets you have permission to use. Keep the filenames in sync with their references in the components, or update those references.
3. Update contact details, quote links, metadata, and branding before deployment.
4. Run `npm run lint` and `npm run build` to validate your changes.

## Deployment

This is a Next.js application and can be deployed to any platform that supports Next.js. For Vercel, import the repository and use the default Next.js build settings.

## License

No license has been added yet. If you want others to reuse, modify, or redistribute this project, choose and add an appropriate license before publishing it as reusable open source.
