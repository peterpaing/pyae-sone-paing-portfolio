import { useEffect, useRef } from 'react'
import { LuArrowLeft } from 'react-icons/lu'
import { Link } from 'react-router'

export default function NotFound() {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-[#09090b] px-6 py-16 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(79,111,174,0.22),transparent_60%)]"
      />

      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center sm:p-12">
        <p className="font-display text-[clamp(5.5rem,22vw,10rem)] leading-[0.8] text-white">
          404
        </p>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-5 font-display text-4xl leading-none outline-none sm:text-5xl"
        >
          Page not found
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/65 sm:text-base">
          This page may have moved, or the link may be incorrect.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <LuArrowLeft aria-hidden="true" className="size-4" />
            Back to Home
          </Link>

          <Link
            to="/#projects"
            className="inline-flex min-h-11 items-center rounded-full border border-white/25 px-5 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            View Projects
          </Link>
        </div>
      </div>
    </main>
  )
}