# INDUSTRAK — Corporate Website Template

A multi-page corporate website for a precision manufacturing company, built with Next.js and Tailwind CSS.

> **Note:** INDUSTRAK is a fictional company. All names, figures, products, news, and contact details are sample data for demonstration only.

![Home page preview](docs/screenshot-home.png)


## Pages

| Route | Content |
|---|---|
| `/` | Hero, stats, about, capabilities, process, industries, products, quality control, news, quote form |
| `/about` | Company profile, vision and mission, values, milestones, facilities, leadership |
| `/services` | Four services with scope and specifications, quote requirements, FAQ |
| `/products` | Product catalog with category filter |
| `/contact` | Contact channels, quote form, working hours, map |

## Features

- Responsive layout for mobile, tablet, and desktop
- Reusable UI components (page banner, call-to-action band, product card)
- Color, type, and radius tokens defined in `globals.css`
- SEO basics: page metadata, Open Graph image, sitemap, robots, favicon
- Custom 404 page

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## Getting Started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/Junihoyy/manufacturing-website.git
cd industrak-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To create a production build:

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used by the sitemap and robots file | `http://localhost:3000` |

## Project Structure

```
app/            Routes, metadata files, and global styles
components/     Sections, layout, and reusable UI
data/           Site content (company info, products, URL)
public/images/  Photos and icons
```

## Customization

- **Brand colors:** edit the variables at the top of `globals.css`.
- **Company info, stats, and services on Home:** `data/landing.ts`
- **Product catalog:** `data/products.ts`
- **Other page text:** the `page.tsx` file of each route

## Limitations

- The quote form has no backend. It opens the visitor's email app with the message filled in. Replace `sales@example.com` in `QuoteSection.tsx`.
- The map is a Google Maps embed of a general area.

## License

The source code is released under the [MIT License](LICENSE).

The INDUSTRAK name, logo, and images are not covered by the MIT License. Replace them with your own assets before using this template.
