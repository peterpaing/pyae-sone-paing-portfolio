import { lazy, StrictMode, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router'
import '@fontsource/bebas-neue/400.css'
import './index.css'
import seo from './seo.json'

const App = lazy(() => import('./App'))
const ProjectDetails = lazy(() => import('./components/ProjectDetails'))
const ReviewsPage = lazy(() => import('./components/ReviewsPage'))
const NotFound = lazy(() => import('./components/NotFound'))

function ProjectRoute() {
  const { slug } = useParams()

  return Object.hasOwn(seo.pages, `/projects/${slug}`)
    ? <ProjectDetails />
    : <NotFound />
}

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = Object.hasOwn(seo.pages, path)
      ? seo.pages[path as keyof typeof seo.pages]
      : undefined

    const robots = document.head.querySelector('meta[data-portfolio-404]')
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')

    if (!page) {
      document.title = 'Page Not Found | Pyae Sone Paing'
      canonical?.remove()
      description?.remove()

      if (!robots) {
        const tag = document.createElement('meta')
        tag.name = 'robots'
        tag.content = 'noindex'
        tag.setAttribute('data-portfolio-404', '')
        document.head.append(tag)
      }

      return
    }

    robots?.remove()
    document.title = page.title

    const descriptionTag = description ?? document.createElement('meta')
    descriptionTag.name = 'description'
    descriptionTag.content = page.description
    if (!description) document.head.append(descriptionTag)

    const canonicalTag = canonical ?? document.createElement('link')
    canonicalTag.rel = 'canonical'
    canonicalTag.href = new URL(path, seo.origin).href
    if (!canonical) document.head.append(canonicalTag)
  }, [pathname])

  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RouteMetadata />

      <Suspense fallback={<div className="min-h-screen bg-[#09090b]" />}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/projects/:slug" element={<ProjectRoute />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)