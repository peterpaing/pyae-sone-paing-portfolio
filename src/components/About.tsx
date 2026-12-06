import { useEffect, useState } from 'react'
import SpotlightCard from './SpotlightCard'

const username = 'peterpaing'
const profileUrl = `https://github.com/${username}`

type GitHubProfile = {
  name: string | null
  avatar_url: string
  bio: string | null
  public_repos: number
  followers: number
  following: number
}

export default function About() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProfile() {
      try {
        const response = await fetch(`https://api.github.com/users/${username}`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        })

        if (!response.ok) throw new Error('GitHub profile request failed')

        const data: GitHubProfile = await response.json()
        if (!controller.signal.aborted) setProfile(data)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }

    void loadProfile()

    return () => controller.abort()
  }, [])

  const stats = profile
    ? [
        { label: 'Public repos', value: profile.public_repos },
        { label: 'Followers', value: profile.followers },
        { label: 'Following', value: profile.following },
      ]
    : []

  return (
    <section
        id="about"
        aria-labelledby="about-title"
        className="relative border-b border-white/10 bg-[#09090b] px-6 py-16 text-white md:py-24 lg:px-[10vw]"
        >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 lg:gap-16">
        <div className="md:order-2">
          <h2
            id="about-title"
            className="font-display text-5xl leading-none md:text-6xl"
          >
            About Me
          </h2>

          <div className="mt-5 max-w-lg space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
            <p>
              I’m a full-stack developer based in Bangkok, Thailand. I work
              remotely and study computer science at the University of the
              People.
            </p>

            <p>
              I build web applications from the interface to the database and
              write tests for the features people rely on. One of my projects
              is <strong className="font-semibold text-white">StackWing</strong>,
              a job search app that brings remote developer jobs into one place
              and uses AI to help candidates find roles that match their
              experience.
            </p>
          </div>
        </div>

        <SpotlightCard
          className="md:order-1"
          theme="dark"
          spotlightColor="#7aa5ff"
          spotlightSize={300}
          intensity={0.22}
        >
          <div className="flex items-center gap-4">
            {profile && (
              <img
                src={profile.avatar_url}
                alt=""
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full"
              />
            )}

            <div>
              <h3 className="text-xl font-semibold">
                {profile?.name || 'Pyae Sone Paing'}
              </h3>
              <p className="mt-1 text-sm text-white/60">@{username}</p>
            </div>
          </div>

          {profile?.bio && (
            <p className="mt-5 text-sm leading-relaxed text-white/75">
              {profile.bio}
            </p>
          )}

          {profile ? (
            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              {stats.map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-white/60">{label}</dt>
                  <dd className="text-xl font-semibold tabular-nums">
                    {value.toLocaleString()}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p role="status" className="mt-5 text-sm text-white/60">
              {failed
                ? 'GitHub stats are unavailable right now.'
                : 'Loading GitHub stats…'}
            </p>
          )}

          <a
            href={profileUrl}
            className="mt-6 inline-flex rounded-full border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          >
            View GitHub profile
          </a>
        </SpotlightCard>
      </div>
    </section>
  )
}