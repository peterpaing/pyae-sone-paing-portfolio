import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'
import { LuArrowLeft } from 'react-icons/lu'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const title = project?.title ?? 'Project not found'

  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Pyae Sone Paing`
    window.scrollTo(0, 0)
    headingRef.current?.focus({ preventScroll: true })

    return () => {
      document.title = previousTitle
    }
  }, [title])

  const links = [
    { label: 'Live Demo', href: project?.link?.demo },
    { label: 'View Source', href: project?.link?.github },
  ]

  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-12 text-white md:px-10 md:py-20">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 md:text-base"
        >
          <LuArrowLeft aria-hidden="true" className="size-4 shrink-0" />
          Back to Projects
        </Link>

        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mt-8 font-display text-5xl leading-none outline-none md:text-7xl"
        >
          {title}
        </h1>

        {project ? (
          <>
            <p className="mt-3 text-white/70">
              {project.role} · {project.completed}
            </p>

            <img
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              className="mt-9 block h-auto w-full rounded-2xl border border-white/10"
            />

            <div className="mt-10 grid gap-8 md:grid-cols-[3fr_2fr]">
              <div>
                <h2 className="font-display text-3xl">Overview</h2>
                <p className="mt-3 max-w-prose leading-relaxed text-white/75">
                  {project.description}
                </p>

                {(project.link?.demo || project.link?.github) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {links.map(({ label, href }) =>
                      href ? (
                        <a
                          key={label}
                          href={href}
                          className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
                        >
                          {label}
                        </a>
                      ) : null,
                    )}
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-3xl">Technologies</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <p className="mt-4 text-white/75">
            This project link may have changed. Use Back to Projects to see the full list.
          </p>
        )}
      </div>
    </main>
  )
}