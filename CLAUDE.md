# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```
npm run dev      # start dev server (Turbopack) at http://localhost:3000
npm run build    # production build (also type-checks; catches TS errors build-time)
npm run start    # run the production build
npm run lint     # eslint
```

There is no test suite configured. There is no separate typecheck script — `npm run build` performs type checking as part of compilation.

## Architecture

Next.js App Router app (TypeScript + Tailwind v4), `src/` layout, path alias `@/*` → `src/*`.

- **Catalog data**: `src/data/artworks.ts` is the single source of truth for artwork listings (a static in-memory array, no database). `getArtworkById` looks up a single piece by slug. Artwork images currently point to external Unsplash URLs — `next.config.ts` whitelists `images.unsplash.com` via `images.remotePatterns`, which must be updated if image hosts change.
- **Cart state**: `src/context/CartContext.tsx` is a client-side React Context (`CartProvider`/`useCart`) that holds cart items in memory and persists them to `localStorage` (key `artsell-cart`) on every change, hydrating from storage on mount. This is the only state management in the app — there is no server-side cart, no backend, and no payment processing (checkout in `src/app/cart/page.tsx` is a placeholder button).
- **Routing**: three routes — `/` (gallery grid, `src/app/page.tsx`), `/art/[id]` (detail page, `src/app/art/[id]/page.tsx`, statically generated for every artwork via `generateStaticParams`), and `/cart` (`src/app/cart/page.tsx`, client component since it reads cart context).
- **Layout**: `src/app/layout.tsx` wraps the whole app in `CartProvider` and renders the shared `Header` (which reads cart count via `useCart`) above `{children}`.
- **Components** (`src/components/`): `ArtworkCard` (gallery tile, links to detail page), `AddToCartButton` (client component, calls `addToCart` from cart context), `Header` (nav + live cart count badge).

When adding new artwork fields or routes, update the `Artwork` type in `src/data/artworks.ts` first — it flows through `ArtworkCard`, the detail page, and `CartContext`.
