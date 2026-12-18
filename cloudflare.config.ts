import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/worker.js" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "ananke-industries",
    compatibilityDate: "2026-12-01",
    entrypoint,
    env: { ASSETS: bindings.assets() },
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
      runWorkerFirst: true,
    },
    domains: ["anankeindustries.com", "www.anankeindustries.com"],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: true },
  },
});
