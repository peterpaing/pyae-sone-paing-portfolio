import { useEffect, useRef } from 'react'
import { LuArrowLeft } from 'react-icons/lu'
import { Link } from 'react-router'
import Reviews from './Reviews'

export default function ReviewsPage() {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'All Reviews | Pyae Sone Paing'
    window.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })

    return () => {
      document.title = previousTitle
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-12 text-white md:px-10 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#reviews"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 md:text-base"
        >
          <LuArrowLeft aria-hidden="true" className="size-4 shrink-0" />
          Back to Reviews
        </Link>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 font-display text-5xl leading-none outline-none md:text-7xl"
        >
          All Reviews
        </h1>

        <Reviews showAll />
      </div>
    </main>
  )
}