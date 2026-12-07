import { lazy, StrictMode, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import '@fontsource/bebas-neue/400.css'
import './index.css'
import seo from './seo.json'

const App = lazy(() => import('./App'))
const ProjectDetails = lazy(() => import('./components/ProjectDetails'))
const ReviewsPage = lazy(() => import('./components/ReviewsPage'))

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = seo.pages[path as keyof typeof seo.pages]

    if (!page) return

    document.title = page.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', page.description)
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', new URL(path, seo.origin).href)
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
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/reviews" element={<ReviewsPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)