import { useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight } from 'react-icons/lu'
import CardSwap, { Card, type CardSwapHandle } from './CardSwap'

import softwareEngineer from '../assets/certificates/Software Engineer Certificate.webp'
import backend from '../assets/certificates/Back-end.webp'
import frontend from '../assets/certificates/Front-end.webp'
import nextjs from '../assets/certificates/Nextjs.webp'
import typescript from '../assets/certificates/TypeScript.webp'
import aiEngineering from '../assets/certificates/Ai-engineering.webp'

const certificates = [
  { title: 'Software Engineer', issuer: 'HackerRank', image: softwareEngineer },
  { title: 'Backend Developer Path', issuer: 'Scrimba', image: backend },
  { title: 'Front-End Developer Career Path', issuer: 'Scrimba', image: frontend },
  { title: 'Learn Next.js', issuer: 'Scrimba', image: nextjs },
  { title: 'Learn TypeScript', issuer: 'Scrimba', image: typescript },
  { title: 'Intro to AI Engineering', issuer: 'Scrimba', image: aiEngineering },
]

const arrowButtonClass =
  'grid size-11 shrink-0 place-items-center rounded-full border border-white/20 ' +
  'text-white transition-colors hover:bg-white/10 focus-visible:outline-2 ' +
  'focus-visible:outline-offset-4 focus-visible:outline-blue-400'

export default function Certificates() {
  const stackRef = useRef<CardSwapHandle>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeCertificate = certificates[activeIndex]

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="relative border-b border-white/10 bg-[#09090b] px-6 py-16 text-white md:py-24 lg:px-[10vw]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div>
          <h2
            id="certificates-title"
            className="font-display text-5xl leading-none md:text-6xl"
          >
            Certificates
          </h2>

          <div className="mt-5 max-w-lg space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
            <p>
              I started learning web development in April 2026 and put what I
              learned into practice by building projects alongside my courses.
              I worked through Scrimba’s front-end and back-end paths, then
              studied TypeScript, Next.js, and AI engineering in more depth.
            </p>

            <p>
              I also passed HackerRank’s Software Engineer certification test.
              These certificates mark the skills I’ve been developing and
              applying in my own projects.
            </p>
          </div>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[42rem]">
          <div className="h-[clamp(15rem,58vw,29rem)] w-full lg:h-[clamp(20rem,34vw,29rem)]">
            <CardSwap
              ref={stackRef}
              width={540}
              height={400}
              cardDistance={35}
              verticalDistance={24}
              depth={65}
              skewAmount={3}
              visibleCards={3}
              cardRadius={14}
              autoplay={false}
              draggable
              intro={false}
              onChange={setActiveIndex}
            >
              {certificates.map(({ title, issuer, image }) => (
                <Card key={title}>
                  <img
                    src={image}
                    alt={`${title} certificate from ${issuer}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="block size-full object-cover object-center"
                  />
                </Card>
              ))}
            </CardSwap>
          </div>

          <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-3">
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={() => stackRef.current?.prev()}
              className={arrowButtonClass}
            >
              <LuArrowLeft aria-hidden="true" className="size-5" />
            </button>

            <div aria-live="polite" className="min-w-0 text-center">
              <p className="text-sm font-semibold md:text-base">
                {activeCertificate.title}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {activeCertificate.issuer} · {activeIndex + 1} of{' '}
                {certificates.length}
              </p>
            </div>

            <button
              type="button"
              aria-label="Next certificate"
              onClick={() => stackRef.current?.next()}
              className={arrowButtonClass}
            >
              <LuArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}