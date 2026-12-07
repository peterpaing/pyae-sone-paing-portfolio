import { useSyncExternalStore } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import LightRays from './components/LightRays'
import Lanyard from './components/Lanyard'
import Technologies from './components/Technologies'
import About from './components/About'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Contact from './components/Contact'

const portraits = import.meta.glob<string>('./assets/profile.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const portrait = portraits['./assets/profile.webp']

const tabletQuery = '(min-width: 48rem)'
const desktopQuery = '(min-width: 64rem)'

const cardSettings = {
  mobile: { size: 0.55, strapLength: 0.12 },
  tablet: { size: 0.43, strapLength: 0.75 },
  desktop: { size: 0.48, strapLength: 0.65 },
}

function getScreenSize(): keyof typeof cardSettings {
  if (window.matchMedia(desktopQuery).matches) return 'desktop'
  if (window.matchMedia(tabletQuery).matches) return 'tablet'
  return 'mobile'
}

function subscribeToScreenSize(onChange: () => void) {
  const tablet = window.matchMedia(tabletQuery)
  const desktop = window.matchMedia(desktopQuery)

  tablet.addEventListener('change', onChange)
  desktop.addEventListener('change', onChange)

  return () => {
    tablet.removeEventListener('change', onChange)
    desktop.removeEventListener('change', onChange)
  }
}

function notifyPortfolioReady() {
  const intro = document.getElementById('portfolio-intro')
  if (!intro || intro.hidden) return

  void document.fonts.ready.then(() => {
    intro.dispatchEvent(new Event('portfolio-ready'))
  })
}

export default function App() {
  const screenSize = useSyncExternalStore(
    subscribeToScreenSize,
    getScreenSize,
  )
  const { size, strapLength } = cardSettings[screenSize]

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <Header />

      <div id="home" className="relative isolate pt-16 md:pt-0">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          style={{
            maskImage:
              'radial-gradient(ellipse 60% 110% at 50% 0%, #000 10%, transparent 92%)',
          }}
        >
          <LightRays
            raysOrigin="top-center"
            lightSpread={0.38}
            haze={0.1}
            atmosphere={0.55}
            opacity={0.85}
            followMouse={false}
          />
        </div>

        <Hero>
          <Lanyard
            frontImage={portrait}
            imageFit="cover"
            size={size}
            strapLength={strapLength}
            intro={false}
            onReady={notifyPortfolioReady}
          />
        </Hero>
      </div>

      <Technologies />
      <About />
      <Projects />
      <Certificates />
      <Services />
      <Reviews />
      <Contact />
    </main>
  )
}