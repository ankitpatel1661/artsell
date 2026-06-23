# ArtSell

A Next.js web app for browsing and buying original artwork.

## Getting started

```
npm install
npm run dev
```

Open http://localhost:3000.

## Editing the catalog

Artworks are defined in `src/data/artworks.ts`. Each entry needs:
```
id, title, artist, price, image, medium, year, description
```
The `id` is used in the URL (`/art/<id>`) and must be unique.

## What's NOT included (next steps for a real launch)

- **Payments**: the cart checkout button is currently a placeholder and doesn't charge a card. Stripe Checkout or Payment Links would be the natural next step.
- **Inventory/sold-out tracking**: nothing currently marks a piece as sold once purchased.
- **A real backend**: the cart is stored only in the buyer's own browser (localStorage). For real orders you'd want them saved to a database or emailed to you.
- **Hosting**: deploy to Vercel, Netlify, or any Node-capable host.
