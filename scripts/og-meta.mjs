/** Shared Open Graph defaults for Project Pilot static pages. */
export const SITE = {
  name: 'Project Pilot',
  url: 'https://projectpilot.co.in',
  locale: 'en_IN',
  image: 'https://projectpilot.co.in/og-image.png',
  imageWidth: 1200,
  imageHeight: 630,
}

export function ogMetaTags({ title, description, path, imageAlt }) {
  const url = `${SITE.url}${path}`
  const alt = imageAlt ?? title

  return `  <link rel="canonical" href="${url}" />
  <!-- Open Graph -->
  <meta property="og:site_name" content="${SITE.name}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE.image}" />
  <meta property="og:image:width" content="${SITE.imageWidth}" />
  <meta property="og:image:height" content="${SITE.imageHeight}" />
  <meta property="og:image:alt" content="${alt}" />
  <meta property="og:locale" content="${SITE.locale}" />
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${SITE.image}" />
  <meta name="twitter:image:alt" content="${alt}" />`
}
