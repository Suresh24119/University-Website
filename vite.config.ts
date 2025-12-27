import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// ESM-compatible __dirname/__filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Conditionally include Replit plugins without top-level await
const require = createRequire(import.meta.url);
const replitPlugins: any[] = [];
if (
  process.env.NODE_ENV !== "production" &&
  process.env.REPL_ID !== undefined
) {
  try {
    // Attempt to require; if packages are ESM-only, this may throw and we'll skip them gracefully
    const cartoMod = require("@replit/vite-plugin-cartographer");
    const bannerMod = require("@replit/vite-plugin-dev-banner");

    const cartographer =
      (cartoMod &&
        typeof cartoMod.cartographer === "function" &&
        cartoMod.cartographer) ||
      (typeof cartoMod === "function" ? cartoMod : null);

    const devBanner =
      (bannerMod &&
        typeof bannerMod.devBanner === "function" &&
        bannerMod.devBanner) ||
      (typeof bannerMod === "function" ? bannerMod : null);

    if (cartographer) replitPlugins.push(cartographer());
    if (devBanner) replitPlugins.push(devBanner());
  } catch {
    // Ignore if modules cannot be loaded in this environment
  }
}

export default defineConfig({
  plugins: [react(), runtimeErrorOverlay(), ...replitPlugins],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client", "src"),
      "@shared": path.resolve(__dirname, "shared"),
      "@assets": path.resolve(__dirname, "attached_assets"),
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
