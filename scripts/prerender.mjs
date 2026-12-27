/*
  Runs after `vite build`. Writes one HTML file per page with its own title, description,
  structured data and text, so search engines do not depend on running the app.
*/
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const temp = resolve('node_modules/.prerender')

await build({
  configFile: false, // the browser build's chunk rules do not apply here
  plugins: [react()],
  logLevel: 'warn',
  ssr: { noExternal: ['gsap', 'lenis'] },
  build: { ssr: 'src/entry-server.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'entry.mjs' } } },
})
const { render, getSeo, PATHS, SITE } = await import(pathToFileURL(resolve(temp, 'entry.mjs')))
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, (_, before, after) => before + value + after)
}

function page(path) {
  const seo = getSeo(path)
  let html = swap(template, /(<title>)[^<]*(<\/title>)/, esc(seo.title))
  for (const [attr, key, value] of [
    ['name', 'description', seo.description],
    ['property', 'og:title', seo.title],
    ['property', 'og:description', seo.description],
    ['name', 'twitter:title', seo.title],
    ['name', 'twitter:description', seo.description],
  ]) html = swap(html, new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), esc(value))

  if (seo.noindex) {
    html = swap(html, /(<link rel="canonical")[^>]*(>)/, ' data-none').replace('<link rel="canonical" data-none>', '<meta name="robots" content="noindex">')
  } else {
    html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, SITE + seo.path)
    html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, SITE + seo.path)
  }
  if (seo.graph) {
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.graph }).replace(/</g, '\\u003c')
    html = swap(html, /()(<\/head>)/, `<script type="application/ld+json">${json}</script>\n`)
  }
  return swap(html, /(<div id="root">)(<\/div>)/, render(path))
}

async function write(file, content) {
  const target = resolve(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, content)
}

await Promise.all([
  ...PATHS.map((p) => write(p === '/' ? 'index.html' : `${p.slice(1)}.html`, page(p))),
  write('404.html', page('/404')),
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PATHS.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`),
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`),
])
await rm(temp, { recursive: true, force: true })
console.log(`prerendered ${PATHS.length} pages, 404, sitemap and robots`)
process.exit(0)
