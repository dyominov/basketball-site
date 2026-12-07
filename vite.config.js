import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { root as apiRoot } from "./src/config/conf.js";

// Content-Security-Policy for the production bundle. It only allows code,
// styles and fonts served from this site, and network requests to this site
// and the game API, which blocks injected scripts and data exfiltration.
// It is added at build time only, because the dev server needs inline scripts
// for hot reload.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${new URL(apiRoot).origin}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join("; ");

const csp = () => ({
  name: "csp",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: {
        "http-equiv": "Content-Security-Policy",
        content: contentSecurityPolicy
      },
      injectTo: "head-prepend"
    }
  ]
});

export default defineConfig({
  plugins: [react(), csp()],
  server: {
    port: 3000
  },
  build: {
    // Same output folder as create-react-app, so deployments keep working.
    outDir: "build",
    // Do not publish source maps of the production bundle.
    sourcemap: false
  },
  test: {
    environment: "jsdom",
    globals: true
  }
});
