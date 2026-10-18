# Dimarketo

A responsive agency website using React + Vite, JavaScript/JSX, Tailwind CSS v4, React Router, Motion, Lucide, React Hook Form, and Zod. Original CSS artwork keeps the site independent of external photography. Portfolio entries are explicitly labeled concepts.

## Local development

Use Node.js 24 LTS (the implementation was verified with Node 24.12.0) and npm. Install from the lockfile:

```sh
npm ci
npm run dev
```

On this Windows machine, PowerShell execution policy blocks `npm.ps1`. Use `npm.cmd ci`, `npm.cmd run dev`, etc., or run the commands in Command Prompt. You do not need to loosen execution policy.

## Commands

```sh
npm run dev          # development server
npm run lint         # ESLint
npm run build        # production bundle + generated search files in dist
npm run preview      # serve the production build locally
npm test             # desktop/mobile browser tests against the build
npm run format       # format source and docs
npm run format:check # verify formatting
```

Tests use an installed Chrome browser by default. For Edge set `PLAYWRIGHT_CHANNEL=msedge`. On another machine install Chrome or change the Playwright configuration to bundled Chromium and run `npx playwright install chromium`. Browser tests exercise direct route loading, metadata, overflow, portfolio filtering, validation, no-delivery state, navigation, mobile keyboard focus, and reduced motion. With `npm run preview` running on port 4173, `node scripts/capture-preview.js` captures desktop/mobile views into the ignored `test-results` directory and refreshes the branded social image.

## Architecture

```text
src/
  assets/                 local image assets
  components/
    layout/               Navbar, MobileMenu, Footer
    ui/                   focused reusable visual components
    sections/             reusable sections and ContactForm
  data/                   site, services, projects
  hooks/                  route scroll/focus behavior
  pages/                  Home, Services, ServiceDetail, Work, About, Contact, NotFound
  styles/                 theme tokens, component styles, page styles
  utils/                  Zod contact schema
  App.jsx                 router, lazy page imports, error boundary, Motion settings
  main.jsx                React root
scripts/generate-seo.js    domain-aware robots.txt and sitemap generation
tests/website.spec.js      browser behavior checks
```

Inner pages are lazy-loaded; the initial homepage stays eager. Contact validation libraries load with the contact page. Tailwind v4 is configured through its Vite plugin and the CSS entry import; no Tailwind v3 config is needed. See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for exact editing locations and [AGENTS.md](./AGENTS.md) for conventions.

Routes: `/`, `/services`, `/services/:slug`, `/work`, `/about`, `/contact`, and a catch-all 404 screen. Invalid service slugs also display the 404 screen.

## Environment variables and message delivery

Copy `.env.example` to `.env.local`. Both supported variables are public browser configuration:

| Variable                | Purpose                           | Default                                     |
| ----------------------- | --------------------------------- | ------------------------------------------- |
| `VITE_SITE_URL`         | Confirmed HTTPS production origin | Blank: indexing disabled, no canonical URLs |
| `VITE_CONTACT_ENDPOINT` | Public JSON submission endpoint   | Blank: validation only; no message sent     |

Restart Vite after changing local variables. Rebuild after changing deployment variables. Never store private API keys in a `VITE_` variable.

No delivery backend is included. Recommended integration: a same-origin serverless function with a transactional email provider. A reputable form service that accepts JSON and supports origin restrictions is another option. The handler must validate server-side, apply rate limits and spam protection, and keep email credentials server-side. Return 2xx only after acceptance. A browser success state indicates endpoint acceptance; it cannot prove inbox delivery. Verify inbox delivery separately and add privacy information for the chosen provider and jurisdiction before collecting real briefs.

## Search and sharing

Every route defines a unique title and description with React metadata. Open Graph tags and a local branded social image are included. No business addresses, awards, reviews, or results have been invented; no unverified structured data is emitted.

The intended domain is `dimarketo.agency`, but it is deliberately not asserted as live. With `VITE_SITE_URL` blank, the build generates a valid empty sitemap and blocks indexing. Once the domain is confirmed and connected, set the variable and rebuild to generate absolute canonicals and sitemap entries.

This is a client-rendered SPA. Some crawlers and social preview bots will not execute JavaScript; route metadata does not replace server-rendered HTML. The SPA fallback also returns HTTP 200 for the visual 404 screen. For stronger search coverage, real HTTP 404 responses, and reliable route-specific social previews, add build-time prerendering or migrate the route layer to React Router framework rendering in a later project phase. Google Fonts currently uses preconnect, selected weights, and `display=swap`; self-host the licensed WOFF2 fonts if required.

## GitHub

The local repository is named `dimarketo`. Never commit `.env.local`, credentials, `node_modules`, `dist`, or browser test output. `.env.example` contains only placeholders and is intentionally tracked.

After review and explicit approval for the remote and first push, either create an empty GitHub repository in the browser and follow its existing-repository instructions, or install GitHub CLI and authenticate:

```sh
winget install --id GitHub.cli -e
# Open a new terminal after installation, then:
gh auth login
gh auth status
# Only after approval; choose the required visibility:
gh repo create dimarketo --private --source=. --remote=origin
git push -u origin main
```

Inspect existing remotes before adding one. Never force-push. GitHub CLI is not currently installed on the development machine.

## Vercel deployment preparation

After GitHub is connected and production deployment is approved:

1. Sign in to Vercel and import the `dimarketo` repository.
2. Choose the Vite preset. Build command: `npm run build`; output directory: `dist`; Node version: 24.x.
3. Set public environment variables as described above. Keep production-only origins out of unconfirmed previews. Configure a form endpoint before opening the contact form for real submissions.
4. Deploy only after approval. Verify the resulting URL, forms, and direct navigation/refresh of every route.
5. Connect the custom domain only when authorized. No DNS settings have been changed.

`vercel.json` includes the SPA fallback and basic response headers. The build creates robots/sitemap files. Review those files after setting the confirmed domain. No live deployment or remote GitHub repository is implied by this preparation.

## Launch checks

- Replace or keep clearly labeled concept projects; publish only verified claims and permitted client assets.
- Connect and test a secure form endpoint, including rejection and delivery behavior.
- Review actual business contact details and privacy information when available.
- Confirm domain configuration, rebuild, and verify indexing settings and social previews.
- Run lint, build, browser tests, and a manual keyboard/mobile review.

Implementation references: [React Router routing](https://reactrouter.com/start/declarative/routing), [Motion accessibility](https://motion.dev/docs/react-accessibility), and [Vercel rewrites](https://vercel.com/docs/routing/rewrites).
