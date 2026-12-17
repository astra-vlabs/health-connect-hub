// Static export config for shared/Apache hosting (cPanel etc.) — NOT used by Lovable's own
// build/deploy pipeline, which always builds from the default vite.config.ts. Invoke explicitly
// via `npm run build:cpanel` / `bun run build:cpanel`.
//
// `nitro: false` here is what makes that safe to do in a dedicated file but NOT in the shared
// vite.config.ts: @lovable.dev/vite-tanstack-config only forces the Cloudflare preset back on
// *inside* the Lovable sandbox when nitro is allowed to run at all — `nitro: false` skips nitro
// unconditionally, sandbox or not. Keeping it isolated here means Lovable's Cloudflare Worker
// build is never affected.
//
// Prerenders every route to a real .html file via TanStack Start's own first-party prerenderer
// (nitro's generic crawler/`static` preset doesn't correctly discover this app's routes on the
// currently-installed nitro beta, and conflicts with TanStack's prerender server layout when both
// run together) — crawlLinks walks every <a> reachable from "/", and the /pro/* dashboard routes
// are listed explicitly since they're only reachable client-side via the role toggle, never
// through a rendered link the crawler could follow.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    prerender: { enabled: true, crawlLinks: true },
    pages: [
      { path: "/pro" },
      { path: "/pro/appointments" },
      { path: "/pro/messages" },
      { path: "/pro/products" },
      { path: "/pro/account" },
    ],
  },
  nitro: false,
});
