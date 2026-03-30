# My Tech Store

![App Preview](https://imgix.cosmicjs.com/2db28f80-2c87-11f1-a673-651b248ccb06-autopilot-photo-1505740420928-5e560c06d30e-1774909452401.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive e-commerce storefront for tech products, powered by [Cosmic](https://www.cosmicjs.com) CMS. Browse cutting-edge technology products, explore categories, and read verified customer reviews — all managed through the Cosmic dashboard.

## Features

- 🛍️ **Product Catalog** — Dynamic product listings with images, pricing, sale badges, and inventory status
- 🏷️ **Category System** — Browse products organized by tech categories
- ⭐ **Customer Reviews** — Star ratings with verified purchase badges
- 🌟 **Featured Products** — Highlighted products on the homepage
- 📱 **Fully Responsive** — Beautiful on mobile, tablet, and desktop
- 🚀 **Server-Side Rendered** — Fast loading with Next.js App Router
- 🎨 **Modern Design** — Dark-themed hero, gradient accents, smooth animations
- 🔍 **SEO Optimized** — Proper metadata for all pages

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69caf7bd5e16379a526ee2f7&clone_repository=69caf90a5e16379a526ee358)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An tech focused e-commerce store with products, categories, and reviews"

### Code Generation Prompt

> "Build a Next.js application for an online business called 'My Tech Store'. The content is managed in Cosmic CMS with the following object types: categories, products, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An tech focused e-commerce store with products, categories, and reviews"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [React 19](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript
- [Tailwind CSS 3](https://tailwindcss.com/) — Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com) — Headless CMS ([Docs](https://www.cosmicjs.com/docs))
- [@cosmicjs/sdk](https://www.npmjs.com/package/@cosmicjs/sdk) — Cosmic JavaScript SDK

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the content models set up

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-tech-store
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables in your hosting platform or `.env.local`:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching Products
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching a Single Product by Slug
```typescript
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'product-slug' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three content types:

| Object Type | Description |
|---|---|
| **Products** | Tech products with pricing, images, categories, and inventory |
| **Categories** | Product categories with names, descriptions, and images |
| **Reviews** | Customer reviews linked to products with star ratings |

All content is managed through the [Cosmic Dashboard](https://app.cosmicjs.com) and fetched at build/request time using the Cosmic SDK.

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import in [Netlify](https://netlify.com)
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy
<!-- README_END -->