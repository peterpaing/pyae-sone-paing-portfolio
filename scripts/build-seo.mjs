import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const { origin, pages } = JSON.parse(await readFile('src/seo.json', 'utf8'))
const template = await readFile('dist/index.html', 'utf8')

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

for (const [path, page] of Object.entries(pages)) {
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const canonical = escapeHtml(new URL(path, origin).href)

  const head = [
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
  ].join('\n    ')

  const html = template
    .replace(/<title>[^<]*<\/title>/i, () => `<title>${title}</title>`)
    .replace('</head>', () => `    ${head}\n  </head>`)

  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = Object.keys(pages)
  .map((path) => `  <url><loc>${escapeHtml(new URL(path, origin).href)}</loc></url>`)
  .join('\n')

await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    `${urls}\n</urlset>\n`,
)

await writeFile(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
)

const notFoundHtml = template
  .replace(
    /<title>[^<]*<\/title>/i,
    '<title>Page Not Found | Pyae Sone Paing</title>',
  )
  .replace(
    '</head>',
    '    <meta name="robots" content="noindex" data-portfolio-404 />\n  </head>',
  )

await writeFile('dist/404.html', notFoundHtml)