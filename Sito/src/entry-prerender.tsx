import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import dmSansLatin from '@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url'
import { Site } from './Site'
import { privacyPage } from './config/privacy'
import { getRoutePage } from './utils/informationRoutes'
import { escapeMarkup, renderSeoHead } from './utils/siteSeo'
import { gallery } from './data/gallery'

export { getSeoElements } from './utils/siteSeo'
export { getSeoFiles, seoPaths } from './utils/seoFiles'

export const base = import.meta.env.BASE_URL
export const gallerySize = gallery.length

export function renderPageHead(path: string) {
  const seo = renderSeoHead(path)
  if (path !== privacyPage.path) return seo
  return `<link rel="preload" as="font" type="font/woff2" crossorigin href="${escapeMarkup(dmSansLatin)}">\n    ${seo}`
}

export async function renderPage(path: string) {
  const pathname = path === '/' || path === '/404.html' ? path : `${path}/`
  const location = `${base.replace(/\/$/, '')}${pathname}`
  const page = getRoutePage(path)
  await page?.prepare()
  const errors: unknown[] = []
  const { prelude } = await prerender(
    <StaticRouter basename={base} location={location}>
      <Site />
    </StaticRouter>,
    {
      onError: (error) => {
        errors.push(error)
      },
    },
  )
  const html = await new Response(prelude).text()
  if (errors.length) throw new AggregateError(errors, `Prerender failed for ${path}`)
  return { pathname, html, moduleId: page?.moduleId }
}
