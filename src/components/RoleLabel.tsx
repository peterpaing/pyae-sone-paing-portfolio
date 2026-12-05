import '@fontsource/phudu/700.css'
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const role = 'FULL STACK DEVELOPER'

const corners = [
  '-left-1.5 -top-1.5',
  '-right-1.5 -top-1.5',
  '-bottom-1.5 -left-1.5',
  '-bottom-1.5 -right-1.5',
]

export default function RoleLabel() {
  const [count, setCount] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return

    const finished = count === role.length
    const delay = finished ? 1500 : role[count] === ' ' ? 280 : 75

    const timer = window.setTimeout(() => {
      setCount(finished ? 0 : count + 1)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [count, reduceMotion])

  const visibleText = (reduceMotion ? role : role.slice(0, count)).trimEnd()
  const lastWordStart = visibleText.lastIndexOf(' ') + 1
  const earlierWords = visibleText.slice(0, lastWordStart)
  const lastWord = visibleText.slice(lastWordStart)

  return (
    <p className="relative mt-6 inline-block max-w-full border-2 border-blue-400 px-3 py-2 font-[Phudu] text-[clamp(1.25rem,2.6vw,2.75rem)] font-bold leading-none text-white">
      <span className="sr-only">{role}</span>

      <span aria-hidden="true" className="relative block">
        <span className="invisible block pr-2">{role}</span>

        <span className="absolute inset-0">
          {earlierWords}
          <span className="relative inline-block min-h-[1em] whitespace-nowrap align-bottom">
            {lastWord}
            {!reduceMotion && (
              <span className="absolute left-full top-1/2 ml-0.5 h-[0.9em] w-[2px] -translate-y-1/2 bg-blue-400 motion-safe:animate-pulse" />
            )}
          </span>
        </span>
      </span>

      {corners.map((position) => (
        <span
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute size-3 rounded-sm border-2 border-blue-400 bg-white ${position}`}
        />
      ))}
    </p>
  )
}