import {
  siCss,
  siExpress,
  siHtml5,
  siJavascript,
  siMockserviceworker,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTestinglibrary,
  siTypescript,
  siVitest,
  siZod,
} from 'simple-icons'
import MetallicPaint from './MetallicPaint'

const technologies = [
  { name: 'HTML', icon: siHtml5 },
  { name: 'CSS', icon: siCss },
  { name: 'Tailwind CSS', icon: siTailwindcss },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'React', icon: siReact },
  { name: 'React Native', icon: siReact },
  { name: 'TypeScript', icon: siTypescript },
  { name: 'Next.js', icon: siNextdotjs },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Express.js', icon: siExpress },
  { name: 'Zod', icon: siZod },
  { name: 'MySQL', icon: siMysql },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'Vitest', icon: siVitest },
  { name: 'React Testing Library', icon: siTestinglibrary },
  { name: 'MSW', icon: siMockserviceworker },
  { name: 'Supertest', icon: null },
]

function TechnologyRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="technology-marquee__row flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16"
    >
      {technologies.map(({ name, icon }) => (
        <li
          key={name}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-xl font-medium text-white/85 md:gap-4 md:text-2xl"
        >
          {icon ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-8 shrink-0 text-white/90 md:size-10"
            >
              <path d={icon.path} />
            </svg>
          ) : (
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded border border-white/40 text-xs font-bold md:size-10 md:text-sm"
            >
              ST
            </span>
          )}

          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Technologies() {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="relative border-y border-white/10 bg-[#09090b] px-4 py-14 text-white md:px-[3vw] md:py-20"
    >
      <div className="mb-12 md:mb-20">
        <h2
          id="technologies-title"
          className="sr-only text-center font-display text-[2rem] uppercase leading-none motion-reduce:not-sr-only md:text-[3.4rem]"
        >
          Technologies I Work With
        </h2>

        <div
          aria-hidden="true"
          className="mx-auto h-12 w-full max-w-[44rem] motion-reduce:hidden md:h-[4.25rem]"
        >
          <MetallicPaint
            text="TECHNOLOGIES I WORK WITH"
            fontFamily='"Bebas Neue", sans-serif'
            fontWeight={400}
            color="#ffffff"
            scale={0.92}
            speed={0.55}
            mouseTilt={0}
            intro={false}
          />
        </div>
      </div>

      <div className="technology-marquee__viewport overflow-hidden">
        <div className="technology-marquee__track flex w-max">
          <TechnologyRow />
          <TechnologyRow duplicate />
        </div>
      </div>
    </section>
  )
}