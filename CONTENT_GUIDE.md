# Editing Dimarketo

## Text and navigation

- `src/data/site.js`: brand name, default SEO description, navigation, working process, and principles shared by Home/About.
- `src/pages/Home.jsx`: hero, agency positioning, value proposition, section headings, and the commitment strip.
- `src/components/sections/ContactCTA.jsx`: the shared final call to action.
- `src/components/layout/Footer.jsx`: footer copy and copyright.
- `src/pages/About.jsx`: vision and approach.
- `src/pages/Contact.jsx`: contact introduction and next steps.
- Each page passes its own title and description to `src/components/ui/SEO.jsx`. Keep these specific and truthful.

## Services

Edit `src/data/services.js`. Each object contains `slug`, `title`, `short`, `icon`, `category`, `headline`, `description`, `deliverables`, and `fit`.

Adding an object creates its service card, detail route, form option, and production sitemap URL. No new route component is needed. Use a unique URL-safe slug. Supported icons are `code`, `layers`, `message`, `target`, `search`, and `shield`; extend the explicit map in `ServiceCard.jsx` for other Lucide icons.

Changing an existing published slug requires an appropriate hosting redirect to preserve inbound links.

## Projects

Edit `src/data/projects.js`. `category` controls portfolio filters. The homepage displays the first two entries. All current projects are independent concepts with no client or results claims.

The artwork is HTML/CSS in `ProjectCard.jsx` and `src/styles/components.css`, with four visual styles: `forma`, `orbit`, `terra`, and `aether`. The sample badge is deliberate. Before showing real client work, obtain permission, replace the concept wording, and extend the data model to distinguish genuine projects. Do not remove all sample labels while leaving fictional brands presented as clients.

To use real images, import local optimized AVIF/WebP files from `src/assets`, render descriptive `alt` text, supply width/height and responsive `sizes`/`srcSet`, and lazy-load below-the-fold images. Current artwork uses no external photography.

## Colors and fonts

`src/styles/theme.css` contains the Tailwind v4 `@theme` tokens. Change `--color-brand`, `--color-highlight`, `--color-brand-deep`, `--color-background`, `--color-surface`, `--color-ink`, and `--color-muted` there. Utilities such as `text-brand` and CSS variables such as `var(--color-brand)` share these values.

Typography tokens are `--font-display`, `--font-body`, and `--font-mono`. Update the Google Fonts stylesheet in `index.html` when changing font families or weights. It uses preconnect and `display=swap`. Fonts fall back safely if the provider is unavailable. For production privacy or performance requirements, self-host licensed WOFF2 files and replace the external stylesheet with local `@font-face` declarations.

Decorative CSS artwork uses local palette values for metallic and sample brand effects. Edit `.sculpture-piece` in `pages.css` if you want to recolor the artwork as well as the UI.

## Animations and layout

- `src/components/ui/AnimatedReveal.jsx`: global reveal distance, duration, easing, and viewport threshold. The `delay` prop controls stagger.
- `src/App.jsx`: `MotionConfig reducedMotion="user"` honors the system preference.
- `src/styles/pages.css`: hero sculpture, ambient glow, page layouts, and media queries.
- `src/styles/components.css`: reusable cards, buttons, header, footer, and form components.
- `src/styles/theme.css`: container width, spacing, typography, focus treatment, and reduced-motion CSS override.

## Contact delivery

The form fields/UI are in `ContactForm.jsx`; validation rules are in `src/utils/contactSchema.js`. Labels, `aria-invalid`, described errors, first-invalid-field focus, and live status messages are built in.

Without `VITE_CONTACT_ENDPOINT`, submitting valid details only checks the brief. Nothing is sent or stored. Set a public HTTPS endpoint in `.env.local` or Vercel environment settings, and restart/rebuild. Keep private email-provider keys on the server.

The endpoint must accept JSON fields `name`, `email`, `company`, `service`, `description`, support same-origin requests or the deployed origin through CORS, validate independently, limit abuse, and return a 2xx status only after accepting the message. The UI retains values on failure and times out after 15 seconds. Test actual inbox delivery and add an appropriate privacy notice before launch.

## Domain and search

Leave `VITE_SITE_URL` blank until the production origin is confirmed. The build then generates an empty sitemap and `Disallow: /`, and route metadata uses `noindex`. After domain verification, set `VITE_SITE_URL=https://dimarketo.agency` (if that is the confirmed origin) and rebuild. This enables canonical URLs, absolute social URLs, and an 11-route sitemap in `dist`.

The site does not include unverified organization/address/rating structured data. Its client-rendered metadata may not be read by social crawlers. See README for the SEO limitations and future prerendering options.
