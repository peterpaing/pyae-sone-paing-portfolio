import Header from './components/Header'
import Hero from './components/Hero'
import LightRays from './components/LightRays'
import Lanyard from './components/Lanyard'
import Technologies from './components/Technologies'

const portraits = import.meta.glob<string>('./assets/profile.png', {
  eager: true,
  import: 'default',
  query: '?url',
})

const portrait = portraits['./assets/profile.png']

export default function App() {
  return (
    <div id="home" className="relative isolate min-h-screen bg-[#09090b] text-white">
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
            size={0.48}
            strapLength={0.65}
            intro={false}
          />
        </Hero>
        <Technologies />
      </main>
    </div>
  )
}