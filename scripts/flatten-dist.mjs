// TanStack Start's prerender build always writes the static site to dist/client
// and an (unused, for this static cPanel deploy) Node server bundle to dist/server.
// This flattens dist/client up into dist/ and drops dist/server, so dist/ itself
// is exactly what gets uploaded to static hosting.
import { existsSync } from "node:fs";
import { cp, rm } from "node:fs/promises";

const client = "dist/client";
const server = "dist/server";

if (existsSync(client)) {
  await cp(client, "dist", { recursive: true });
  await rm(client, { recursive: true, force: true });
}
if (existsSync(server)) {
  await rm(server, { recursive: true, force: true });
}
