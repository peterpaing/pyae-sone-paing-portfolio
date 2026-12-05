import type { ReactNode } from 'react'
import RoleLabel from './RoleLabel'

type HeroProps = {
  children: ReactNode
}

export default function Hero({ children }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative md:flex md:min-h-[max(42rem,100svh)] md:items-center"
    >
      <div className="relative z-10 px-6 pt-12 md:ml-[10vw] md:w-[44%] md:px-0 md:py-24">
        <h1
          id="hero-title"
          className="font-display text-[clamp(3rem,6.1vw,7.1rem)] font-normal uppercase leading-[0.95]"
        >
          <span className="block">Hi, I am</span>
          <span className="mt-2 block">Pyae Sone Paing.</span>
        </h1>

        <RoleLabel />
      </div>

      <div className="relative h-[420px] w-full md:absolute md:inset-y-0 md:left-1/2 md:right-0 md:h-auto md:w-auto">
        {children}
      </div>
    </section>
  )
}