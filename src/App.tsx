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

const portraits = import.meta.glob<string>('./assets/profile.png', {
  eager: true,
  import: 'default',
  query: '?url',
})

const portrait = portraits['./assets/profile.png']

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

export default function App() {
  const screenSize = useSyncExternalStore(
    subscribeToScreenSize,
    getScreenSize,
  )
  const { size, strapLength } = cardSettings[screenSize]

  return (
    <div
      id="home"
      className="relative isolate min-h-screen bg-[#09090b] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <LightRays raysOrigin="top-center" />
      </div>

      <div className="md:absolute md:inset-x-0 md:top-0 md:z-20">
        <Header />
      </div>

      <main>
        <Hero>
          <Lanyard
            frontImage={portrait}
            imageFit="cover"
            size={size}
            strapLength={strapLength}
            intro={false}
          />
        </Hero>

        <Technologies />
        <About />
        <Projects />
        <Certificates />
        <Services />
      </main>
    </div>
  )
}