import { writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'
import { services } from '../src/data/services.js'
const env = { ...loadEnv('production', process.cwd(), 'VITE_'), ...process.env }
const configured = env.VITE_SITE_URL?.trim()
let origin = ''
if (configured) {
  const url = new URL(configured)
  if (
    url.protocol !== 'https:' ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error(
      'VITE_SITE_URL must be a confirmed HTTPS origin without a path, query, or credentials.',
    )
  }
  origin = url.origin
}
const paths = [
  '/',
  '/services',
  '/work',
  '/about',
  '/contact',
  ...services.map((service) => `/services/${service.slug}`),
]
const escapeXml = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const urls = origin
  ? paths
      .map((path) => `  <url><loc>${escapeXml(origin + (path === '/' ? '' : path))}</loc></url>`)
      .join('\n')
  : ''
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
writeFileSync(
  'dist/robots.txt',
  origin
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n',
)
console.log(
  origin
    ? `Generated sitemap with ${paths.length} routes for ${origin}.`
    : 'Domain pending: generated an empty sitemap and disabled indexing. Set VITE_SITE_URL once confirmed.',
)
