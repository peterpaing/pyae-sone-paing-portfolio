import { useState, type FormEvent } from 'react'
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { LuArrowUpRight, LuMail } from 'react-icons/lu'

const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
const email = 'pyaesonepaing104@gmail.com'

const contactLinks = [
  {
    label: 'LinkedIn',
    detail: 'Pyae Sone Paing',
    href: 'https://www.linkedin.com/in/pyae-sone-paing-06a283418/',
    icon: FaLinkedinIn,
  },
  {
    label: 'Gmail',
    detail: email,
    href: `mailto:${email}`,
    icon: LuMail,
  },
  {
    label: 'WhatsApp',
    detail: '+66 94 690 3848',
    href: 'https://wa.me/66946903848',
    icon: FaWhatsapp,
  },
]

const fieldClass =
  'mt-2 w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 ' +
  'text-base text-white outline-none placeholder:text-white/35 ' +
  'focus-visible:border-sky-400 disabled:opacity-60'

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!endpoint || sending) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const message = String(fields.get('message') ?? '').trim()

    if (!message) {
      setNotice('Please enter a message.')
      return
    }

    fields.set('message', message)
    setSending(true)
    setNotice('')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
      })

      if (!response.ok) throw new Error('Contact form submission failed')

      form.reset()
      setNotice('Thanks for reaching out. Your message was sent.')
    } catch {
      setNotice('Your message couldn’t be sent. Please try again or email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-b border-white/10 bg-[#09090b] px-6 py-16 text-white md:py-24 lg:px-[10vw]"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="contact-title"
          className="font-display text-5xl leading-none md:text-6xl"
        >
          Contact
        </h2>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12">
          <form
            onSubmit={sendMessage}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7"
          >
            <h3 className="font-display text-3xl leading-none">Send Me a Message</h3>

            <fieldset disabled={sending} className="mt-6 space-y-5">
              <label className="block text-sm font-medium">
                Your email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@gmail.com"
                  required
                  className={fieldClass}
                />
              </label>

              <label className="block text-sm font-medium">
                Your message
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me what you’d like to talk about."
                  required
                  className={`${fieldClass} resize-y`}
                />
              </label>

              <button
                type="submit"
                disabled={!endpoint || sending}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 disabled:opacity-50"
              >
                {sending ? 'Sending…' : 'Send Message'}
              </button>
            </fieldset>

            <p role="status" className="mt-4 text-sm text-white/70">
              {notice || (!endpoint && 'You can reach me directly through Gmail.')}
            </p>
          </form>

          <div>
            <h3 className="font-display text-3xl leading-none">Find Me Online</h3>

            <ul className="mt-5 space-y-3">
              {contactLinks.map(({ label, detail, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.06]">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{label}</span>
                      <span className="block break-words text-sm text-white/65">
                        {detail}
                      </span>
                    </span>

                    <LuArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-white/50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}