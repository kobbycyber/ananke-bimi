# Ananke Industries website

Live at **https://anankeindustries.com**. It runs on Cloudflare Workers with static assets, and every push to `main` deploys it automatically.

## What's in this repo

| Path | What it is |
|---|---|
| `index.html` | The whole page, including the 3D particle figure (its point data is inlined) |
| `public/` | Files served from the site root as-is: `og.png` (link preview), `Ananke-bimi.svg` (logo, favicon, BIMI) |
| `src/worker.js` | Runs before every request: 301 redirects `http://` and `www` to `https://anankeindustries.com`, serves the file, adds security headers (CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP) |
| `cloudflare.config.ts` | The Worker definition: name, domains, asset routing, `ASSETS` binding, workers.dev off |
| `vite.config.ts` | Build setup. `cssMinify` is off so `index.html` ships byte-for-byte as written |
| `Ananke.svg`, `Ananke-bimi.svg` (root) | Original logo files, kept for reference |

## Deploying

Push to `main`. Cloudflare Workers Builds then runs `npm ci` and `npx cf deploy`, and the change is live in about a minute. To watch builds or roll back, go to the Cloudflare dashboard: **Workers & Pages → ananke-industries → Deployments**.

To work locally:

```bash
npm ci
npx cf dev        # local preview
npx cf build      # writes .cloudflare/output
npx cf deploy     # manual deploy; run `npx cf auth login` once first
```

## How it's set up on Cloudflare

- **Worker:** `ananke-industries`. Static assets with `runWorkerFirst: true`, so `src/worker.js` sees every request.
- **Domains:** `anankeindustries.com` and `www.anankeindustries.com` are Worker custom domains. Cloudflare creates and manages their DNS records and HTTPS certificates, so there are no A or CNAME records to maintain. They are declared in `cloudflare.config.ts`, and each deploy keeps them in sync.
- **workers.dev and preview URLs:** off. The site is reachable only on its own domain.
- **DNS** (zone `anankeindustries.com`): Zoho MX, SPF, DKIM and DMARC records, untouched by the site. The BIMI record `default._bimi` points to `https://anankeindustries.com/Ananke-bimi.svg`.
- **Git integration:** Workers Builds, connected to this repo's `main` branch.

## Editing rules

- **`public/Ananke-bimi.svg`:** keep it under 32 KB and in SVG Tiny PS format (one `<svg>`, a `<title>`, no scripts, no external references). Gmail and other mail providers validate it for BIMI.
- **CSP:** it allows only inline scripts and styles, Google Fonts and Cloudflare Web Analytics. Loading anything new from another domain needs an entry in `src/worker.js`.
- **Contact address:** `contact@anankeindustries.com` is a Zoho alias of `admin@anankeindustries.com`.

## History

- **18 Dec 2026:** the first Git build needed a one-off `npx cf deploy --force`, because the Worker had last been uploaded through the API. The normal deploy command is `npx cf deploy`, which refuses to overwrite changes made outside this repo. If a build ever stops with that conflict, someone edited the Worker in the dashboard: copy their change into this repo instead of forcing.
- **18 Dec 2026:** first deployed through Cloudflare's direct-upload API, then moved to this repo with `cf` and Workers Builds. Archived on the Wayback Machine the same day; that capture starts the 12-month logo-use record needed for a BIMI Common Mark Certificate.
