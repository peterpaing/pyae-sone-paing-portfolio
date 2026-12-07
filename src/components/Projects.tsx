import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { projects } from '../data/projects'
import Folder from './Folder'

const tabletQuery = '(min-width: 768px)'
const desktopQuery = '(min-width: 1024px)'

function getLayout() {
  if (window.matchMedia(desktopQuery).matches) return 'desktop'
  if (window.matchMedia(tabletQuery).matches) return 'tablet'
  return 'mobile'
}

function subscribeToLayout(onChange: () => void) {
  const tablet = window.matchMedia(tabletQuery)
  const desktop = window.matchMedia(desktopQuery)

  tablet.addEventListener('change', onChange)
  desktop.addEventListener('change', onChange)

  return () => {
    tablet.removeEventListener('change', onChange)
    desktop.removeEventListener('change', onChange)
  }
}

const folderItems = projects.map((project) => ({
  title: project.title,
  content: (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={-1}
      onClick={(event) => event.stopPropagation()}
      className="flex h-full flex-col bg-zinc-950 text-white"
    >
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className="min-h-0 w-full flex-1 object-cover object-top"
      />

      <span className="flex min-h-12 items-center justify-center px-2 py-2 text-center text-lg font-semibold leading-tight">
        {project.title}
      </span>
    </Link>
  ),
}))

const browseButtonClass =
  'min-h-11 rounded-full border border-white/20 px-4 text-sm font-medium ' +
  'hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 ' +
  'focus-visible:outline-blue-400 disabled:opacity-35 disabled:hover:bg-transparent'

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const [firstProject, setFirstProject] = useState(0)
  const [isFolderOpen, setIsFolderOpen] = useState(false)
  const [responsiveFolderSize, setResponsiveFolderSize] = useState(0.58)
  const layout = useSyncExternalStore(subscribeToLayout, getLayout)
  const navigate = useNavigate()
  const { hash } = useLocation()

  const isDesktop = layout === 'desktop'
  const isTablet = layout === 'tablet'
  const pageSize = isTablet ? 4 : 3
  const start = isDesktop ? 0 : Math.floor(firstProject / pageSize) * pageSize
  const end = isDesktop
    ? projects.length
    : Math.min(start + pageSize, projects.length)
  const visibleItems = isDesktop ? folderItems : folderItems.slice(start, end)
  const folderSize = isDesktop ? 1.45 : responsiveFolderSize

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    if (isDesktop) {
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2
      return
    }

    const rowWidth = isTablet ? 610 : 460
    const maxSize = isTablet ? 1.45 : 1.1

    const observer = new ResizeObserver(([entry]) => {
      const size = (entry.contentRect.width - 12) / rowWidth
      setResponsiveFolderSize(Math.min(maxSize, Math.max(0.3, size)))
    })

    observer.observe(viewport)

    return () => observer.disconnect()
  }, [isDesktop, isTablet])

  useEffect(() => {
    if (hash === '#projects') {
      sectionRef.current?.scrollIntoView({ block: 'start' })
    }
  }, [hash])

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-b border-white/10 bg-[#09090b] px-5 py-16 text-white md:px-10 md:py-24 lg:pb-16"
    >
      <h2
        id="projects-title"
        className="text-center font-display text-5xl leading-none md:text-6xl"
      >
        Selected Projects
      </h2>

      <p className="mt-3 text-center text-sm text-white/65 min-[1040px]:hidden">
        {isFolderOpen
          ? 'Tap a project preview to view its details.'
          : 'Tap the folder to see my projects.'}
      </p>

      <div
        ref={viewportRef}
        className="mx-auto mt-4 md:mt-6 lg:max-w-6xl lg:overflow-x-auto"
      >
        <div className="grid place-items-center pb-4 pt-20 md:min-h-[26rem] md:pb-8 md:pt-16 lg:min-w-[60rem]">
          <Folder
            key={isDesktop ? 'wide' : `${layout}-${start}`}
            label="Projects"
            items={visibleItems}
            layout="row"
            color="#626b7a"
            size={folderSize}
            open={isFolderOpen}
            onOpenChange={setIsFolderOpen}
            openOn="click"
            peek={false}
            closeOnOutsideClick={false}
            draggable={false}
            zoomOnClick={false}
            intro={false}
            onItemClick={(_, index) => {
              const project = projects[start + index]

              if (project) {
                void navigate(`/projects/${project.slug}`)
              }
            }}
          />
        </div>
      </div>

      {!isDesktop && (
        <div className="mx-auto mt-4 flex max-w-sm items-center justify-between gap-3">
          <button
            type="button"
            disabled={start === 0}
            onClick={() => setFirstProject(Math.max(0, start - pageSize))}
            className={browseButtonClass}
          >
            Previous
          </button>

          <span
            aria-live="polite"
            className="text-center text-sm tabular-nums text-white/65"
          >
            {start + 1}–{end} of {projects.length}
          </span>

          <button
            type="button"
            disabled={end >= projects.length}
            onClick={() => setFirstProject(end)}
            className={browseButtonClass}
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}