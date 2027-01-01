import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { createServer } from 'vite'

const reactRouterEsm = join(process.cwd(), 'node_modules/react-router/dist/development/index.mjs')

const routes = [
  { route: '/', file: 'index.html' },
  { route: '/about', file: 'about/index.html', altFile: 'about.html' },
  { route: '/areas-we-cover', file: 'areas-we-cover/index.html', altFile: 'areas-we-cover.html' },
  { route: '/services', file: 'services/index.html', altFile: 'services.html' },
  { route: '/services/painting-and-decorating', file: 'services/painting-and-decorating/index.html', altFile: 'services/painting-and-decorating.html' },
  { route: '/services/property-refurbishment-extensions', file: 'services/property-refurbishment-extensions/index.html', altFile: 'services/property-refurbishment-extensions.html' },
  { route: '/services/bathroom-fitting', file: 'services/bathroom-fitting/index.html', altFile: 'services/bathroom-fitting.html' },
  { route: '/services/hard-flooring', file: 'services/hard-flooring/index.html', altFile: 'services/hard-flooring.html' },
  { route: '/services/plastering', file: 'services/plastering/index.html', altFile: 'services/plastering.html' },
  { route: '/services/finishing-carpentry', file: 'services/finishing-carpentry/index.html', altFile: 'services/finishing-carpentry.html' },
  { route: '/services/electrical-works', file: 'services/electrical-works/index.html', altFile: 'services/electrical-works.html' },
  { route: '/services/plumbing', file: 'services/plumbing/index.html', altFile: 'services/plumbing.html' },
  { route: '/portfolio', file: 'portfolio/index.html', altFile: 'portfolio.html' },
  {
    route: '/portfolio/plumstead-home-refurbishment-decorating',
    file: 'portfolio/plumstead-home-refurbishment-decorating/index.html',
    altFile: 'portfolio/plumstead-home-refurbishment-decorating.html',
  },
  {
    route: '/portfolio/complete-east-london-home-refurbishment',
    file: 'portfolio/complete-east-london-home-refurbishment/index.html',
    altFile: 'portfolio/complete-east-london-home-refurbishment.html',
  },
  {
    route: '/portfolio/modern-walk-in-bathroom-renovation',
    file: 'portfolio/modern-walk-in-bathroom-renovation/index.html',
    altFile: 'portfolio/modern-walk-in-bathroom-renovation.html',
  },
  { route: '/contact', file: 'contact/index.html', altFile: 'contact.html' },
]

const distDir = join(process.cwd(), 'dist')
const canonicalOrigin = 'https://www.ictinuscontractors.co.uk'

function assertRouteHtml(route, html) {
  const headings = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
  const headingText = headings[0]?.[1].replace(/<[^>]*>/g, '').trim()
  if (headings.length !== 1 || !headingText) {
    throw new Error(`${route}: expected exactly one non-empty prerendered H1, found ${headings.length}`)
  }
  if (!/<main\b[^>]*>/i.test(html) || !/<h2\b[^>]*>/i.test(html)) {
    throw new Error(`${route}: missing prerendered main content or section headings`)
  }
  if (/<!--\$[!?]-->|The server did not finish this Suspense boundary/i.test(html)) {
    throw new Error(`${route}: unfinished or failed Suspense boundary in static HTML`)
  }
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1]
  if (canonical !== `${canonicalOrigin}${route}`) {
    throw new Error(`${route}: incorrect or missing canonical URL (${canonical || 'missing'})`)
  }
  if (!/<title>[^<]+<\/title>/i.test(html) || !/<meta\b[^>]*name="description"[^>]*content="[^"\s][^"]*"/i.test(html)) {
    throw new Error(`${route}: missing title or meta description`)
  }
  if (/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
    throw new Error(`${route}: sitemap page must be indexable`)
  }
}

function assertSitemapCoverage() {
  const xml = readFileSync(join(distDir, 'sitemap.xml'), 'utf8')
  const sitemapUrls = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map((match) => match[1].trim())
  const expected = new Set(routes.map(({ route }) => `${canonicalOrigin}${route}`))
  const actual = new Set(sitemapUrls)
  if (sitemapUrls.length !== actual.size || actual.size !== expected.size || [...expected].some((url) => !actual.has(url))) {
    throw new Error('Sitemap and prerender route inventory differ; every public sitemap URL must be prerendered exactly once')
  }
}

function injectRootHtml(html, appHtml) {
  const emptyRoot = '<div id="root"></div>'
  if (!html.includes(emptyRoot)) {
    throw new Error('Could not find empty #root shell in route HTML')
  }

  return html.replace(emptyRoot, `<div id="root">${appHtml}</div>`)
}

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = join(dir, entry.name)

    if (entry.isDirectory()) {
      return listFiles(target)
    }

    return entry.isFile() ? [target] : []
  })
}

function assertNoPrecompressedHtml() {
  const compressedHtml = listFiles(distDir).filter(
    (file) => file.endsWith('.html.gz') || file.endsWith('.html.br'),
  )

  if (compressedHtml.length > 0) {
    throw new Error(
      `Precompressed HTML files are not allowed for Cloudflare Pages preview:\n${compressedHtml
        .map((file) => `- ${relative(distDir, file)}`)
        .join('\n')}`,
    )
  }
}

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  resolve: {
    alias: {
      'react-router-dom': reactRouterEsm,
      'react-router': reactRouterEsm,
    },
  },
})

try {
  const { renderRoute } = await vite.ssrLoadModule('/src/entry-prerender.jsx')
  assertSitemapCoverage()

  for (const { route, file, altFile } of routes) {
    const target = join(distDir, file)
    const html = readFileSync(target, 'utf8')
    const appHtml = await renderRoute(route)
    const prerenderedHtml = injectRootHtml(html, appHtml)
    assertRouteHtml(route, prerenderedHtml)

    // The area hub should be discoverable from existing public pages.
    if (['/', '/services', '/contact'].includes(route) && !prerenderedHtml.includes('href="/areas-we-cover"')) {
      throw new Error(`${route}: missing crawlable link to areas we cover`)
    }
    if (route === '/areas-we-cover') {
      const expectedLinks = [
        '/services/property-refurbishment-extensions',
        '/services/painting-and-decorating',
        '/services/bathroom-fitting',
        '/portfolio/complete-east-london-home-refurbishment',
        '/portfolio/plumstead-home-refurbishment-decorating',
        '/portfolio/modern-walk-in-bathroom-renovation',
        '/contact#quote',
      ]
      for (const link of expectedLinks) {
        if (!prerenderedHtml.includes(`href="${link}"`)) throw new Error(`Areas hub missing link: ${link}`)
      }
    }

    writeFileSync(target, prerenderedHtml)
    if (altFile) {
      writeFileSync(join(distDir, altFile), prerenderedHtml)
    }
    console.log(`Prerendered ${route} -> dist/${file}`)
  }
} finally {
  await vite.close()
}

assertNoPrecompressedHtml()
