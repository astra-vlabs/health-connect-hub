# Health Connect Hub

A healthcare directory and marketplace web app. Users can search for health providers and browse health products through a clean card-based interface.

## Tech stack

- TanStack Start and TanStack Router
- React, TypeScript, Vite
- Tailwind CSS with Radix UI components
- Optional Cloudflare Workers deployment (Wrangler)

## Getting started

```bash
npm install
npm run dev
```

Build for production with `npm run build`. A static build config is provided in `vite.static.config.ts`.

## Layout

```
src/components/   app shell, navigation, provider and product cards, UI kit
src/              routes, router and styles
scripts/          build helpers
```