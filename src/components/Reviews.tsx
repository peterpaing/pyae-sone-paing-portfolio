import { createClient } from '@supabase/supabase-js'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LuStar } from 'react-icons/lu'
import { Link, useLocation } from 'react-router'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const supabase = url && key ? createClient(url, key) : null

const stars = [1, 2, 3, 4, 5]
const reviewerTypes = ['Customer', 'Coworker'] as const
const previewCount = 3

const fieldClass =
  'mt-2 w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 ' +
  'text-sm text-white outline-none focus-visible:border-sky-400'

type Review = {
  id: string
  reviewer_name: string
  reviewer_type: (typeof reviewerTypes)[number]
  rating: number
  feedback: string
}

type ReviewList =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; reviews: Review[] }

function starClass(filled: boolean) {
  return filled ? 'fill-amber-400 text-amber-400' : 'text-white/30'
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{review.reviewer_name}</h3>
          <p className="mt-1 text-sm text-white/60">{review.reviewer_type}</p>
        </div>

        <div className="flex gap-1">
          <span className="sr-only">{review.rating} out of 5 stars</span>

          {stars.map((star) => (
            <LuStar
              key={star}
              aria-hidden="true"
              className={`size-4 ${starClass(star <= review.rating)}`}
            />
          ))}
        </div>
      </div>

      <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-white/80">
        {review.feedback}
      </p>
    </article>
  )
}

export default function Reviews({ showAll = false }: { showAll?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const { hash } = useLocation()
  const [list, setList] = useState<ReviewList>({ status: 'loading' })
  const [rating, setRating] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!showAll && hash === '#reviews') {
      sectionRef.current?.scrollIntoView({ block: 'start' })
    }
  }, [hash, showAll])

  useEffect(() => {
    const client = supabase
    if (!client) return

    const controller = new AbortController()

    const loadReviews = async () => {
      try {
        const { data, error } = await client
          .from('portfolio_reviews')
          .select('id, reviewer_name, reviewer_type, rating, feedback')
          .eq('approved', true)
          .order('created_at', { ascending: false })
          .abortSignal(controller.signal)

        if (error) throw error

        if (!controller.signal.aborted) {
          setList({ status: 'ready', reviews: (data ?? []) as Review[] })
        }
      } catch {
        if (!controller.signal.aborted) {
          setList({ status: 'error' })
        }
      }
    }

    void loadReviews()

    return () => controller.abort()
  }, [])

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase || submitting) return

    const form = event.currentTarget
    const values = new FormData(form)
    const reviewerName = String(values.get('reviewer_name') ?? '').trim()
    const reviewerType = values.get('reviewer_type')
    const feedback = String(values.get('feedback') ?? '').trim()

    if (reviewerName.length < 2 || feedback.length < 10) {
      setMessage('Enter your name and at least 10 characters of feedback.')
      return
    }

    if (
      !stars.includes(rating) ||
      (reviewerType !== 'Customer' && reviewerType !== 'Coworker')
    ) {
      setMessage('Choose how we worked together and give a star rating.')
      return
    }

    setSubmitting(true)
    setMessage('')

    try {
      const { error } = await supabase.from('portfolio_reviews').insert({
        reviewer_name: reviewerName,
        reviewer_type: reviewerType,
        rating,
        feedback,
      })

      if (error) throw error

      form.reset()
      setRating(0)
      setMessage('Thank you. Your feedback was submitted for approval.')
    } catch {
      setMessage('Your review couldn’t be submitted. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const publishedReviews = list.status === 'ready' ? list.reviews : []
  const visibleReviews = showAll
    ? publishedReviews
    : publishedReviews.slice(0, previewCount)
  const hasMoreReviews = !showAll && publishedReviews.length > previewCount

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-labelledby="reviews-title"
      className={
        showAll
          ? 'mt-8 text-white'
          : 'border-b border-white/10 bg-[#09090b] px-6 py-16 text-white md:py-24 lg:px-[10vw]'
      }
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="reviews-title"
          className={
            showAll ? 'sr-only' : 'font-display text-5xl leading-none md:text-6xl'
          }
        >
          Customer &amp; Coworker Reviews
        </h2>

        <div
          className={
            showAll ? '' : 'mt-10 grid items-start gap-8 md:grid-cols-2 lg:gap-12'
          }
        >
          <div>
            {visibleReviews.length > 0 ? (
              <div className="space-y-4">
                {visibleReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            ) : !supabase || list.status === 'error' ? (
              <p className="text-white/65">Reviews are currently unavailable.</p>
            ) : list.status === 'loading' ? (
              <p role="status" className="text-white/65">Loading reviews…</p>
            ) : (
              <p className="text-white/65">No reviews have been published yet.</p>
            )}

            {hasMoreReviews && (
              <Link
                to="/reviews"
                className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                See More Reviews
              </Link>
            )}
          </div>

          {!showAll && (
            <form
              onSubmit={submitReview}
              className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7"
            >
              <h3 className="font-display text-3xl leading-none">Give a Review</h3>

              <label className="block text-sm font-medium">
                Your name
                <input
                  name="reviewer_name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                  className={fieldClass}
                />
              </label>

              <fieldset>
                <legend className="text-sm font-medium">
                  How did we work together?
                </legend>

                <div className="mt-2 grid grid-cols-2 gap-3">
                  {reviewerTypes.map((type) => (
                    <label
                      key={type}
                      className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#09090b] px-3 py-3 text-sm text-white/80 transition-colors hover:border-white/35 has-checked:border-sky-400 has-checked:text-white"
                    >
                      <input
                        type="radio"
                        name="reviewer_type"
                        value={type}
                        required
                        className="size-4 shrink-0 accent-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-medium">Rating</legend>

                <div className="mt-2 flex gap-1">
                  {stars.map((star) => (
                    <label key={star} className="cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        value={star}
                        checked={rating === star}
                        onChange={() => setRating(star)}
                        required
                        className="peer sr-only"
                      />

                      <span className="sr-only">{star} out of 5 stars</span>

                      <span className="grid size-10 place-items-center rounded-lg hover:bg-white/10 peer-focus-visible:outline-2 peer-focus-visible:outline-sky-400">
                        <LuStar
                          aria-hidden="true"
                          className={`size-6 ${starClass(star <= rating)}`}
                        />
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block text-sm font-medium">
                Your feedback
                <textarea
                  name="feedback"
                  rows={4}
                  minLength={10}
                  maxLength={1200}
                  required
                  className={`${fieldClass} resize-y`}
                />
              </label>

              <button
                type="submit"
                disabled={!supabase || submitting}
                className="min-h-11 rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 disabled:opacity-50"
              >
                {submitting ? 'Submitting…' : 'Submit Review'}
              </button>

              <p role="status" className="text-sm text-white/70">
                {message ||
                  (supabase
                    ? 'Approved reviews appear with your name and feedback.'
                    : 'Review submissions are currently unavailable.')}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}