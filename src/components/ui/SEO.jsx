import { useLocation } from 'react-router-dom'
import { site } from '../../data/site'
export default function SEO({ title, description, noIndex = false }) {
  const { pathname } = useLocation()
  const pageTitle = `${title} | Dimarketo`
  const canonical = site.url
    ? `${site.url.replace(/\/$/, '')}${pathname === '/' ? '' : pathname}`
    : ''
  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta name="twitter:card" content="summary_large_image" />
      {canonical && (
        <>
          <link rel="canonical" href={canonical} />
          <meta property="og:url" content={canonical} />
          <meta property="og:image" content={`${site.url.replace(/\/$/, '')}/og-image.png`} />
          <meta
            property="og:image:alt"
            content="Dimarketo — Built to stand out. Designed to move forward."
          />
        </>
      )}
      {(noIndex || !site.url) && <meta name="robots" content="noindex, follow" />}
    </>
  )
}
