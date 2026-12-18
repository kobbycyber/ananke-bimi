import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  // index.html is hand-written and tested as-is: copy it through without
  // rewriting its inline CSS.
  build: { cssMinify: false },
});
