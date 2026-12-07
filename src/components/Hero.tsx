import type { ReactNode } from 'react'
import RoleLabel from './RoleLabel'

type HeroProps = {
  children: ReactNode
}

export default function Hero({ children }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative pb-6 md:flex md:min-h-[39rem] md:items-center md:pb-20 lg:min-h-[max(42rem,100svh)] lg:pb-0"
    >
      <div className="relative z-10 px-5 pt-7 text-center max-md:[&>p]:align-bottom md:ml-[6vw] md:w-[47%] md:px-0 md:py-20 md:text-left md:max-lg:[&>p]:text-[clamp(1.25rem,2.8vw,1.75rem)] lg:ml-[10vw] lg:w-[44%] lg:py-24">
        <h1
          id="hero-title"
          className="font-display text-[clamp(2.75rem,9vw,3.6rem)] font-normal uppercase leading-[0.95] md:text-[clamp(3.4rem,7vw,5.25rem)] lg:text-[clamp(3rem,6.1vw,7.1rem)]"
        >
          <span className="block">Hi, I am</span>
          <span className="mt-2 block">Pyae Sone Paing.</span>
        </h1>

        <RoleLabel />
      </div>

      <div className="relative mx-auto -mt-px h-[clamp(17rem,75vw,22rem)] w-full max-w-md md:absolute md:top-0 md:right-[4%] md:bottom-20 md:left-[52%] md:mx-0 md:mt-0 md:h-auto md:w-auto md:max-w-none lg:right-0 lg:bottom-0 lg:left-1/2">
        {children}
      </div>
    </section>
  )
}