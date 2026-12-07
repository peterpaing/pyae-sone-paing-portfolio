import { useEffect, useRef, useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import GooeyNav from './GooeyNav'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const mobileNavRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const MenuIcon = menuOpen ? LuX : LuMenu

  useEffect(() => {
    if (!menuOpen) return

    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !mobileNavRef.current?.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  return (
    <header className="pointer-events-none absolute inset-x-0 top-[3px] z-50 flex justify-end px-2 text-white lg:fixed lg:justify-center lg:px-4">
      <div className="pointer-events-auto hidden max-w-full lg:block">
        <GooeyNav items={navItems} />
      </div>

      <div
        ref={mobileNavRef}
        className="relative flex w-full max-w-xs justify-end lg:hidden"
      >
        <button
        ref={menuButtonRef}
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
        className="pointer-events-auto grid size-11 place-items-center rounded-xl border border-white/25 bg-black/25 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_4px_16px_rgb(0_0_0/0.25)] hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      >
        <LuMenu aria-hidden="true" className="size-5" />
      </button>

        <nav
          id="mobile-navigation"
          aria-label="Main navigation"
          hidden={!menuOpen}
          className="pointer-events-auto absolute right-0 top-full mt-2 max-h-[calc(100dvh-5rem)] w-full overflow-y-auto rounded-2xl border border-white/10 bg-[#17151c] p-2 shadow-xl"
        >
          <ul>
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-4 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}